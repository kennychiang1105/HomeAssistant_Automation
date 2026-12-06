"""第 5 批：上樓門檻網格搜尋（第 5 批新影片＋第 4 批交叉檢查，去重）。分數＝TP − 2×FP。"""
import json, sys, datetime as dt, collections, itertools
sys.path.insert(0, r'C:\ai_lab\topfloor')
import topfloor_track_host5 as T
B = r'C:\ai_lab\topfloor'


def load(obsf, mapf, evf):
    obs = json.load(open(B + '\\' + obsf))
    cm = {m['clip']: m for m in json.load(open(B + '\\' + mapf, encoding='utf-8-sig'))}
    ev = json.load(open(B + '\\' + evf))
    clips, last = [], -99
    for clip in sorted(obs, key=lambda c: cm[c]['start'] if c in cm else ''):
        if clip not in cm:
            continue
        s = dt.datetime.strptime(cm[clip]['start'], '%Y-%m-%d %H:%M:%S').timestamp()
        if s - last < 4:
            continue
        last = s
        rows = obs[clip]
        e = s + (cm[clip].get('dur') or (rows[-1][0] if rows else 0))
        ups = [t for t, p in ev if p == 'arrive_up' and s - 1 <= t <= e + 2]
        clips.append((clip, s, rows, bool(ups)))
    return clips


S5 = load('obs_pose5.json', r'clips5\clipmap.json', 'events5.json')
S4 = load('obs_pose4.json', r'clips4\clipmap.json', 'events4.json')


def evalc(cfg, subset):
    c = collections.Counter()
    for clip, s, rows, truth in subset:
        tr = T.Tracker(cfg)
        fire = False
        for t, ps in rows:
            o = tr.add(s + t, [{'conf': p['conf'], 'box': p['box']} for p in ps])
            if o.get('fire') == 'up':
                fire = True
                break
        c['TP' if truth and fire else 'FN' if truth else 'FP' if fire else 'TN'] += 1
    return c['TP'], c['FP'], c['FN']


base = dict(T.DEFAULT_CFG)
b5, b4 = evalc(base, S5), evalc(base, S4)
print('base set5', b5, 'set4', b4, 'score', b5[0] - 2 * b5[1], b4[0] - 2 * b4[1])
grid = {'up_x': [0.65, 0.68, 0.72], 'up_dx': [0.05, 0.08, 0.12], 'up_start_max': [0.56, 0.60, 0.63, 0.66], 'up_min_det': [2, 3]}
res = []
for vals in itertools.product(*grid.values()):
    cfg = dict(base, **dict(zip(grid, vals)))
    a, b = evalc(cfg, S5), evalc(cfg, S4)
    res.append((vals, a, b, a[0] - 2 * a[1], b[0] - 2 * b[1]))
res.sort(key=lambda r: -(r[3] + r[4]))
print('keys', list(grid))
for r in res[:10]:
    print(r)
