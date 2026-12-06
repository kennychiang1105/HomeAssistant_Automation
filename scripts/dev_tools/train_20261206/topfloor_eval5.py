"""第 5 批（2026-12-05）：頂樓追蹤器在 11/26 10:20～12/05 新影片上的表現（同 eval4 的算法）。
用法：eval5.py [模組] [set=4|5] [ev=all|sens] [nofreeze] [key=value ...]
- 上樓（fire up）：真值＝影片時間內有 arrive_up 事件
- 下樓（dir down／fire down）：真值＝down／down_start／leave_study_down 事件
- 去向（exit dest）：真值＝影片結束後 30 秒內 enter_study／enter_bedroom
- ev=sens：標註只用感應器／跨線判出的事件（排除攝影機自己判的 cam_exit／cam_ai）
- nofreeze：排除 12-04 20:23～12-05 23:24（書房 PIR 右當機，08-5J 的書房相關標註不可靠）
"""
import json, sys, datetime as dt, collections, importlib
sys.path.insert(0, r'C:\ai_lab\topfloor')
args = sys.argv[1:]
mod = next((a for a in args if '=' not in a and a != 'nofreeze'), 'topfloor_track_host5')
T = importlib.import_module(mod)
opt = dict(a.split('=', 1) for a in args if '=' in a)
SET = opt.pop('set', '5')
EV = opt.pop('ev', 'all')
NOFREEZE = 'nofreeze' in args
B = r'C:\ai_lab\topfloor'
files = {'4': ('obs_pose4.json', r'clips4\clipmap.json', 'events4.json'),
         '5': ('obs_pose5.json', r'clips5\clipmap.json', 'events5s.json' if EV == 'sens' else 'events5.json')}
if SET == '4' and EV == 'sens':
    a4 = json.load(open(B + r'\events4_all.json', encoding='utf-8'))['topfloor_path']
    ev = [[t, x['path']] for t, x in a4 if not str(x.get('evidence', '')).startswith(('cam_exit', 'cam_ai'))]
else:
    ev = json.load(open(B + '\\' + files[SET][2], encoding='utf-8-sig'))
obs = json.load(open(B + '\\' + files[SET][0]))
cm = {m['clip']: m for m in json.load(open(B + '\\' + files[SET][1], encoding='utf-8-sig'))}
F0, F1 = dt.datetime(2026, 12, 4, 20, 23).timestamp(), dt.datetime(2026, 12, 5, 23, 24).timestamp()
cfg = dict(T.DEFAULT_CFG)
for k, v in opt.items():
    cfg[k] = json.loads(v) if v.startswith('[') else float(v)


def run(rows, s):
    tr = T.Tracker(cfg)
    fire, dirs, exits = {}, collections.Counter(), []
    for t, ps in rows:
        o = tr.add(s + t, [{'conf': p['conf'], 'box': p['box']} for p in ps])
        if o.get('fire') and o['fire'] not in fire:
            fire[o['fire']] = s + t
        dirs[o.get('dir')] += 1
        if o.get('exit') and o['exit'].get('dest'):
            exits.append(o['exit']['dest'])
    f = tr.finalize()
    if f.get('exit') and f['exit'].get('dest'):
        exits.append(f['exit']['dest'])
    return fire, f.get('dir'), dirs, exits


c = collections.Counter()
lead, fp, fn, dfp, dfn = [], [], [], [], []
dest = collections.Counter()
dest_bad = []
last = -99
for clip in sorted(obs, key=lambda k: cm[k]['start'] if k in cm else ''):
    if clip not in cm:
        continue
    rows = obs[clip]
    m = cm[clip]
    s = dt.datetime.strptime(m['start'], '%Y-%m-%d %H:%M:%S').timestamp()
    if s - last < 4:          # 同一段動靜的重複錄影（NAS 1～3 秒內兩個檔）
        continue
    last = s
    if NOFREEZE and F0 <= s <= F1:
        continue
    e = s + (m.get('dur') or (rows[-1][0] if rows else 0))
    win = [(t, p) for t, p in ev if s - 1 <= t <= e + 2]
    ups = [t for t, p in win if p == 'arrive_up']
    downs = [t for t, p in win if p in ('down', 'down_start', 'leave_study_down')]
    after = [p for t, p in ev if s - 1 <= t <= e + 30]
    lab = 'study' if 'enter_study' in after else 'bedroom' if 'enter_bedroom' in after else None
    fire, fdir, dirs, exits = run(rows, s)
    c['clips'] += 1
    if ups and 'up' in fire:
        c['upTP'] += 1
        lead.append(round(ups[0] - fire['up'], 1))
    elif ups:
        c['upFN'] += 1; fn.append(clip)
    elif 'up' in fire:
        c['upFP'] += 1; fp.append(clip)
    else:
        c['upTN'] += 1
    dpred = 'down' in fire or fdir == 'down'
    if downs and dpred:
        c['dnTP'] += 1
    elif downs:
        c['dnFN'] += 1; dfn.append(clip)
    elif dpred:
        c['dnFP'] += 1; dfp.append(clip)
    else:
        c['dnTN'] += 1
    if lab:
        got = exits[-1] if exits else ''
        if got in ('study', 'bedroom'):
            dest['ok' if got == lab else 'bad'] += 1
            if got != lab:
                dest_bad.append((clip, lab, got))
        else:
            dest['none'] += 1
print('set', SET, 'ev', EV, 'nofreeze' if NOFREEZE else '', 'clips(dedupe)', c['clips'], 'cfg', opt)
print('上樓', {k: v for k, v in c.items() if k.startswith('up')}, 'recall %.2f precision %.2f' % (c['upTP'] / max(1, c['upTP'] + c['upFN']), c['upTP'] / max(1, c['upTP'] + c['upFP'])))
lead.sort()
print('  提前秒數中位數', lead[len(lead) // 2] if lead else None)
print('  誤判', fp[:12])
print('  漏判', fn[:12])
print('下樓', {k: v for k, v in c.items() if k.startswith('dn')}, 'recall %.2f precision %.2f' % (c['dnTP'] / max(1, c['dnTP'] + c['dnFN']), c['dnTP'] / max(1, c['dnTP'] + c['dnFP'])))
print('去向', dict(dest), 'acc %.3f' % (dest['ok'] / max(1, dest['ok'] + dest['bad'])))
print('  判錯', dest_bad[:12])
