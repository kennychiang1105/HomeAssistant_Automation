"""第 5 批（2026-12-06）：新畫面（frames5）的車框（車庫微調版 YOLO 960），給 occ5.py 標「困難正樣本」（同第 3 批 pseudo3 的 ft960 部分）。"""
import os, json, time
from ultralytics import YOLO
D = r'C:\ai_lab\garage\frames5'
names = sorted(os.listdir(D))
out = {}
t0 = time.time()
m = YOLO(r'C:\ai_lab\garage\runs\garage_m\weights\best.pt')
B = 16
for i in range(0, len(names), B):
    rs = m.predict([os.path.join(D, n) for n in names[i:i + B]], imgsz=960, conf=0.2, iou=0.5, verbose=False, device=0, half=True)
    for n, r in zip(names[i:i + B], rs):
        dets = []
        for b, c, k in zip(r.boxes.xyxyn.cpu().numpy(), r.boxes.conf.cpu().numpy(), r.boxes.cls.cpu().numpy()):
            dets.append({'cls': 'car' if int(k) == 0 else 'person', 'conf': round(float(c), 3), 'box': [round(float(v), 4) for v in b]})
        out[n] = {'ft960': dets}
    if i % 1600 == 0:
        print(i, len(names), round(time.time() - t0), flush=True)
json.dump(out, open(r'C:\ai_lab\garage\pseudo5.json', 'w'))
print('DONE', len(out), round(time.time() - t0), flush=True)
