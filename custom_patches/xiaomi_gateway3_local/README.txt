Xiaomi Gateway 3 本機補丁（custom_components/xiaomi_gateway3/core/devices.py）

用途：加入官方尚未支援的型號 xiaomi.motion.pir1g（廚房、廁所、車庫樓梯人體感應器）與 linp.switch.t2dbw1 的另一個編號，並補幾個溫溼度與電量欄位，共 7 行。
devices_v4.3.0.patch、devices_v4.4.0.patch：相對於官方同版本的差異。

更新這個整合後：
1. 先備份整個目錄，再用新版官方檔比對。
2. 把這 7 行合併進新版 devices.py，不要直接蓋舊檔。官方若已支援就不用再補。
3. 執行設定檢查，重啟 HA。
4. 確認三個人體感應器不是「無法使用」。
