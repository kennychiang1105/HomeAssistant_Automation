"""第 5 批：列出前位「很有把握卻判錯」的畫面（v3 與新模型各自），用來確認是模型錯還是標籤錯。"""
import sys, runpy
sys.argv = ['occ5.py']
src = open(r'C:\ai_lab\garage\occ5.py', encoding='utf-8').read()
# 只跑前位，並在留一迴圈中記下判錯的畫面
src = src.replace("for slot in ('front', 'back'):", "ERR = []\nfor slot in ('front',):")
src = src.replace("            tot[k][2] += (((pp[m] >= 0.8) & (yy[m] == 0)) | ((pp[m] <= 0.2) & (yy[m] == 1))).sum()",
                  "            tot[k][2] += (((pp[m] >= 0.8) & (yy[m] == 0)) | ((pp[m] <= 0.2) & (yy[m] == 1))).sum()\n"
                  "            nm = np.array(names5)[te]\n"
                  "            bad = m & (((pp >= 0.8) & (yy == 0)) | ((pp <= 0.2) & (yy == 1)))\n"
                  "            for j in np.where(bad)[0]: ERR.append((k, nm[j], int(yy[j]), round(float(po[te][j]), 3), round(float(pn[j]), 3)))")
src = src.split("    clf = LogisticRegression(C=10, max_iter=5000, class_weight='balanced').fit(np.vstack([X1, X2, X3, X5[y5 >= 0]])")[0]
src += "\nfor e in ERR: print('ERR', e)\n"
exec(compile(src, 'occ5_err', 'exec'))
