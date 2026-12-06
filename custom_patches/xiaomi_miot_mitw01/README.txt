xiaomi_miot（al-one/hass-xiaomi-miot）本地修改：米家多功能網關 lumi.gateway.mitw01 支援（2026-10-09 加入）。
官方 v1.1.5、v1.1.6 都沒有這台網關的規格，更新（marketplace／手動）會把以下兩個檔案蓋掉，網關實體（夜燈、警報開關、音量）會變成「無法使用」（本機讀取回 -4007）。
  core/miio2miot_specs.py     多了 'lumi.gateway.mitw01': 'lumi.gateway.v3' 與 arming／alarming_volume 的對應
  core/miot_specs_extend.json 多了 lumi.gateway.mitw01 的規格
*.custom 是完整的自訂檔，*.patch 是相對於官方 v1.1.5 的差異。更新後要把這兩個檔案放回 custom_components/xiaomi_miot/core/ 並重啟 HA。
2026-11-14 更新到 v1.1.6 後網關壞掉，退回 v1.1.5 並放回自訂檔。
