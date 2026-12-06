"""第 5 批（2026-12-05）：去向（書房／臥室）學習式分類重新訓練與驗證（同 dest4，測試集＝第 5 批）。
用法：dest5.py [save] [dest_lr_hi=.. dest_lr_lo=..]；save＝用第 1～5 批全部資料訓練存成 dest_lr_v5.json。
第 5 批排除 12-04 20:23～12-05 23:24（書房 PIR 右當機，書房標註不可靠）。"""
import json, sys, datetime as dt, numpy as np, copy
from sklearn.linear_model import LogisticRegression
from sklearn.preprocessing import StandardScaler
sys.path.insert(0, r'C:\ai_lab\topfloor')
import topfloor_track_host5 as T
B = r'C:\ai_lab\topfloor'
sets = [(B + r'\obs_pose.json', B + r'\clips\clipmap.json', B + r'\events.json', 1),
        (B + r'\obs_pose2.json', B + r'\clips2\clipmap.json', B + r'\events2.json', 2),
        (B + r'\obs_pose3.json', B + r'\clips3\clipmap.json', B + r'\events3.json', 3),
        (B + r'\obs_pose4.json', B + r'\clips4\clipmap.json', B + r'\events4.json', 4),
        (B + r'\obs_pose5.json', B + r'\clips5\clipmap.json', B + r'\events5.json', 5)]
F0, F1 = dt.datetime(2026, 12, 4, 20, 23).timestamp(), dt.datetime(2026, 12, 5, 23, 24).timestamp()
XY = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 14, 15, 16]
ORDER = 'x_last,y_last,h_last,dx_total,x_first,dx_last3,dx_last6,dh_total,h_max,y_max,n,duration,x_range,x_mean'
TEST = 5


def mainp(ps):
    best, bs = None, 0
    for p in ps:
        b = p['box']
        a = max(0, (b[2] - b[0]) * (b[3] - b[1])) * p['conf']
        if p['conf'] >= 0.4 and a > bs:
            best, bs = p, a
    return best


def feat(rows):
    det = [(t, mainp(ps)) for t, ps in rows]
    det = [(t, p) for t, p in det if p]
    if len(det) < 4:
        return None
    xs = np.array([(p['box'][0] + p['box'][2]) / 2 for t, p in det])
    ys = np.array([p['box'][3] for t, p in det])
    hs = np.array([p['box'][3] - p['box'][1] for t, p in det])
    ts = np.array([t for t, p in det])
    n = len(xs)
    f = [xs[-1], ys[-1], hs[-1], xs[-1] - xs[0], xs[0], xs[-1] - xs[max(0, n - 3)], xs[-1] - xs[max(0, n - 6)], hs[-1] - hs[0], hs.max(), ys.max(), n,
         0, 0, 0, (ts[-1] - ts[0]), xs.max() - xs.min(), xs.mean()]
    return [f[i] for i in XY]


S = []
for obsf, mapf, evf, k in sets:
    obs = json.load(open(obsf))
    cm = {m['clip']: m for m in json.load(open(mapf, encoding='utf-8-sig'))}
    ev = json.load(open(evf))
    for c, rows in obs.items():
        if c not in cm:
            continue
        s = dt.datetime.strptime(cm[c]['start'], '%Y-%m-%d %H:%M:%S').timestamp()
        if k == 5 and F0 <= s <= F1:
            continue
        e = s + (cm[c].get('dur') or (rows[-1][0] if rows else 0))
        allp = [p for t, p in ev if s - 1 <= t <= e + 30]
        lab = 'study' if 'enter_study' in allp else 'bedroom' if 'enter_bedroom' in allp else None
        if lab is None:
            continue
        f = feat(rows)
        if f is None:
            continue
        S.append({'x': f, 'y': 1 if lab == 'study' else 0, 'day': cm[c]['start'][:10], 'set': k, 'rows': rows})
X = np.nan_to_num(np.array([z['x'] for z in S], float))
Y = np.array([z['y'] for z in S])
G = np.array([z['day'] for z in S])
K = np.array([z['set'] for z in S])
print('samples', len(Y), 'study', int(Y.sum()), 'bedroom', int((Y == 0).sum()), '| set5', int((K == TEST).sum()), 'study', int(Y[K == TEST].sum()))


def fit(Xa, Ya):
    sc = StandardScaler().fit(Xa)
    m = LogisticRegression(C=1.0, max_iter=5000, class_weight='balanced').fit(sc.transform(Xa), Ya)
    return {'mean': [round(float(v), 6) for v in sc.mean_], 'scale': [round(float(v), 6) for v in sc.scale_],
            'w': [round(float(v), 6) for v in m.coef_[0]], 'b': round(float(m.intercept_[0]), 6), 'n': int(len(Ya)), 'order': ORDER}


def prob(lr, x):
    z = lr['b'] + sum(w * (v - mu) / sc for w, v, mu, sc in zip(lr['w'], x, lr['mean'], lr['scale']))
    return 1 / (1 + np.exp(-z))


def rep(pred, y, tag):
    pred, y = np.array(pred), np.array(y)
    st = ((pred == 1) & (y == 1)).sum() / max(1, (y == 1).sum())
    bd = ((pred == 0) & (y == 0)).sum() / max(1, (y == 0).sum())
    print('  %-40s n=%3d acc %.3f  書房判對 %.2f  臥室判對 %.2f' % (tag, len(y), (pred == y).mean(), st, bd))


OLD = copy.deepcopy(T.DEST_LR)
THR = {k_: float(v_) for k_, v_ in (a.split('=') for a in sys.argv[1:] if '=' in a)}
m5 = K == TEST
print('== A) 片段層級（第 5 批）')
rep([1 if prob(OLD, x) >= 0.5 else 0 for x in X[m5]], Y[m5], '部署中 v4 直接測新資料')
pred = []
for i in np.where(m5)[0]:
    lr = fit(X[G != G[i]], Y[G != G[i]])
    pred.append(1 if prob(lr, X[i]) >= 0.5 else 0)
rep(pred, Y[m5], '新模型（1～5 批，留一日）')


def run_tracker(rows, lr, thr):
    T.DEST_LR = lr
    tr = T.Tracker(dict(T.DEFAULT_CFG, **thr))
    ex = []
    for t, ps in rows:
        o = tr.add(t, [{'conf': p['conf'], 'box': p['box']} for p in ps])
        if o.get('exit'):
            ex.append(o['exit'])
    f = tr.finalize()
    if f.get('exit'):
        ex.append(f['exit'])
    d = [e['dest'] for e in ex if e.get('dest') in ('study', 'bedroom')]
    return d[-1] if d else ''


print('== B) 追蹤器層級（第 5 批重播，最後去向）')
res = {'old': [], 'new': []}
for g in sorted(set(G[m5])):
    te = G == g
    lr_new = fit(X[~te], Y[~te])
    for i in np.where(te & m5)[0]:
        truth = 'study' if Y[i] == 1 else 'bedroom'
        res['old'].append((truth, run_tracker(S[i]['rows'], OLD, {})))
        res['new'].append((truth, run_tracker(S[i]['rows'], lr_new, THR)))
T.DEST_LR = OLD
for k in ('old', 'new'):
    r = res[k]
    n = len(r); ok = sum(1 for a, b in r if a == b); und = sum(1 for a, b in r if b == '')
    st = [b for a, b in r if a == 'study']; bd = [b for a, b in r if a == 'bedroom']
    print('  %-4s n=%d 判對 %d（%.1f%%）判錯 %d 看不出 %d | 書房 %d：對 %d | 臥室 %d：對 %d' % (
        k, n, ok, 100 * ok / max(1, n), n - ok - und, und, len(st), st.count('study'), len(bd), bd.count('bedroom')))
if 'save' in sys.argv:
    final = fit(X, Y)
    json.dump(final, open(B + r'\dest_lr_v5.json', 'w'))
    print('saved dest_lr_v5.json n', final['n'])
