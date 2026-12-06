"""第 5 批（2026-12-06）：車位有沒有車（CLIP 特徵＋邏輯迴歸）加入 11/07 18:00～12/05 新畫面（frames5，14,940 張）重新訓練，依日期留一和現行 v3 比較。用法：occ5.py [save]
標籤規則同第 3 批：第 3 批資料沿用 occ3 的標法（v2 機率＋pseudo3 車框）；第 5 批新資料＝現行 v3 很有把握（≥0.9／≤0.1）＋困難正樣本
（v3 0.1～0.9、但微調 YOLO 的車框中心在車位內且蓋住車位 ≥ 50%，例如有人擋在車前）；其餘不標。
注意：很有把握的標籤來自 v3 自己，所以「判對率」偏向 v3；真正比較的是困難正樣本與「很有把握的比例」。"""
import numpy as np, json, sys
from sklearn.linear_model import LogisticRegression
G = r'C:\ai_lab\garage'
d1 = np.load(G + r'\emb.npz'); d2 = np.load(G + r'\emb2.npz'); d3 = np.load(G + r'\emb3.npz'); d5 = np.load(G + r'\emb5.npz')
cl = json.load(open(G + r'\clusters.json'))
rows2 = {r['name']: r for r in json.load(open(G + r'\new_eval.json'))}
rows3 = {r['name']: r for r in json.load(open(G + r'\eval3.json'))}
rows5 = {r['name']: r for r in json.load(open(G + r'\eval5.json'))}
P3 = json.load(open(G + r'\pseudo3.json'))
P5 = json.load(open(G + r'\pseudo5.json'))
roi = json.load(open(G + r'\garage_roi.json', encoding='utf-8'))
cur = json.load(open(G + r'\occ_model_v3.json'))
occ = {'front': {1, 3, 5, 6, 7, 8, 9, 10, 11, 13}, 'back': {0, 2, 3, 4, 6, 9, 10, 12, 13}}
emp = {'front': {0, 2, 4}, 'back': {1, 8, 11}}
names3 = list(d3['names']); names5 = list(d5['names'])
days5 = np.array([n[2:6] for n in names5])


def cover(b, r):
    ix = max(0, min(b[2], r[2]) - max(b[0], r[0])); iy = max(0, min(b[3], r[3]) - max(b[1], r[1]))
    return ix * iy / ((r[2] - r[0]) * (r[3] - r[1]))


def prob(m, X):
    return 1 / (1 + np.exp(-(X @ np.array(m['w']) + m['b'])))


def label(names, rows, P, slot, R):
    y, hard = [], []
    for n in names:
        p = rows[n][slot][0]
        boxes = [x['box'] for x in P[n].get('ft960', []) if x['cls'] == 'car' and x['conf'] >= 0.5]
        parked = any(R[0] <= (b[0] + b[2]) / 2 <= R[2] and R[1] <= (b[1] + b[3]) / 2 <= R[3] and cover(b, R) >= 0.5 for b in boxes)
        if p >= 0.9:
            y.append(1); hard.append(False)
        elif p <= 0.1:
            y.append(0); hard.append(False)
        elif parked:
            y.append(1); hard.append(True)
        else:
            y.append(-1); hard.append(False)
    return np.array(y), np.array(hard)


out = {}
for slot in ('front', 'back'):
    R = roi['slots'][slot]['body']
    lab = np.array(cl[slot]); y1 = np.full(len(lab), -1)
    for c in occ[slot]: y1[lab == c] = 1
    for c in emp[slot]: y1[lab == c] = 0
    X1, Y1 = d1[slot][y1 >= 0], y1[y1 >= 0]
    y2 = np.array([0 if rows2[n][slot][0] < 0.1 else 1 if rows2[n][slot][0] > 0.9 else (1 if 0.2 < rows2[n][slot][0] < 0.8 else -1) for n in d2['names']])
    X2, Y2 = d2[slot][y2 >= 0], y2[y2 >= 0]
    y3, _ = label(names3, rows3, P3, slot, R)
    X3, Y3 = d3[slot][y3 >= 0], y3[y3 >= 0]
    y5, hard = label(names5, rows5, P5, slot, R)
    X5 = d5[slot]
    print('==', slot, '| 舊資料', len(Y1) + len(Y2) + len(Y3), '| 新資料標註', int((y5 >= 0).sum()), '（有車', int((y5 == 1).sum()), '空', int((y5 == 0).sum()),
          '困難正樣本', int(hard.sum()), '）未標', int((y5 < 0).sum()))
    po = prob(cur[slot], X5)
    tot = {'v3': [0, 0, 0, 0, 0], 'new': [0, 0, 0, 0, 0]}
    for dday in sorted(set(days5)):
        te = days5 == dday
        tr5 = (~te) & (y5 >= 0)
        clf = LogisticRegression(C=10, max_iter=5000, class_weight='balanced').fit(np.vstack([X1, X2, X3, X5[tr5]]), np.concatenate([Y1, Y2, Y3, y5[tr5]]))
        pn = clf.predict_proba(X5[te])[:, 1]
        for k, pp in (('v3', po[te]), ('new', pn)):
            yy, hh = y5[te], hard[te]
            m = yy >= 0
            tot[k][0] += m.sum()
            tot[k][1] += ((pp[m] > 0.5) == yy[m]).sum()
            tot[k][2] += (((pp[m] >= 0.8) & (yy[m] == 0)) | ((pp[m] <= 0.2) & (yy[m] == 1))).sum()
            tot[k][3] += (pp[hh] >= 0.8).sum()
            tot[k][4] += ((pp >= 0.8) | (pp <= 0.2)).sum()
    nh = int(hard.sum())
    for k in ('v3', 'new'):
        a = tot[k]
        print('  %-3s 標註幀 %d 判對 %.2f%% | 很有把握卻判錯 %d | 困難正樣本很有把握判有車 %d/%d | 全部 %d 幀中很有把握的 %.1f%%' % (
            k, a[0], 100 * a[1] / max(1, a[0]), a[2], a[3], nh, len(names5), 100 * a[4] / len(names5)))
    clf = LogisticRegression(C=10, max_iter=5000, class_weight='balanced').fit(np.vstack([X1, X2, X3, X5[y5 >= 0]]), np.concatenate([Y1, Y2, Y3, y5[y5 >= 0]]))
    out[slot] = {'w': [round(float(v), 6) for v in clf.coef_[0]], 'b': round(float(clf.intercept_[0]), 6), 'n': int(clf.n_features_in_ and (len(Y1) + len(Y2) + len(Y3) + int((y5 >= 0).sum())))}
if 'save' in sys.argv:
    json.dump(out, open(G + r'\occ_model_v4.json', 'w'))
    print('saved occ_model_v4.json')
