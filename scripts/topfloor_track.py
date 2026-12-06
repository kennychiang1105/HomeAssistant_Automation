#!/usr/bin/env python3
"""頂樓攝影機逐秒人物軌跡分析（V4.3.6）
V4.3.15（2026-12-06）：第 5 批影片學習（11/26 10:20～12/05 共 379 段，scripts/dev_tools/TRAINING_LOG.md）：上樓起點 up_start_max 0.63→0.60（新舊影片誤判都減少）；去向模型 DEST_LR 用第 1～5 批重訓沒有比較好（追蹤器重播 117→116），維持 v4 與門檻 0.55／0.45；下樓仍只記錄。
V4.3.14（2026-11-26）：第 4 批影片學習（11/07 18:00～11/26 共 976 段，scripts/dev_tools/TRAINING_LOG.md）：上樓起點 up_start_max 0.66→0.63（誤判少約三成、漏判多約 2%）；去向模型 DEST_LR 重訓 v4＋門檻 0.55／0.45。
V4.3.13（2026-11-17）：去向判斷等人消失的秒數 exit_gap_s 2.5→2.0（11-02～11-16 重播：去向對 68/110→70/117，每次提早 0.5 秒）；學習資料（/share/learn_collect/topfloor）每個人物多存關鍵點 k（面向判斷訓練用）；新增 scripts/dev_tools/topfloor_exit_eval.py（用感應器標註評估去向判斷）。
V4.3.11（2026-11-07）：去向學習式分類的採用門檻 0.70／0.30 → 0.60／0.40（10/31～11/07 新影片 173 段重播驗證，模型本身維持 10/31 版，重訓沒有比較好）。
V4.3.6：改用人體姿態模型找人（Garage Vision 0.4.0 pose=1，近 3 天 120 段錄影上樓偵測 24→27／28 段、去向臥室 26→34 段）；另新增「框高縮小」下樓規則（descend_on，預設關）：用近 3 天錄影驗證 up 判斷不受影響（27/27）、能濾掉走向鏡頭的誤判，但涵蓋不到「從房門走向樓梯」的走法，所以先不啟用。


流程：動靜期間每秒一張快照 → Garage Vision add-on（persons_only=1，只跑 YOLO 人物偵測）→ 這支腳本累積軌跡並「提早決定」方向。
  上樓（up）：人在樓梯口往走道（畫面右側）離開；下樓（down）：人往畫面左下的樓梯口走進去；
  pass：只在走道經過；none：有動靜但連續幾幀都沒有人（降雜訊）；unknown：看不出來。
每個方向在一次動靜中只決定一次（fire），之後只輸出狀態。區域與門檻預設值寫在 DEFAULT_CFG，可由 /config/topfloor_ai/topfloor_roi.json 覆蓋（回放學習後調整）。

用法（在 HA 容器內執行，路徑是容器路徑）：
  python3 topfloor_track.py --frame /config/www/snap/tf_cur.jpg --vision http://local-garage-vision:8099      # 增量處理一幀，輸出 JSON
  python3 topfloor_track.py --finalize                                                                      # 動靜結束：輸出最後分類並清掉軌跡
  python3 topfloor_track.py --replay-clip clip.mp4 [--fps 1]                                                # 回放錄影（和上線同一套邏輯）
  python3 topfloor_track.py --selftest
  python3 topfloor_track.py --presence --frame /config/www/snap/tf_off_chk.jpg [--min-conf 0.5]                # V4.3.10：關樓梯燈前確認這張快照有沒有人（輸出 persons 數，-1＝模型連不上）
"""
import argparse
import glob
import json
import os
import subprocess
import sys
import tempfile
import time
import urllib.request

DEFAULT_CFG = {
    'fire_dirs': ['up'],       # 哪些方向可以「提早決定」並發事件。下樓（down）先不發：回放 25 段沒有上下樓標籤的走道錄影，down 誤報 9 段（走道上走向鏡頭也會符合），
                               # 召回又只有 2/9，等累積更多標籤與規則調準再開；down 仍會輸出在 dir／最後分類供記錄
    'descend_on': False,       # V4.3.6：用「框高縮小」判斷下樓（取代走向鏡頭／往左就算下樓的舊規則）。預設關：舊規則的「從房門走向樓梯」（10/23 實錄）屬於另一種下樓走法，新規則還沒涵蓋，需更多實測再合併兩種
    'descend_min_det': 6,
    'descend_h0': 0.45,
    'descend_dh': 0.20,
    'descend_x': 0.45,
    'descend_dx': 0.20,
    'min_conf': 0.35,          # 人物偵測最低信心
    'idle_reset_s': 15,        # 超過這麼久沒有新幀，軌跡歸零
    'none_frames': 4,          # 連續幾幀都沒人 → none
    'up_x': 0.68,              # 上樓：目前位置要在畫面右側（走道）
    'up_dx': 0.08,             # 上樓：比第一次看到的位置再往右至少這麼多
    'up_start_max': 0.60,      # V4.3.15（2026-12-06）：0.63→0.60。11/26～12/05 新影片 293 段（去重）：誤判上樓 18→16、抓到 79→79；第 4 批 745 段：誤判 34→32、抓到 185→183（0.56 誤判更少但第 4 批漏判多 5 段，取折衷）
         # V4.3.14（2026-11-26）：0.66→0.63。11/07～11/26 新影片 745 段（去重）：誤判上樓 49→34、抓到 190→185；前後半日期與第 3 批舊影片分開看都一致（誤判少約三成）
         # 上樓：第一次看到的位置要在這個 x 以左（從樓梯口側出現）
    'up_min_det': 2,
    'down_x': 0.50,            # 下樓：目前位置要在畫面左側（樓梯口）
    'down_dx': 0.20,           # 下樓：比軌跡最右邊再往左至少這麼多
    'down_min_det': 2,
    'pass_min_det': 4,         # 結束時偵測幀數 ≥ 這個且位移小 → pass
    'pass_max_dx': 0.15,
    'emerge_y': 0.97,          # 上樓（爬上來）：第一次看到時腳在畫面外（框底貼著畫面底邊）
    'emerge_h': 0.40,          #   且只露出頭肩（框高小於這個）
    'emerge_dh': 0.15,         #   之後框高要增加至少這麼多
    'far_y': 0.92,             # 下樓（走向樓梯）：第一次看到時腳還在畫面內（距離遠）
    'approach_dy': 0.06,       #   之後腳底 y 增加至少這麼多（走近鏡頭）
    'approach_dh': 0.12,       #   且框高增加至少這麼多
    'stair_x': 0.45,           # 軌跡結束在樓梯口區（x 小於這個、腳底接近畫面底）→ 傾向下樓
    'stair_bottom': 0.90,
    # ── 最後去向（人消失在畫面哪裡）：往左下樓梯口（x≈0.35、腳底貼底）消失＝下樓；在右側房門口區（x≥0.60）消失＝進房，
    #    書房與臥室門的位置差不多，所以用走動方向分辨（往右走到門口＝臥室，從右邊緣往左走到門口＝書房）。區域與門檻可用 topfloor_roi.json 覆蓋
    'exit_gap_s': 2.0,         # 人消失超過這麼久（秒）才判斷去向
    'exit_min_det': 4,         # 這一段至少要偵測到幾幀（V4.3.7：2→4。10/30 23:26 從臥室走向樓梯，只拍到 2 幀就判成進書房、樓梯燈被關；回放 120 段：判錯書房 3→2、臥室判成書房 8→5，看不出的改由實體感應器決定）
    'exit_stairs_x': 0.45,     # 最後位置 x 小於這個、腳底 y 不小於 exit_stairs_y → 樓梯口（下樓）
    'exit_stairs_y': 0.90,
    'exit_edge_x': 0.86,       # 最後位置 x 不小於這個 → 右邊緣（臥室側）
    'exit_door_x': 0.60,       # 最後位置 x 不小於這個 → 在房門口區消失（書房／臥室）；再用走動方向分辨
    'dest_lr_on': True,        # V4.3.9：房門口消失時，用學習式分類（邏輯迴歸，10/27～10/31 共 88 段書房／臥室走動，依日期留一驗證：書房判對 59%→83%、臥室 90%）判斷書房 or 臥室；不夠有把握（0.3～0.7）才用下面的位移規則
    'dest_lr_hi': 0.55,        # V4.3.14（2026-11-26）：去向模型用 10/27～11/26 共 721 段重訓（DEST_LR v4），門檻 0.60／0.40→0.55／0.45；新影片 460 段追蹤器重播判對 321→332、判錯 80→73
           # V4.3.11（2026-11-07）：0.70／0.30 → 0.60／0.40。用 10/27～11/07 共 261 段（新影片 173 段）追蹤器重播：判對 217→221、判錯 20→18、看不出 24→22；
    'dest_lr_lo': 0.45,        #   新影片單看也是判對 139→141、判錯 17→16（0.5 以下的位移規則在這區間反而常錯）
    'exit_dx': 0.05,           # 房門口區消失時，位移（最後 x － 第一次 x）≥ +這個＝臥室、≤ －這個＝書房
}


def load_cfg(workdir):
    cfg = dict(DEFAULT_CFG)
    p = os.path.join(workdir, 'topfloor_roi.json')
    if os.path.exists(p):
        try:
            cfg.update(json.load(open(p, encoding='utf-8')))
        except Exception:  # noqa: BLE001
            pass
    return cfg


def main_person(persons, cfg):
    """多人時取最大的那個（離攝影機最近、信心高）"""
    best, bs = None, 0.0
    for p in persons or []:
        if p.get('conf', 0) < cfg['min_conf']:
            continue
        b = p['box']
        area = max(0.0, (b[2] - b[0]) * (b[3] - b[1]))
        s = area * p['conf']
        if s > bs:
            best, bs = p, s
    if best is None:
        return None
    b = best['box']
    return {'x': round((b[0] + b[2]) / 2, 3), 'y': round(b[3], 3), 'h': round(b[3] - b[1], 3), 'conf': best['conf']}


def decide(frames, cfg):
    """frames: [{'t', 'p': None|{x,y,h,conf}}]。回傳 {'dir', 'conf', 'reason'}；dir 為 up / down / none / unknown（pass 只在 final 判）"""
    det = [f['p'] for f in frames if f['p']]
    if not det:
        if len(frames) >= cfg['none_frames']:
            return {'dir': 'none', 'conf': 0.8, 'reason': '連續 %d 幀都沒人' % len(frames)}
        return {'dir': 'unknown', 'conf': 0.0, 'reason': '還沒看到人'}
    xs = [p['x'] for p in det]
    cur, mn, mx = xs[-1], min(xs), max(xs)
    first, last = det[0], det[-1]
    # 上樓（從樓梯爬上來）：第一次看到時只有頭肩從畫面底邊冒出來（腳在畫面外：y 貼底、框很矮），之後越來越高；或從樓梯口側往右走出去
    emerge = len(det) >= 2 and first['y'] >= cfg['emerge_y'] and first['h'] <= cfg['emerge_h'] and (last['h'] - first['h']) >= cfg['emerge_dh']
    walk_right = len(det) >= cfg['up_min_det'] and cur >= cfg['up_x'] and (cur - xs[0]) >= cfg['up_dx'] and xs[0] <= cfg['up_start_max']
    up = emerge or walk_right
    # 下樓：①從遠處（腳還看得到、y 不貼底）走向鏡頭／樓梯口（y 變大、框變高）；②往左進入樓梯口並逐漸沉下去
    approach = len(det) >= 2 and first['y'] <= cfg['far_y'] and (last['y'] - first['y']) >= cfg['approach_dy'] and (last['h'] - first['h']) >= cfg['approach_dh']
    to_stairs = len(det) >= cfg['down_min_det'] and cur <= cfg['down_x'] and (mx - cur) >= cfg['down_dx']
    # V4.3.6：下樓＝人從走道站著往左走進樓梯口，身體高度越來越矮（頭沉到樓梯口下面）。用「框高縮小」區分走向鏡頭（框高變大）造成的誤判；
    #   用 10/27～10/29 共 120 段頂樓錄影（姿態模型偵測）調出：起點框高 ≥0.45、框高縮小 ≥0.2、往左位移 ≥0.2、最後 x ≤0.45、至少 6 幀
    if cfg.get('descend_on'):
        approach = False
        to_stairs = (len(det) >= cfg['descend_min_det'] and first['h'] >= cfg['descend_h0'] and (first['h'] - last['h']) >= cfg['descend_dh']
                     and cur <= cfg['descend_x'] and (xs[0] - cur) >= cfg['descend_dx'])
    dn = approach or to_stairs
    if emerge:
        dn = False      # 頭肩從畫面底邊冒出來＝爬樓梯上來，優先於其他下樓規則
    if up and dn:
        up_m, dn_m = cur - xs[0], mx - cur
        up, dn = up_m >= dn_m, dn_m > up_m
    if up:
        return {'dir': 'up', 'conf': round(min(1.0, 0.6 + (cur - xs[0])), 2), 'reason': '往右離開樓梯口 x %.2f→%.2f' % (xs[0], cur)}
    if dn:
        return {'dir': 'down', 'conf': round(min(1.0, 0.6 + (mx - cur) / 2), 2), 'reason': '往左進入樓梯口 x %.2f→%.2f' % (mx, cur)}
    return {'dir': 'unknown', 'conf': 0.0, 'reason': '方向還不明確（x %.2f，範圍 %.2f～%.2f）' % (cur, mn, mx)}


def final_class(frames, cfg, decided):
    """動靜結束後的最終分類"""
    det = [f['p'] for f in frames if f['p']]
    if decided:
        return {'dir': decided, 'conf': 0.9, 'reason': '提早決定'}
    if not det:
        return {'dir': 'none', 'conf': 0.8, 'reason': '整段動靜都沒有人'}
    xs = [p['x'] for p in det]
    last = det[-1]
    if len(det) >= cfg['pass_min_det'] and (max(xs) - min(xs)) <= cfg['pass_max_dx']:
        return {'dir': 'pass', 'conf': 0.6, 'reason': '在走道停留／經過，位移很小'}
    if last['x'] <= cfg['stair_x'] and last['y'] >= cfg['stair_bottom'] and xs[0] > last['x']:
        return {'dir': 'down', 'conf': 0.6, 'reason': '最後出現在樓梯口區'}
    if len(det) >= 2 and xs[-1] - xs[0] >= cfg['up_dx']:
        return {'dir': 'up', 'conf': 0.55, 'reason': '整體往右移動'}
    return {'dir': 'unknown', 'conf': 0.0, 'reason': '看不出方向（偵測 %d 幀）' % len(det)}


DEST_LR = {"mean": [0.700634, 0.840873, 0.5461, 0.139438, 0.561195, 0.006567, 0.032066, 0.157572, 0.765429, 0.996186, 21.503467, 12.106047, 0.384987, 0.595133], "scale": [0.128377, 0.157649, 0.197846, 0.261842, 0.213452, 0.092132, 0.148053, 0.347825, 0.050281, 0.015461, 20.623843, 10.584158, 0.148699, 0.135776], "w": [0.032857, 0.551407, 0.075277, -0.426535, 0.542992, -0.023183, 0.454418, -0.575723, -0.355378, -0.006726, 0.203955, 0.952801, 0.654811, 1.681742], "b": -0.040483, "order": "x_last,y_last,h_last,dx_total,x_first,dx_last3,dx_last6,dh_total,h_max,y_max,n,duration,x_range,x_mean"}


def dest_lr_prob(seg):
    """房門口消失時：用軌跡特徵（最後位置、位移、框高、幀數、時間）估「進書房」的機率；特徵順序見 DEST_LR['order']。seg 不到 4 幀回傳 None"""
    import math
    det = [f['p'] for f in seg if f['p']]
    if len(det) < 4:
        return None
    xs = [p['x'] for p in det]
    ys = [p['y'] for p in det]
    hs = [p['h'] for p in det]
    n = len(xs)
    ts = [f['t'] for f in seg if f['p']]
    f = [xs[-1], ys[-1], hs[-1], xs[-1] - xs[0], xs[0], xs[-1] - xs[max(0, n - 3)], xs[-1] - xs[max(0, n - 6)], hs[-1] - hs[0], max(hs), max(ys), n,
         ts[-1] - ts[0], max(xs) - min(xs), sum(xs) / n]
    z = DEST_LR['b'] + sum(w * (v - m) / sc for w, v, m, sc in zip(DEST_LR['w'], f, DEST_LR['mean'], DEST_LR['scale']))
    return 1.0 / (1.0 + math.exp(-z))


def exit_zone(seg, cfg):
    """seg: 這一段的偵測（[{'t','p'}]，時間順序）。回傳 {'zone','dest','origin','reason'}；zone＝stairs／right_edge／door_mid／unknown"""
    first, last = seg[0]['p'], seg[-1]['p']
    dx = last['x'] - first['x']
    origin = 'stairs' if first['x'] <= cfg['exit_stairs_x'] else ('right_edge' if first['x'] >= cfg['exit_edge_x'] else 'door_mid')
    if last['x'] <= cfg['exit_stairs_x'] and last['y'] >= cfg['exit_stairs_y']:
        zone, dest = 'stairs', 'stairs'
    elif last['x'] >= cfg['exit_door_x']:
        # 書房門與臥室門在畫面裡都落在 x≈0.70～0.80（10/20～10/28 共 82 段錄影），位置分不出來，改看「從哪一側走過來」：
        # 從左側（樓梯側）往右走到門口消失＝臥室；從右邊緣往左走到門口消失＝書房；位移太小就不猜
        zone = 'right_edge' if last['x'] >= cfg['exit_edge_x'] else 'door_mid'
        dest = 'bedroom' if dx >= cfg['exit_dx'] else ('study' if dx <= -cfg['exit_dx'] else '')
        if cfg.get('dest_lr_on'):
            pl = dest_lr_prob(seg)
            if pl is not None and pl >= cfg['dest_lr_hi']:
                dest = 'study'
            elif pl is not None and pl <= cfg['dest_lr_lo']:
                dest = 'bedroom'
    else:
        zone, dest = 'unknown', ''
    return {'zone': zone, 'dest': dest, 'origin': origin, 'dx': round(dx, 2), 'x': last['x'], 'y': last['y'], 'h': last['h'],
            'reason': '消失在 x %.2f y %.2f（起點 x %.2f，位移 %+.2f，共 %d 幀）→ %s' % (last['x'], last['y'], first['x'], dx, len(seg), dest or '看不出')}


class Tracker:
    def __init__(self, cfg, state=None):
        self.cfg = cfg
        s = state or {}
        self.frames = s.get('frames', [])
        self.fired = s.get('fired', [])
        self.t_last = s.get('t_last', 0)
        self.exit_mark = s.get('exit_mark', 0)      # 已經判過去向的最後一次偵測時間

    def dump(self):
        return {'frames': self.frames[-120:], 'fired': self.fired, 't_last': self.t_last, 'exit_mark': self.exit_mark}

    def exit_check(self, t, force=False):
        """人消失超過 exit_gap_s（force＝動靜結束時不等）就判斷最後去向；每一段只判一次"""
        det = [f for f in self.frames if f['p'] and f['t'] > self.exit_mark]
        if len(det) < self.cfg['exit_min_det']:
            return None
        if not force and t - det[-1]['t'] < self.cfg['exit_gap_s']:
            return None
        r = exit_zone(det, self.cfg)
        self.exit_mark = det[-1]['t']
        return r

    def add(self, t, persons):
        if self.t_last and t - self.t_last > self.cfg['idle_reset_s']:
            self.frames, self.fired, self.exit_mark = [], [], 0
        self.t_last = t
        p = main_person(persons, self.cfg)
        self.frames.append({'t': round(t, 2), 'p': p})
        n_all = len([x for x in (persons or []) if x.get('conf', 0) >= self.cfg['min_conf']])
        res = decide(self.frames, self.cfg)
        fire = ''
        # up / down 互斥：已經決定過其中一個就不再改口；none（沒人）只在 finalize 時判斷（動靜剛開始時人還沒走進畫面是正常的）
        if res['dir'] in self.cfg['fire_dirs'] and not ({'up', 'down'} & set(self.fired)):
            self.fired.append(res['dir'])
            fire = res['dir']
        out = {'persons': n_all, 'main': p, 'dir': res['dir'], 'conf': res['conf'], 'reason': res['reason'], 'fire': fire,
               'frames': len(self.frames), 'detected': len([f for f in self.frames if f['p']])}
        if p is None:
            ex = self.exit_check(t)
            if ex:
                out['exit'] = ex
        return out

    def finalize(self):
        decided = next((d for d in self.fired if d in ('up', 'down')), '')
        r = final_class(self.frames, self.cfg, decided)
        r['frames'] = len(self.frames)
        r['detected'] = len([f for f in self.frames if f['p']])
        r['already_fired'] = list(self.fired)
        ex = self.exit_check(self.t_last, force=True)       # 動靜結束時還沒判過去向的最後一段
        if ex:
            r['exit'] = ex
        return r


def vision_persons(url, jpg_path, timeout=20):
    data = open(jpg_path, 'rb').read()
    # V4.3.6：pose=1＝用人體姿態模型（YOLO11-pose）找人；add-on 沒有姿態模型時自動退回一般人物偵測，格式相同（框＋信心，另多 kp 關鍵點）
    req = urllib.request.Request(url.rstrip('/') + '/analyze?slots=front=0,0,1,1&plate=0&persons_only=1&pose=1', data=data,
                                 headers={'Content-Type': 'image/jpeg'})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return json.load(r).get('persons', [])


def cmd_frame(a):
    os.makedirs(a.dir, exist_ok=True)
    cfg = load_cfg(a.dir)
    sp = os.path.join(a.dir, 'track.json')
    state = {}
    if os.path.exists(sp) and not a.reset:
        try:
            state = json.load(open(sp, encoding='utf-8'))
        except Exception:  # noqa: BLE001
            state = {}
    t0 = time.time()
    try:
        persons = vision_persons(a.vision, a.frame)
    except Exception as e:  # noqa: BLE001
        print(json.dumps({'error': str(e)[:120]}))
        return
    tr = Tracker(cfg, state)
    out = tr.add(a.t or time.time(), persons)
    json.dump(tr.dump(), open(sp, 'w', encoding='utf-8'))
    out['ms'] = int((time.time() - t0) * 1000)
    try:
        collect_frame(a.frame, a.t or time.time(), persons, out)
    except Exception:  # noqa: BLE001
        pass
    print(json.dumps(out, ensure_ascii=False))


def cmd_presence(a):
    """V4.3.10：08-5C 自動關樓梯燈前確認畫面有沒有人。只看人物偵測，不碰軌跡狀態（track.json）。"""
    cfg = load_cfg(a.dir)
    mc = a.min_conf if a.min_conf is not None else max(cfg['min_conf'], 0.5)
    try:
        persons = [p for p in vision_persons(a.vision, a.frame) if p.get('conf', 0) >= mc]
    except Exception as e:  # noqa: BLE001
        print(json.dumps({'persons': -1, 'error': str(e)[:120]}))
        return
    print(json.dumps({'persons': len(persons), 'boxes': [[round(v, 3) for v in (p.get('box') or [])] + [round(p.get('conf', 0), 2)] for p in persons]}))


COLLECT_DIR = '/share/learn_collect/topfloor'
COLLECT_KEEP_DAYS = 14


def _round_kp(kp):
    """V4.3.13：學習資料多存人體關鍵點（四捨五入到小數 3 位，約 +0.3KB／幀），之後可用肩膀／臀部方向判斷面向（走進房間或走出來）"""
    try:
        return [[round(float(v), 3) for v in pt] for pt in kp] if kp else None
    except Exception:  # noqa: BLE001
        return None


def collect_frame(src, t, persons, out):
    """V4.3.9 學習資料自動收集：動靜期間分析過的每一張快照（約 15 KB）＋當下人物框與追蹤判斷，存到 /share/learn_collect/topfloor/<日期>/，
    之後用 08-5J 實體感應器事件（上樓／進書房／進臥室）當標註，對照模型判斷，挑出不一致的重新學習。保留 14 天。"""
    import datetime as dt
    import shutil
    day = dt.datetime.fromtimestamp(t).strftime('%Y%m%d')
    d = os.path.join(COLLECT_DIR, day)
    new_day = not os.path.isdir(d)
    os.makedirs(d, exist_ok=True)
    stamp = dt.datetime.fromtimestamp(t).strftime('%H%M%S_%f')[:10]
    shutil.copyfile(src, os.path.join(d, stamp + '.jpg'))
    rec = {'t': round(t, 2), 'file': stamp + '.jpg', 'dir': out.get('dir'), 'fire': out.get('fire'), 'reason': out.get('reason'),
           'persons': [{'c': p.get('conf'), 'b': p.get('box'), 'k': _round_kp(p.get('kp'))} for p in (persons or [])]}
    if out.get('exit'):
        rec['exit'] = out['exit']
    with open(os.path.join(d, 'index.jsonl'), 'a', encoding='utf-8') as f:
        f.write(json.dumps(rec, ensure_ascii=False) + '\n')
    if new_day:                                   # 每天第一次寫入時清掉超過保留天數的資料夾
        cut = (dt.datetime.fromtimestamp(t) - dt.timedelta(days=COLLECT_KEEP_DAYS)).strftime('%Y%m%d')
        for n in os.listdir(COLLECT_DIR):
            if n.isdigit() and n < cut:
                shutil.rmtree(os.path.join(COLLECT_DIR, n), ignore_errors=True)


def cmd_finalize(a):
    cfg = load_cfg(a.dir)
    sp = os.path.join(a.dir, 'track.json')
    state = json.load(open(sp, encoding='utf-8')) if os.path.exists(sp) else {}
    out = Tracker(cfg, state).finalize()
    json.dump({'frames': [], 'fired': [], 't_last': 0}, open(sp, 'w', encoding='utf-8'))
    print(json.dumps(out, ensure_ascii=False))


def replay_clip(clip, vision, cfg, fps=1.0, scale=640):
    d = tempfile.mkdtemp(prefix='tfr_')
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', clip, '-vf', 'fps=%s,scale=%d:-1' % (fps, scale), os.path.join(d, 'f%04d.jpg')], check=True)
    tr = Tracker(cfg)
    rows = []
    for i, f in enumerate(sorted(glob.glob(os.path.join(d, '*.jpg')))):
        t = i / fps
        o = tr.add(t, vision_persons(vision, f))
        rows.append((round(t, 1), o['main'], o['dir'], o['fire'], o.get('exit')))
    fin = tr.finalize()
    for f in glob.glob(os.path.join(d, '*')):
        os.remove(f)
    os.rmdir(d)
    return rows, fin


def cmd_replay(a):
    cfg = load_cfg(a.dir)
    rows, fin = replay_clip(a.replay_clip, a.vision, cfg, a.fps)
    for r in rows:
        if r[1] or r[3] or r[4]:
            print('%5.1fs' % r[0], r[1], r[2], ('FIRE ' + r[3]) if r[3] else '', ('EXIT ' + json.dumps(r[4], ensure_ascii=False)) if r[4] else '')
    print('FINAL', json.dumps(fin, ensure_ascii=False))


# 由 10/28 00:46（下樓）、00:49（上樓）兩段真實錄影，用 add-on 偵測出的人物框中心／腳底整理成的軌跡（每 0.5 秒一幀，None＝沒偵測到）
REAL_DOWN = [(0.73, 0.99), (0.705, 0.99), (0.675, 0.99), (0.69, 0.99), (0.695, 0.99), (0.75, 0.99), (0.785, 0.99), (0.78, 0.99),
             (0.705, 0.98), (0.615, 0.99), (0.475, 0.99), (0.405, 0.99), None, (0.32, 1.0), None, None, (0.335, 0.99), (0.34, 1.0)]
REAL_UP = [(0.615, 0.99), (0.70, 0.99), (0.755, 1.0), (0.745, 1.0), (0.73, 0.91)]


def _run_seq(seq, cfg, step=1):
    tr, fired = Tracker(cfg), []
    for i, p in enumerate(seq[::step]):
        h = p[2] if (p is not None and len(p) > 2) else 0.6
        persons = [] if p is None else [{'conf': 0.9, 'box': [p[0] - 0.1, p[1] - h, p[0] + 0.1, p[1]]}]
        o = tr.add(i * step * 0.5, persons)
        if o['fire']:
            fired.append((i * step * 0.5, o['fire']))
    return fired, tr.finalize()


def selftest():
    cfg = dict(DEFAULT_CFG)
    cfg['fire_dirs'] = ['up', 'down']      # 測試判斷規則本身；上線預設只發 up
    errors = []
    f, fin = _run_seq(REAL_DOWN, cfg)
    if not f or f[0][1] != 'down':
        errors.append('真實下樓軌跡沒有判成 down：%s %s' % (f, fin))
    f, fin = _run_seq(REAL_UP, cfg)
    if not f or f[0][1] != 'up':
        errors.append('真實上樓軌跡沒有判成 up：%s %s' % (f, fin))
    # 1 秒一幀（上線的實際節奏）也要判得出來
    f, _ = _run_seq(REAL_DOWN, cfg, step=2)
    if not f or f[0][1] != 'down':
        errors.append('1 秒一幀下樓判不出來：%s' % f)
    f, _ = _run_seq(REAL_UP, cfg, step=2)
    if not f or f[0][1] != 'up':
        errors.append('1 秒一幀上樓判不出來：%s' % f)
    # 爬樓梯上來：頭肩先從畫面底邊冒出來，框越來越高（10/23 00:44 錄影，x,腳底y,框高）
    f, fin = _run_seq([(0.64, 1.0, 0.21), (0.73, 0.99, 0.54), (0.70, 0.99, 0.78), (0.72, 0.87, 0.69)], cfg)
    if not f or f[0][1] != 'up':
        errors.append('爬樓梯上來沒判成 up：%s' % f)
    # 從房門走向樓梯（遠處走近）：10/23 22:07 錄影
    f, fin = _run_seq([(0.67, 0.78, 0.37), (0.69, 0.89, 0.70), (0.57, 0.99, 0.79), (0.69, 0.89, 0.73)], cfg)
    if not f or f[0][1] != 'down':
        errors.append('走向樓梯沒判成 down：%s' % f)
    # V4.3.6 框高縮小下樓規則（descend_on）：站在走道（框高 0.65）往左走進樓梯口、框高縮到 0.3（t050 10/27 22:53 實錄的形狀）\n    dcfg = dict(cfg, descend_on=True)\n    f, fin = _run_seq([(0.72, 0.99, 0.65), (0.66, 0.99, 0.62), (0.6, 0.99, 0.55), (0.54, 0.99, 0.5), (0.48, 0.99, 0.42), (0.43, 1.0, 0.36), (0.4, 1.0, 0.3)], dcfg)\n    if not f or f[0][1] != 'down':\n        errors.append('框高縮小下樓沒判成 down：%s' % f)\n    # 走向鏡頭（框高變大）不是下樓\n    f, fin = _run_seq([(0.5, 0.7, 0.3), (0.46, 0.8, 0.4), (0.43, 0.9, 0.5), (0.42, 0.97, 0.62), (0.4, 1.0, 0.7), (0.4, 1.0, 0.75)], dcfg)\n    if f and f[0][1] == 'down':\n        errors.append('走向鏡頭被判成 down：%s' % f)\n    # 最後去向：往右走到房門口消失＝臥室；從右邊緣往左走到房門口消失＝書房；往左下樓梯口消失＝下樓；位移太小不猜
    def exits(seq):
        tr, out = Tracker(dict(cfg, exit_min_det=2)), []          # 去向規則本身用短序列測；最少幀數另外測
        for i, p in enumerate(seq):
            h = 0.6
            persons = [] if p is None else [{'conf': 0.9, 'box': [p[0] - 0.1, p[1] - h, p[0] + 0.1, p[1]]}]
            o = tr.add(i * 0.5, persons)
            if o.get('exit'):
                out.append(o['exit']['dest'])
        return out, tr
    gone = [None] * 7
    for name, seq, want in (('往右走到門口', [(0.35, 0.99), (0.5, 0.99), (0.65, 0.99), (0.74, 0.99)], 'bedroom'),
                            ('從右邊緣往左走到門口', [(0.91, 0.99), (0.85, 0.99), (0.78, 0.99), (0.73, 0.99)], 'study'),
                            ('往左下樓梯口', [(0.8, 0.99), (0.6, 0.99), (0.42, 0.99), (0.35, 1.0)], 'stairs'),
                            ('原地不動', [(0.72, 0.99), (0.73, 0.99), (0.72, 0.99)], '')):
        got, _ = exits(seq + gone)
        if got != [want]:
            errors.append('去向 %s 應為 %r，實際 %r' % (name, want, got))
    got, _ = exits([(0.35, 0.99), (0.5, 0.99), (0.65, 0.99), (0.74, 0.99)] + [None] * 3)      # 消失還不到 2.5 秒：先不判
    if got:
        errors.append('消失不到 2.5 秒不該判去向：%r' % got)
    got, tr = exits([(0.35, 0.99), (0.5, 0.99), (0.65, 0.99), (0.74, 0.99)] + [None] * 3)
    if tr.finalize().get('exit', {}).get('dest') != 'bedroom':
        errors.append('動靜結束時要補判去向')
    # V4.3.7：預設只拍到 2～3 幀的一段不判去向（避免走向樓梯時被誤判成進書房）
    trs = Tracker(cfg)
    for i, p in enumerate([(0.94, 0.99), (0.86, 0.99)] + [None] * 7):
        o = trs.add(i * 0.5, [] if p is None else [{'conf': 0.9, 'box': [p[0] - 0.1, p[1] - 0.6, p[0] + 0.1, p[1]]}])
        if o.get('exit') and o['exit'].get('dest'):
            errors.append('只有 2 幀不該判去向：%r' % o['exit'])
    # 沒人：只在 finalize 判
    f, fin = _run_seq([None] * 6, cfg)
    if f or fin['dir'] != 'none':
        errors.append('沒人沒判成 none：%s %s' % (f, fin))
    # 走道經過（位移小）
    f, fin = _run_seq([(0.55, 0.9), (0.56, 0.9), (0.55, 0.9), (0.57, 0.9), (0.56, 0.9)], cfg)
    if f or fin['dir'] != 'pass':
        errors.append('走道經過沒判成 pass：%s %s' % (f, fin))
    # 只看到一幀：不亂猜
    f, fin = _run_seq([(0.7, 0.9)], cfg)
    if f:
        errors.append('只有一幀不該提早決定：%s' % f)
    # 隔太久自動歸零
    tr = Tracker(cfg)
    tr.add(100, [{'conf': 0.9, 'box': [0.6, 0.3, 0.8, 0.99]}])
    tr.add(140, [])
    if len(tr.frames) != 1:
        errors.append('閒置後軌跡沒歸零：%d' % len(tr.frames))
    print(json.dumps({'selftest': 'PASS' if not errors else 'FAIL', 'errors': errors}, ensure_ascii=False))
    return 0 if not errors else 1


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--frame')
    ap.add_argument('--t', type=float)
    ap.add_argument('--vision', default='http://local-garage-vision:8099')
    ap.add_argument('--dir', default='/config/topfloor_ai')
    ap.add_argument('--reset', action='store_true')
    ap.add_argument('--finalize', action='store_true')
    ap.add_argument('--replay-clip')
    ap.add_argument('--fps', type=float, default=1.0)
    ap.add_argument('--selftest', action='store_true')
    ap.add_argument('--presence', action='store_true', help='只確認這張快照有沒有人（關燈前用）')
    ap.add_argument('--min-conf', type=float, help='--presence 的人物信心門檻（預設 max(min_conf, 0.5)）')
    a = ap.parse_args()
    if a.selftest:
        sys.exit(selftest())
    if a.presence and a.frame:
        return cmd_presence(a)
    if a.replay_clip:
        return cmd_replay(a)
    if a.finalize:
        return cmd_finalize(a)
    if a.frame:
        return cmd_frame(a)
    ap.print_help()


if __name__ == '__main__':
    main()
