"""第 5 批：由 events5_all.json 產生標註檔。
events5.json   ：全部 topfloor_path（同第 4 批 events4.json 的做法）
events5s.json  ：只留感應器／跨線判出的（排除攝影機自己判的 cam_exit／cam_ai），評估去向時避免「拿模型自己的答案當標準」
另外把 12-04 20:23～12-05 23:23（書房 PIR 右當機）期間標成 FREEZE，評估時可排除。"""
import json, collections, datetime as dt
a = json.load(open(r'C:\ai_lab\topfloor\events5_all.json', encoding='utf-8'))
P = a['topfloor_path']
allp = [[t, x.get('path')] for t, x in P]
sens = [[t, x.get('path')] for t, x in P if not str(x.get('evidence', '')).startswith(('cam_exit', 'cam_ai'))]
json.dump(allp, open(r'C:\ai_lab\topfloor\events5.json', 'w'))
json.dump(sens, open(r'C:\ai_lab\topfloor\events5s.json', 'w'))
print('all', len(allp), collections.Counter(p for t, p in allp))
print('sensor-only', len(sens), collections.Counter(p for t, p in sens))
print('evidence', collections.Counter(str(x.get('evidence', '')).split('｜')[0][:12] for t, x in P).most_common())
F0, F1 = dt.datetime(2026, 12, 4, 20, 23).timestamp(), dt.datetime(2026, 12, 5, 23, 24).timestamp()
print('freeze window events', sum(1 for t, p in allp if F0 <= t <= F1))
