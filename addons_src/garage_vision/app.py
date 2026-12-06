#!/usr/bin/env python3
"""Garage Vision：YOLO11 偵測汽車／機車 ＋ CLIP 車種／車頭朝向辨識（本機 HTTP，埠 8099，只給 HA 內部用）。

POST /analyze?slots=front=x0,y0,x1,y1;back=...   body=JPEG  → 每個車位的偵測框、身分（樣板庫 kNN）、車型（零樣本）
     （V0.2.0）回傳多一個 plates（整張畫面讀到的車牌）與每車位的 plate（RapidOCR；plate=0 可關閉）
     （V0.4.0）occ=1：每車位多回傳 occ（有車機率，/data/occ_model.json 的學習式判斷）；persons_only=1&pose=1：人物含 17 個姿態關鍵點（/data/yolo11m-pose.onnx）
     （V0.5.0）車輛偵測合併 /data/garage_car.onnx（車庫畫面微調版）
     （V0.6.0，2026-12-05）排程改版：原本整個分析包在一把鎖裡、一次只做一件事，方向燈即時分析每 0.7 秒一次完整分析、最長連續 45 秒，
       其他請求（車輛畫面分析、樓梯口人流、上車確認）排隊超過用戶端 20 秒逾時（12-05 15:56～16:04 每 45 秒一次 BrokenPipe），
       而且對方斷線後仍照樣算完，越排越久。現在：①同時最多 INFER_SLOTS（預設 2）件分析（8 執行緒 CPU）；②prio=low（方向燈即時分析的車身框）
       一次只佔 1 件，有一般請求在等時先讓位；③wait=秒數（預設 15）排不到就回 503 busy，不再拖到逾時；④排到時用戶端已斷線就不算；
       ⑤boxes=1 只回偵測框（跳過 CLIP 身分／車型）；⑥回傳斷線不再印整段 traceback；⑦GET /stats 看處理量、等待與耗時。
POST /learn?slot=front&label=luxgen_n7:inside&slots=...  body=JPEG → 把這個車位的車存進樣板庫
POST /forget?label=luxgen_n7:inside
GET  /health、GET /gallery
座標都用整張圖的比例 (0~1)。樣板庫存在 /data/gallery.json（add-on 重啟、更新後仍保留）。
"""
import io
import json
import os
import re
import select
import socket
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlparse

import numpy as np
import onnxruntime as ort
from PIL import Image

MODELS, DATA = "/models", "/data"
GAL = os.path.join(DATA, "gallery.json")
so = ort.SessionOptions()
so.intra_op_num_threads = int(os.environ.get("THREADS", "3"))
yolo = ort.InferenceSession(f"{MODELS}/yolo11m.onnx", so, providers=["CPUExecutionProvider"])
clip = ort.InferenceSession(f"{MODELS}/clip_visual.onnx", so, providers=["CPUExecutionProvider"])
TEXT = np.load(f"{MODELS}/text_embeds.npy")
try:                                             # 車牌文字辨識（RapidOCR，onnx）；載入失敗就只停用車牌功能
    from rapidocr_onnxruntime import RapidOCR
    OCR = RapidOCR()
except Exception as _e:                          # noqa: BLE001
    OCR = None
    print("ocr disabled:", _e, flush=True)
PLATE_RE = [re.compile(r"([A-Z]{2,3})[-·.]?([0-9]{3,4})"), re.compile(r"([0-9]{3,4})[-·.]?([A-Z]{2,3})")]
TYPES = ["suv", "sedan", "motorcycle", "truck"]
VEH = {2: "car", 3: "motorcycle", 5: "bus", 7: "truck"}
MEAN = np.array([0.48145466, 0.4578275, 0.40821073], dtype=np.float32)
STD = np.array([0.26862954, 0.26130258, 0.27577711], dtype=np.float32)
LOCK = threading.Lock()          # V0.6.0：只保護樣板庫讀寫（learn／forget），不再包住整個分析
OCR_LOCK = threading.Lock()      # RapidOCR 物件不保證可同時使用
MAX_PER_LABEL = 40


class Sched:
    """V0.6.0：最多 n 件分析同時進行；低優先（prio=low）同時只做 1 件，且有一般請求在等時先讓位。"""

    def __init__(self, n):
        self.n, self.busy, self.low_busy, self.high_wait = n, 0, False, 0
        self.cv = threading.Condition()

    def acquire(self, low, deadline):
        with self.cv:
            if not low:
                self.high_wait += 1
            try:
                while self.busy >= self.n or (low and (self.low_busy or self.high_wait > 0)):
                    rem = deadline - time.time()
                    if rem <= 0:
                        return False
                    self.cv.wait(rem)
                self.busy += 1
                if low:
                    self.low_busy = True
                return True
            finally:
                if not low:
                    self.high_wait -= 1

    def release(self, low):
        with self.cv:
            self.busy -= 1
            if low:
                self.low_busy = False
            self.cv.notify_all()


SCHED = Sched(max(1, int(os.environ.get("INFER_SLOTS", "2"))))
STATS = {"since": int(time.time()), "ok": 0, "busy": 0, "gone": 0, "pipe": 0, "err": 0,
         "wait_max": 0.0, "wait_sum": 0.0, "ms_sum": 0, "ms_max": 0, "by_kind": {}}
STATS_LOCK = threading.Lock()


def stat(key, wait=None, ms=None, kind=None):
    with STATS_LOCK:
        STATS[key] += 1
        if wait is not None:
            STATS["wait_sum"] += wait
            STATS["wait_max"] = max(STATS["wait_max"], round(wait, 2))
        if ms is not None:
            STATS["ms_sum"] += ms
            STATS["ms_max"] = max(STATS["ms_max"], ms)
        if kind:
            k = STATS["by_kind"].setdefault(kind, {"n": 0, "ms": 0, "wait": 0.0})
            k["n"] += 1
            k["ms"] += ms or 0
            k["wait"] += wait or 0.0


def client_gone(sock):
    """用戶端已關閉連線（逾時放棄）：可讀且讀到 0 位元組。"""
    try:
        r, _, _ = select.select([sock], [], [], 0)
        if not r:
            return False
        return sock.recv(1, socket.MSG_PEEK) == b""
    except Exception:  # noqa: BLE001
        return True


def load_gallery():
    try:
        with open(GAL, encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return []


def save_gallery(g):
    os.makedirs(DATA, exist_ok=True)
    tmp = GAL + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(g, f)
    os.replace(tmp, GAL)


PERSON_CONF = 0.30

# V0.4.0：車位「有沒有車」學習式判斷（固定車位框的 CLIP 特徵 → 邏輯迴歸，權重在 /data/occ_model.json，重啟不用重建映像）
OCC = {"mtime": 0, "m": {}}


def occ_model():
    p = os.path.join(DATA, "occ_model.json")
    try:
        mt = os.path.getmtime(p)
        if mt != OCC["mtime"]:
            with open(p, encoding="utf-8") as f:
                OCC["m"] = json.load(f)
            OCC["mtime"] = mt
    except Exception:
        OCC["m"] = {}
    return OCC["m"]


def occ_prob(img, slot, box):
    m = occ_model().get(slot)
    if not m:
        return None
    e = embed(crop(img, box))
    z = float(np.dot(np.asarray(m["w"], dtype=np.float32), e) + m["b"])
    return 1.0 / (1.0 + np.exp(-z))


# V0.4.0：人體姿態（YOLO11-pose ONNX，放在 /data/yolo11m-pose.onnx；沒有檔案就停用）。回傳每個人的框＋17 個關鍵點（比例座標、信心）
POSE = {"s": None, "tried": False}


def pose_session():
    if not POSE["tried"]:
        POSE["tried"] = True
        p = os.path.join(DATA, "yolo11m-pose.onnx")
        if os.path.exists(p):
            try:
                POSE["s"] = ort.InferenceSession(p, so, providers=["CPUExecutionProvider"])
            except Exception as e:  # noqa: BLE001
                print("pose disabled:", e, flush=True)
    return POSE["s"]


def detect_pose(img, conf=0.25, iou=0.5):
    ps = pose_session()
    if ps is None:
        return None
    W, H = img.size
    shp = ps.get_inputs()[0].shape                                   # V0.5.2：支援長方形輸入（384×640，16:9 畫面少算一半的灰邊，約快 40%）
    IH, IW = (int(shp[2]), int(shp[3])) if isinstance(shp[2], int) else (640, 640)
    s = min(IW / W, IH / H)
    nw, nh = round(W * s), round(H * s)
    px, py = (IW - nw) // 2, (IH - nh) // 2
    canvas = Image.new("RGB", (IW, IH), (114, 114, 114))
    canvas.paste(img.resize((nw, nh), Image.BILINEAR), (px, py))
    x = np.asarray(canvas, dtype=np.float32).transpose(2, 0, 1)[None] / 255.0
    out = ps.run(None, {ps.get_inputs()[0].name: x})[0][0]          # (56, N)：cx,cy,w,h,conf,17*(x,y,v)
    sc = out[4]
    persons = []
    for i in sorted(np.where(sc > conf)[0], key=lambda k: -sc[k]):
        cx, cy, w, h = out[:4, i]
        b = [(cx - w / 2 - px) / s / W, (cy - h / 2 - py) / s / H, (cx + w / 2 - px) / s / W, (cy + h / 2 - py) / s / H]
        b = [float(min(max(v, 0.0), 1.0)) for v in b]
        if any(iou_of(b, d["box"]) > iou for d in persons):
            continue
        kp = out[5:, i].reshape(17, 3)
        persons.append({"conf": round(float(sc[i]), 3), "box": [round(v, 4) for v in b],
                        "kp": [[round(float(min(max((k[0] - px) / s / W, 0.0), 1.0)), 4), round(float(min(max((k[1] - py) / s / H, 0.0), 1.0)), 4), round(float(k[2]), 3)] for k in kp]})
    return persons


# V0.5.0：用你家車庫畫面微調的車輛偵測（YOLO11m，只有 car／person 兩類，/data/garage_car.onnx）。/analyze 時和原本的車輛偵測結果合併
# （框重疊就取信心高的），人物仍只用原本的模型，頂樓 persons_only 路徑完全不跑它。紅外線夜間後位近距離的車，原模型約 88% 偵測得到，
# 微調後 100%（10/29～10/30 驗證集）。沒有這個檔案就停用。
FT = {"s": None, "tried": False}


def ft_session():
    if not FT["tried"]:
        FT["tried"] = True
        p = os.path.join(DATA, "garage_car.onnx")
        if os.path.exists(p):
            try:
                FT["s"] = ort.InferenceSession(p, so, providers=["CPUExecutionProvider"])
            except Exception as e:  # noqa: BLE001
                print("ft disabled:", e, flush=True)
    return FT["s"]


def merge_ft(dets, img, conf=0.3, iou=0.5):
    fs = ft_session()
    if fs is None:
        return dets
    W, H = img.size
    s = 640 / max(W, H)
    nw, nh = round(W * s), round(H * s)
    px, py = (640 - nw) // 2, (640 - nh) // 2
    canvas = Image.new("RGB", (640, 640), (114, 114, 114))
    canvas.paste(img.resize((nw, nh), Image.BILINEAR), (px, py))
    x = np.asarray(canvas, dtype=np.float32).transpose(2, 0, 1)[None] / 255.0
    out = fs.run(None, {fs.get_inputs()[0].name: x})[0][0]          # (6, N)：cx,cy,w,h,car,person
    sc = out[4]
    fdets = []
    for i in sorted(np.where(sc > conf)[0], key=lambda k: -sc[k]):
        cx, cy, w, h = out[:4, i]
        b = [(cx - w / 2 - px) / s / W, (cy - h / 2 - py) / s / H, (cx + w / 2 - px) / s / W, (cy + h / 2 - py) / s / H]
        b = [float(min(max(v, 0.0), 1.0)) for v in b]
        if any(iou_of(b, d["box"]) > iou for d in fdets):
            continue
        fdets.append({"cls": "car", "conf": round(float(sc[i]), 3), "box": [round(v, 4) for v in b]})
    dets = list(dets)
    for f in fdets:
        j = next((k for k, d in enumerate(dets) if d["cls"] == "car" and iou_of(f["box"], d["box"]) > 0.5), None)
        if j is None:
            dets.append(f)
        elif f["conf"] > dets[j]["conf"]:
            dets[j] = f
    return dets


def detect(img, conf=0.25, iou=0.5):
    W, H = img.size
    s = 640 / max(W, H)
    nw, nh = round(W * s), round(H * s)
    px, py = (640 - nw) // 2, (640 - nh) // 2
    canvas = Image.new("RGB", (640, 640), (114, 114, 114))
    canvas.paste(img.resize((nw, nh), Image.BILINEAR), (px, py))
    x = np.asarray(canvas, dtype=np.float32).transpose(2, 0, 1)[None] / 255.0
    out = yolo.run(None, {yolo.get_inputs()[0].name: x})[0][0]      # (84, N)
    boxes, scores = out[:4].T, out[4:].T
    cls, sc = scores.argmax(1), scores.max(1)
    idx = [i for i in np.where(sc > conf)[0] if int(cls[i]) in VEH]
    # 人（COCO 類別 0）：整個畫面都找，另外回傳（關門前確認淨空用）；門檻略低，夜間紅外線的人信心常偏低
    pidx = [i for i in np.where(sc > PERSON_CONF)[0] if int(cls[i]) == 0]
    persons = []
    for i in sorted(pidx, key=lambda k: -sc[k]):
        cx, cy, w, h = boxes[i]
        b = [(cx - w / 2 - px) / s / W, (cy - h / 2 - py) / s / H, (cx + w / 2 - px) / s / W, (cy + h / 2 - py) / s / H]
        b = [float(min(max(v, 0.0), 1.0)) for v in b]
        if any(iou_of(b, d["box"]) > iou for d in persons):
            continue
        persons.append({"conf": round(float(sc[i]), 3), "box": [round(v, 4) for v in b]})
    dets = []
    for i in sorted(idx, key=lambda k: -sc[k]):
        cx, cy, w, h = boxes[i]
        b = [(cx - w / 2 - px) / s / W, (cy - h / 2 - py) / s / H, (cx + w / 2 - px) / s / W, (cy + h / 2 - py) / s / H]
        b = [float(min(max(v, 0.0), 1.0)) for v in b]
        if any(iou_of(b, d["box"]) > iou for d in dets if d["cls"] == VEH[int(cls[i])]):
            continue
        dets.append({"cls": VEH[int(cls[i])], "conf": round(float(sc[i]), 3), "box": [round(v, 4) for v in b]})
    return dets, persons            # V0.6.0：人物直接回傳（原本放全域 LAST，同時處理多件時會互相蓋掉）


def iou_of(a, b):
    ix = max(0.0, min(a[2], b[2]) - max(a[0], b[0]))
    iy = max(0.0, min(a[3], b[3]) - max(a[1], b[1]))
    inter = ix * iy
    u = (a[2] - a[0]) * (a[3] - a[1]) + (b[2] - b[0]) * (b[3] - b[1]) - inter
    return inter / u if u > 0 else 0.0


def embed(img):
    w, h = img.size
    s = 224 / max(w, h)
    nw, nh = max(1, round(w * s)), max(1, round(h * s))
    canvas = Image.new("RGB", (224, 224), (0, 0, 0))
    canvas.paste(img.resize((nw, nh), Image.BICUBIC), ((224 - nw) // 2, (224 - nh) // 2))
    a = ((np.asarray(canvas, dtype=np.float32) / 255.0 - MEAN) / STD).transpose(2, 0, 1)[None].astype(np.float32)
    e = clip.run(None, {clip.get_inputs()[0].name: a})[0][0]
    return e / np.linalg.norm(e)


def crop(img, box, pad=0.04):
    W, H = img.size
    w, h = box[2] - box[0], box[3] - box[1]
    return img.crop((max(0, int((box[0] - w * pad) * W)), max(0, int((box[1] - h * pad) * H)),
                     min(W, int((box[2] + w * pad) * W)), min(H, int((box[3] + h * pad) * H))))


def zero_shot(e):
    z = 100.0 * (TEXT @ e)
    p = np.exp(z - z.max())
    p /= p.sum()
    k = int(p.argmax())
    return {"label": TYPES[k], "p": round(float(p[k]), 3)}


def classify(e, gallery):
    """樣板庫 kNN：身分＝label 冒號前（luxgen_n7）、朝向＝冒號後（door／inside）。"""
    if not gallery:
        return None
    per = {}
    for g in gallery:
        per.setdefault(g["label"], []).append(float(np.dot(e, np.asarray(g["emb"], dtype=np.float32))))
    best = sorted(((max(v), l) for l, v in per.items()), reverse=True)     # 每個完整 label 取最像的一張
    base = {}
    for sim, l in best:
        b = l.split(":")[0]
        base.setdefault(b, []).append((sim, l))
    ranked = sorted(((v[0][0], b, v) for b, v in base.items()), reverse=True)
    top_sim, top_base, v = ranked[0]
    second = ranked[1][0] if len(ranked) > 1 else None
    res = {"identity": top_base, "score": round(top_sim, 3), "second": round(second, 3) if second is not None else None,
           "label": v[0][1]}
    if ":" in v[0][1]:
        res["facing"] = v[0][1].split(":")[1]
        if len(v) > 1:
            res["facing_margin"] = round(v[0][0] - v[1][0], 3)
    return res


def read_plates(img):
    """整張畫面找車牌文字（台灣車牌：英文＋數字）。回傳 [{text, conf, box(比例), cx, cy}]；OCR 沒載入就回空。"""
    if OCR is None:
        return []
    W, H = img.size
    with OCR_LOCK:
        res, _ = OCR(np.asarray(img)[:, :, ::-1])
    out = []
    for box, txt, conf in (res or []):
        t = re.sub(r"[\s·.\-_]", "", str(txt).upper())
        m = None
        for rx in PLATE_RE:
            m = rx.fullmatch(t)
            if m:
                break
        if not m or float(conf) < 0.5:
            continue
        xs, ys = [p[0] for p in box], [p[1] for p in box]
        b = [min(xs) / W, min(ys) / H, max(xs) / W, max(ys) / H]
        out.append({"text": "".join(m.groups()), "conf": round(float(conf), 3), "box": [round(v, 4) for v in b],
                    "cx": round((b[0] + b[2]) / 2, 4), "cy": round((b[1] + b[3]) / 2, 4)})
    return sorted(out, key=lambda p: -p["conf"])


def parse_slots(q):
    out = {}
    for part in (q.get("slots", [""])[0]).split(";"):
        if "=" in part:
            name, box = part.split("=", 1)
            try:
                out[name] = [float(x) for x in box.split(",")]
            except ValueError:
                pass
    return out


def pick(dets, box):
    """取中心點落在車位框內、面積最大的偵測。"""
    best = None
    for d in dets:
        cx, cy = (d["box"][0] + d["box"][2]) / 2, (d["box"][1] + d["box"][3]) / 2
        if box[0] <= cx <= box[2] and box[1] <= cy <= box[3]:
            area = (d["box"][2] - d["box"][0]) * (d["box"][3] - d["box"][1])
            if best is None or area > best[0]:
                best = (area, d)
    return best[1] if best else None



class H(BaseHTTPRequestHandler):
    def log_message(self, *a):
        pass

    def _send(self, code, obj):
        b = json.dumps(obj, ensure_ascii=False).encode()
        try:
            self.send_response(code)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(b)))
            self.end_headers()
            self.wfile.write(b)
        except (BrokenPipeError, ConnectionResetError):   # V0.6.0：用戶端已逾時離開，只計數不印 traceback
            stat("pipe")

    def do_GET(self):
        u = urlparse(self.path)
        if u.path == "/health":
            return self._send(200, {"ok": True, "gallery": len(load_gallery())})
        if u.path == "/gallery":
            c = {}
            for g in load_gallery():
                c[g["label"]] = c.get(g["label"], 0) + 1
            return self._send(200, c)
        if u.path == "/stats":
            with STATS_LOCK:
                s = json.loads(json.dumps(STATS))
            n = max(1, s["ok"])
            s["wait_avg"] = round(s.pop("wait_sum") / n, 3)
            s["ms_avg"] = int(s.pop("ms_sum") / n)
            for k in s["by_kind"].values():
                k["ms"] = int(k["ms"] / max(1, k["n"]))
                k["wait"] = round(k["wait"] / max(1, k["n"]), 3)
            s["slots"], s["busy_now"] = SCHED.n, SCHED.busy
            return self._send(200, s)
        self._send(404, {"error": "not found"})

    def do_POST(self):
        u = urlparse(self.path)
        q = parse_qs(u.query)
        n = int(self.headers.get("Content-Length", "0"))
        body = self.rfile.read(n) if n else b""
        if u.path == "/forget":
            lab = q.get("label", [""])[0]
            with LOCK:
                g = [x for x in load_gallery() if x["label"] != lab]
                save_gallery(g)
            return self._send(200, {"forgot": lab, "gallery": len(g)})
        if u.path not in ("/analyze", "/learn"):
            return self._send(404, {"error": "not found"})
        low = q.get("prio", [""])[0] == "low"
        try:
            maxwait = float(q.get("wait", ["15"])[0])
        except ValueError:
            maxwait = 15.0
        persons_only = u.path == "/analyze" and q.get("persons_only", ["0"])[0] == "1"
        pose = persons_only and q.get("pose", ["0"])[0] == "1"
        kind = "learn" if u.path == "/learn" else ("pose" if pose else ("persons" if persons_only else
                ("boxes" if q.get("boxes", ["0"])[0] == "1" else "full")))
        kind += "_low" if low else ""
        tq = time.time()
        if not SCHED.acquire(low, tq + maxwait):
            stat("busy")
            return self._send(503, {"error": "busy", "wait_s": maxwait})
        t0 = time.time()
        wait = t0 - tq
        try:
            if client_gone(self.connection):           # 排隊期間用戶端已放棄：不用算了
                stat("gone")
                return
            res = self._work(u, q, body, persons_only, pose)
            ms = int((time.time() - t0) * 1000)
            if isinstance(res, tuple):
                return self._send(*res)
            res["ms"], res["wait_ms"] = ms, int(wait * 1000)
            stat("ok", wait=wait, ms=ms, kind=kind)
            return self._send(200, res)
        except Exception as ex:  # noqa: BLE001
            stat("err")
            return self._send(500, {"error": str(ex)})
        finally:
            SCHED.release(low)

    def _work(self, u, q, body, persons_only, pose):
        img = Image.open(io.BytesIO(body)).convert("RGB")
        slots = parse_slots(q)
        # V0.4.0：姿態版人物偵測（頂樓追蹤用）：pose=1 且有姿態模型時改回傳含 17 個關鍵點的人物，不跑車輛偵測
        if pose:
            pp = detect_pose(img)
            if pp is not None:
                return {"ts": int(time.time()), "size": list(img.size), "persons": pp, "pose": True}
        dets, persons = detect(img)
        # 只要人物偵測（頂樓攝影機逐秒分析用）：跳過車牌 OCR、CLIP 車型與樣板比對，快很多
        if persons_only:
            return {"ts": int(time.time()), "size": list(img.size), "persons": persons}
        dets = merge_ft(dets, img)              # V0.5.1：學習也用合併後的偵測（原模型看不到紅外線車尾大特寫的前位 Luxgen）
        if u.path == "/learn":
            slot, label = q.get("slot", [""])[0], q.get("label", [""])[0]
            d = pick(dets, slots[slot]) if slot in slots else None
            if not d or not label:
                return (404, {"error": "no vehicle in slot", "dets": dets})
            e = embed(crop(img, d["box"]))
            with LOCK:
                g = load_gallery()
                mine = [x for x in g if x["label"] == label]
                if len(mine) >= MAX_PER_LABEL:
                    oldest = min(mine, key=lambda x: x["ts"])
                    g.remove(oldest)
                g.append({"label": label, "emb": [round(float(v), 5) for v in e], "ts": time.time()})
                save_gallery(g)
            return {"learned": label, "slot": slot, "det": d, "gallery": len(g)}
        boxes_only = q.get("boxes", ["0"])[0] == "1"   # V0.6.0：只要偵測框（方向燈分析），不跑 CLIP 身分／車型
        gal = [] if boxes_only else load_gallery()
        res = {"ts": int(time.time()), "size": list(img.size), "dets": dets, "slots": {}}
        res["persons"] = persons
        plates = read_plates(img) if q.get("plate", ["1"])[0] != "0" else []
        res["plates"] = plates
        for name, box in slots.items():
            d = pick(dets, box)
            r = {"det": d}
            if d and not boxes_only:
                e = embed(crop(img, d["box"]))
                r["type"] = zero_shot(e)
                r["id"] = classify(e, gal)
            # 車牌屬於這個車位：車牌中心落在該車位的偵測框內（沒偵測到車就看車位框）
            area = d["box"] if d else box
            r["_area"] = area
            # V0.4.0：occ=1 時多回傳「這個車位有車的機率」（學習式，不受日夜／紅外線／車燈影響）
            if q.get("occ", ["0"])[0] == "1":
                po = occ_prob(img, name, box)
                if po is not None:
                    r["occ"] = round(float(po), 3)
            res["slots"][name] = r
        # 一塊車牌只屬於一個車位：包含它的框中面積最小的那個（前景大車的框常蓋住後方車的車牌）
        for p in plates:
            own = [((r["_area"][2] - r["_area"][0]) * (r["_area"][3] - r["_area"][1]), n) for n, r in res["slots"].items()
                   if r["_area"][0] <= p["cx"] <= r["_area"][2] and r["_area"][1] <= p["cy"] <= r["_area"][3]]
            if own:
                n = min(own)[1]
                if "plate" not in res["slots"][n]:
                    res["slots"][n]["plate"] = {"text": p["text"], "conf": p["conf"]}
        for r in res["slots"].values():
            r.pop("_area", None)
        return res


def stats_logger():
    """V0.6.0：每 10 分鐘有排不到／斷線時印一行摘要（取代原本每次 BrokenPipe 的整段 traceback）。"""
    last = {}
    while True:
        time.sleep(600)
        with STATS_LOCK:
            cur = {k: STATS[k] for k in ("ok", "busy", "gone", "pipe", "err")}
            wmax = STATS["wait_max"]
        d = {k: cur[k] - last.get(k, 0) for k in cur}
        if d["busy"] or d["gone"] or d["pipe"] or d["err"]:
            print("stats 10min:", json.dumps(d), "wait_max_total", wmax, flush=True)
        last = cur


if __name__ == "__main__":
    os.makedirs(DATA, exist_ok=True)
    pose_session()                       # V0.6.0：啟動時就載入，避免多件同時處理時重複建立
    ft_session()
    threading.Thread(target=stats_logger, daemon=True).start()
    print("garage_vision ready (slots=%d)" % SCHED.n, flush=True)
    ThreadingHTTPServer(("0.0.0.0", 8099), H).serve_forever()