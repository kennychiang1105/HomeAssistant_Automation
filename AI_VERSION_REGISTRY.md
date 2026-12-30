# AI 版本與 ID 總表（Automation + Script）

> 用途：集中管理 `configuration/Automations/*AI.yaml` 與 `configuration/Scripts/*AI.yaml` 的標準欄位，作為後續優化/比對基準。

## 統一規範（已套用）
- Automation 與 Script 皆需維持可追溯版本欄位（`variables.automation_version`）。
- 每份 AI 自動化檔案皆具備：
  - `alias`
  - `id`
  - `description`
  - `mode`
  - `variables.automation_version`
- 版本字串統一使用：
  - 穩定版：`Vx.y.z`
  - 測試版：`Vx.y.z (Beta n)`
  - 候選版：`Vx.y.z (RCn)`

## 依賴版本
- Helper 套件版本（`packages/helper.yaml`）：`V4.1.0`（V4.1.5 新增 `packages/v41_emergency_pause.yaml`、`v41_day_label.yaml`、`v41_living_fan.yaml`、`v41_garage_away.yaml`、`v41_disaster_notify.yaml`、`v41_summer_auto.yaml`）
- configuration 主設定檔版本（`configuration.yaml`）：`V4.0.3`
- 實體分類總表（`ENTITY_REGISTRY.md`）：`V1.0`

<!-- STATS:BEGIN -->
## 數量統計（`scripts/registry_stats.py` 產生，更新於 2026-11-14）

| 項目 | 檔案數 | 數量 |
|---|---|---|
| AI 自動化（`Automations/*.yaml`，一項一個 id） | 70 | **114** |
| AI 腳本（`Scripts/*.yaml`，一支一個 key） | 15 | **33** |

<!-- STATS:END -->

## 現況總表（Automations）

| File | Alias | id | automation_version |
|---|---|---|---|
| `configuration/Automations/00-01系統回應穩定自動化AI.yaml` | `00-01系統回應穩定自動化AI (V4.0.0) / 00-01系統回應穩定自動化AI_小燕網關看門狗 (V4.0.0) / 00-01系統回應穩定自動化AI_UnifiProtect看門狗 (V4.2.2)` | `ai_00_01_system_stability_auto_restart` / `ai_00_01_xiaoyan_gateway_watchdog` / `ai_00_01_unifi_protect_watchdog` | `V4.0.0` / `V4.0.0` / `V4.2.2` |
| `configuration/Automations/00-2A更新紀錄推播AI.yaml` | `00-2A更新紀錄推播AI (V4.1.0)` | `ai_00_2a_release_note_push` | `V4.1.0` |
| `configuration/Automations/00-2BLINE推播AI.yaml` | `00-2BLINE推播AI (V4.0.0)` | `ai_line_bot_quota_guard` | `V4.0.0` |
| `configuration/Automations/00-2D通知開關初始化AI.yaml` | `00-2D通知開關初始化AI (V4.0.0) / 00-2D氣氛燈開關初始化AI (V4.0.0) / 00-2D情境廣播開關初始化AI (V4.0.0) / 00-2D廣播音量初始化AI (V4.0.0) / 00-2D廣播音量統一AI (V4.0.0) / 00-2D廣播音量測試值AI (V4.0.0)` | `ai_00_2d_notify_ha_switch_init` / `ai_00_2d_mood_alert_switch_init` / `ai_00_2d_scene_announce_init` / `ai_00_2d_announce_volume_init` / `ai_00_2d_announce_volume_unify` / `ai_00_2d_announce_volume_test` | `V4.0.0` / `V4.0.0` / `V4.0.0` / `V4.0.0` / `V4.0.0` / `V4.0.0` |
| `configuration/Automations/00-2E通知測試AI.yaml` | `00-2E通知測試AI (V4.0.0)` | `ai_00_2e_notify_test` | `V4.0.0` |
| `configuration/Automations/00-2H燈況記憶AI.yaml` | `00-2H燈況記憶AI (V4.3.0)` | `ai_00_2h_light_memory` | `V4.3.0` |
| `configuration/Automations/00-2I快照清理AI.yaml` | `00-2I快照清理AI (V4.0.0)` | `ai_00_2i_snapshot_cleanup` | `V4.0.0` |
| `configuration/Automations/00-2J氣氛燈情境同步AI.yaml` | `00-2J氣氛燈情境同步AI (V4.2.2)` | `ai_00_2j_ambient_scene_sync` | `V4.2.2` |
| `configuration/Automations/00-2K頂樓參數初始化AI.yaml` | `00-2K頂樓參數初始化AI (V4.0.0)` | `ai_00_2k_topfloor_param_init` | `V4.0.0` |
| `configuration/Automations/00-2L廣播快取暖機AI.yaml` | `00-2L廣播快取暖機AI (V4.0.0)` | `ai_00_2l_announce_cache_warm` | `V4.0.0` |
| `configuration/Automations/00-2M實體引用檢查AI.yaml` | `00-2M實體引用檢查AI (V4.1.6)` | `ai_00_2m_entity_reference_check` | `V4.1.6` |
| `configuration/Automations/00-2P門鎖電量每日紀錄AI.yaml` | `00-2P門鎖電量每日紀錄AI (V4.0.0)` | `ai_00_2p_doorlock_battery_daily` | `V4.0.0` |
| `configuration/Automations/00-2Q電池預估更新AI.yaml` | `00-2Q電池預估更新AI (V4.1.6)` | `ai_00_2q_battery_forecast` | `V4.1.6` |
| `configuration/Automations/00-2R環境部空品更新AI.yaml` | `00-2R環境部空品更新AI (V4.1.6)` | `ai_00_2r_moenv_refresh` | `V4.1.6` |
| `configuration/Automations/00-2S家人主要裝置切換AI.yaml` | `00-2S家人主要裝置切換AI (V4.2.0)` | `ai_00_2s_person_main_device` | `V4.2.0` |
| `configuration/Automations/00-2T小米雲端燈具載入檢查AI.yaml` | `00-2T小米雲端燈具載入檢查AI (V4.0.0)` | `ai_00_2t_miot_cloud_light_watchdog` | `V4.0.0` |
| `configuration/Automations/00-2U日立冷氣雲端斷線自動重啟AI.yaml` | `00-2U日立冷氣雲端斷線自動重啟AI (V4.0.0)` | `ai_00_2u_hitachi_cloud_restart` | `V4.0.0` |
| `configuration/Automations/00-3失效實體巡檢AI.yaml` | `00-3失效實體巡檢AI (V4.1.0)` | `ai_00_3_stale_entity_audit_v41` | `V4.1.0` |
| `configuration/Automations/03苗栗天氣告知系統AI.yaml` | `03苗栗天氣告知系統AI (V4.2.2)` | `ai_miaoli_weather_disaster_notify` | `V4.2.2` |
| `configuration/Automations/05B緊急模式通知AI.yaml` | `05B緊急模式通知AI (V4.2.4)` | `ai_05b_emergency_mode_notify_v3` | `V4.2.4` |
| `configuration/Automations/05C按鈕自動復位AI.yaml` | `05C按鈕自動復位AI (V3.0)` | `ai_05c_emergency_button_auto_reset_v3` | `V3.0` |
| `configuration/Automations/05D緊急模式虛擬按鈕AI.yaml` | `05D緊急模式虛擬按鈕AI (V3.0)` | `ai_05d_emergency_virtual_button_bridge_v3` | `V3.0` |
| `configuration/Automations/05F緊急模式快照到期AI.yaml` | `05F緊急模式快照到期AI (V4.1.0)` | `ai_05f_emergency_snapshot_expire_v41` | `V4.1.0` |
| `configuration/Automations/05G緊急三擊維修暫停AI.yaml` | `05G緊急三擊維修暫停AI (V4.1.5)` | `ai_05g_emergency_triple_press_pause` | `V4.1.5` |
| `configuration/Automations/06環境異常通知AI.yaml` | `06環境異常通知AI (V4.1.6)` | `ai_06_env_alert_v41` | `V4.1.6` |
| `configuration/Automations/07空氣清淨機整合AI.yaml` | `07空氣清淨機整合AI (V4.2.0)` | `ai_07_air_purifier_v41` | `V4.2.0` |
| `configuration/Automations/08-5A五樓保全系統AI.yaml` | `08-5A 五樓保全系統AI Webhook精準防禦 (V4.2.4)` | `ai_08_5a_5f_security_webhook_guard` | `V4.2.4` |
| `configuration/Automations/08-5C頂樓樓梯感應燈AI.yaml` | `08-5C頂樓樓梯感應燈AI (V4.1.9) / 08-5C頂樓樓梯感應燈自動關閉AI (V4.0.0) / 08-5C頂樓樓梯燈解除深夜亮度AI (V4.1.5)` | `ai_08_5c_topfloor_stairs_motion_light` / `ai_08_5c_topfloor_stairs_motion_light_auto_off` / `ai_08_5c_stairs_leave_night_level` | `V4.1.9` / `V4.0.0` / `V4.1.5` |
| `configuration/Automations/08-5F頂樓自動上下樓情境AI.yaml` | `08-5F頂樓自動上下樓情境AI (V4.1.6) / 08-5F頂樓下樓補判AI (V4.0.1)` | `ai_topfloor_stairs_scene` / `ai_topfloor_down_assist_v4` | `V4.1.6` / `V4.0.1` |
| `configuration/Automations/08-5G書房燈感應AI.yaml` | `08-5G 書房燈感應AI (V4.1.5) / 08-5G 書房燈關閉AI (V4.1.5) / 08-5G 書房燈無人檢查AI (V4.1.5) / 08-5G 書房回房間關燈AI (V4.1.5)` | `ai_08_5g_study_motion_light` / `ai_08_5g_study_light_off_v4` / `ai_08_5g_study_vacancy_check` / `ai_08_5g_study_to_room_off` | `V4.1.5` / `V4.1.5` / `V4.1.5` / `V4.1.5` |
| `configuration/Automations/08-5H頂樓深夜熟睡情境AI.yaml` | `08-5H頂樓深夜熟睡情境AI (V4.3.0) / 08-5H頂樓深夜熟睡鎖管理AI (V4.2.1)` | `ai_08_5h_topfloor_deep_sleep_scene_guard` / `ai_08_5h_topfloor_sleep_lock_manager` | `V4.3.0` / `V4.2.1` |
| `configuration/Automations/08-5J頂樓動線推理AI.yaml` | `08-5J頂樓動線推理AI (V4.3.4-beta 3) / 08-5J頂樓感應週報 (V4.1.5)` | `ai_08_5j_topfloor_path_inference` / `ai_08_5j_topfloor_weekly_report` | `V4.3.4-beta 3` / `V4.1.5` |
| `configuration/Automations/08-5K頂樓燈具使用權AI.yaml` | `08-5K頂樓燈具使用權AI (V4.0.0) / 08-5K頂樓樓梯燈手動保持結束AI (V4.0.0) / 08-5K頂樓感應暫停到期AI (V4.0.0) / 08-5K頂樓開機狀態自癒檢查AI (V4.2.2)` | `ai_08_5k_topfloor_light_ownership` / `ai_08_5k_topfloor_manual_hold_end` / `ai_08_5k_topfloor_pause_end` / `ai_08_5k_topfloor_reconcile_on_start` | `V4.0.0` / `V4.0.0` / `V4.0.0` / `V4.2.2` |
| `configuration/Automations/08-5L頂樓情境廣播AI.yaml` | `08-5L頂樓情境廣播AI (V4.3.3)` | `ai_08_5l_topfloor_scene_announce` | `V4.3.3` |
| `configuration/Automations/08-5M頂樓攝影機模型分析AI.yaml` | `08-5M頂樓攝影機模型分析AI (V4.3.4-beta 1)` | `ai_08_5m_topfloor_cam_ai` | `V4.3.4-beta 1` |
| `packages/v43_topfloor_cam_ai.yaml` | `頂樓攝影機模型判斷AI (V4.3.12)`（script.topfloor_cam_ai_loop、script.topfloor_cam_ai_exit） | `topfloor_cam_ai_loop` | `V4.3.12` |
| `configuration/Automations/08-6離家保全系統AI.yaml` | `08-6離家保全系統AI (V4.0.2)` | `ai_away_security_system` | `V4.0.2` |
| `configuration/Automations/08-7A自動晚安情境AI.yaml` | `08-7A自動晚安情境AI (V4.2.3)` | `ai_08_7a_auto_goodnight_scene` | `V4.2.3` |
| `configuration/Automations/08-7B二樓夜間防下樓AI.yaml` | `08-7B二樓夜間防下樓AI (V4.3.6) / 08-7B二樓夜間防下樓｜記錄晚安情境時間 (V4.3.6)` | `ai_08_7b_anti_down` / `ai_08_7b_anti_down_night_stamp` | `V4.3.6` / `V4.3.6` |
| `configuration/Automations/08-7E噪音警告AI.yaml` | `08-7E噪音警告AI (V4.3.5) / 08-7E噪音警告｜開關卡住自動關回 (V4.3.5)` | `ai_08_7e_noise_warning` / `ai_08_7e_noise_warning_reset` | `V4.3.5` / `V4.3.5` |
| `packages/v43_anti_down.yaml` | `二樓夜間防下樓＋噪音警告 (V4.3.6)`（binary_sensor.anti_down_window、script.noise_warn_flash） | `noise_warn_flash` | `V4.3.6` |
| `configuration/Automations/08-7C入侵偵測訊號收集AI.yaml` | `08-7C入侵偵測訊號收集AI (V4.1.7)` | `ai_08_7c_intrusion_signal_collector` | `V4.1.7` |
| `configuration/Automations/08-7離家入侵偵測AI.yaml` | `08-7離家入侵偵測AI (V4.2.2) / 08-7D入侵偵測感應器統計AI (V4.2.2)` | `ai_08_7_intrusion_watch` / `ai_08_7d_intrusion_stats` | `V4.2.2` / `V4.2.2` |
| `configuration/Automations/08-8A廚房感應燈AI.yaml` | `08-8A 廚房感應燈AI (V3.2) / 08-8A 廚房感應燈重新偵測AI (V3.3.0) / 08-8A 廚房燈無人保險關燈AI (V3.4.0)` | `ai_08_8a_kitchen_motion_light` / `ai_08_8a_kitchen_motion_retrigger` / `ai_08_8a_kitchen_idle_off` | `V3.2` / `V3.3.0` / `V3.4.0` |
| `configuration/Automations/08-8B廁所感應燈AI.yaml` | `08-8B廁所感應燈AI (V3.0.3) / 08-8B廁所感應燈重新偵測AI (V3.1.0) / 08-8B 廁所燈無人保險關燈AI (V3.2.0)` | `ai_08_8b_toilet_motion_light` / `ai_08_8b_toilet_motion_retrigger` / `ai_08_8b_toilet_idle_off` | `V3.0.3` / `V3.1.0` / `V3.2.0` |
| `configuration/Automations/08-9Terncy無線開關單擊切換AI.yaml` | `08-9Terncy無線開關單擊切換AI (V4.1.1)` | `ai_08_9_terncy_wireless_single_toggle` | `V4.1.1` |
| `configuration/Automations/09C電視待機喚醒AI.yaml` | `09C電視待機喚醒AI (V4.2.4) / 09C電視紅外線開關自動復位AI (V4.2.2)` | `ai_09c_tv_keepalive` / `ai_09c_tv_ir_reset` | `V4.2.4` / `V4.2.2` |
| `configuration/Automations/100A自動啟動到家早安情境AI.yaml` | `100A自動啟動到家早安情境AI (V4.3.8)` | `ai_100a_auto_arrive_morning_v41` | `V4.3.8` |
| `configuration/Automations/100B自動離家AI.yaml` | `100B自動離家AI (V4.2.5)` | `ai_auto_leave_system` | `V4.2.5` |
| `configuration/Automations/100C1客廳門鎖電量分級通知AI.yaml` | `100C1客廳門鎖電量分級通知AI (V4.0.1)` | `ai_doorlock_battery_stage_notify` | `V4.0.1` |
| `configuration/Automations/100C2客廳門鎖電量分級通知AI.yaml` | `100C2客廳門鎖電量分級通知AI (V4.0.1)` | `ai_doorlock_battery_cycle_calibration` | `V4.0.1` |
| `configuration/Automations/100C3客廳門鎖電量下降時間紀錄AI.yaml` | `100C3客廳門鎖電量下降時間紀錄AI (V3.0)` | `ai_doorlock_battery_drop_timestamp_recorder` | `V3.0` |
| `configuration/Automations/100C_GoogleHome情境虛擬按鈕橋接AI.yaml` | `100C GoogleHome情境虛擬按鈕橋接AI (V4.2.2)` | `ai_100c_googlehome_scene_virtual_button_bridge` | `V4.2.2` |
| `configuration/Automations/104-1車庫鐵門感應燈AI.yaml` | `104-1車庫鐵門感應燈AI (V4.2.0) / 104-1B車庫燈手動關閉冷卻AI (V4.2.0) / 104-1C全員離家關閉車庫燈AI (V4.2.0)` | `ai_104_1_garage_gate_motion_light` / `ai_104_1b_garage_manual_off_cooldown` / `ai_104_1c_garage_all_away_off` | `V4.2.0` / `V4.2.0` / `V4.2.0` |
| `configuration/Automations/104-2車輛動態辨識系統AI.yaml` | `104-2車輛動態辨識系統AI (V4.4.5)` | `ai_lpr_recognition` | `V4.4.5` |
| `configuration/Automations/104-3鐵門判斷未關提醒及作動AI.yaml` | `104-3鐵門判斷未關提醒及作動AI (V4.3.6)` / `104-3A鐵門開啟時間記錄AI (V4.2.2)` / `104-3B車庫主燈人為開關記錄AI (V4.3.5)` | `ai_104_3_garage_gate_open_guard_and_autoclose` / `ai_104_3a_gate_open_stamp` / `ai_104_3b_garage_light_manual` | `V4.3.3` / `V4.2.2` / `V4.3.2` |
| `configuration/Automations/104-4車庫回家通知系統AI.yaml` | `104-4車庫回家通知系統AI (V4.3.1)` | `ai_104_4_garage_arrival_notice` | `V4.3.1` |
| `configuration/Automations/104-5車輛準備出門偵測AI.yaml` | `104-5車輛準備出門偵測AI (V4.5.2) / 104-5B車輛準備出門旗標復歸AI (V4.3.0-beta 1) / 104-5C車庫車輛樣板學習AI (V4.3.0-beta 1) / 104-5D車輛由後位移到前位提早開門AI (V4.4.4)` | `ai_104_5_garage_depart_watch` / `ai_104_5b_garage_depart_candidate_reset` / `ai_104_5c_garage_learn` / `ai_104_5d_garage_early_open_on_move` | `V4.5.2` / `V4.3.0-beta 1` / `V4.3.0-beta 1` / `V4.4.4` |
| `configuration/Automations/104-7車庫攝影機跨線記錄AI.yaml` | `104-7車庫攝影機跨線記錄AI (V1.0.0)` | `ai_104_7_garage_line_cross_log` | `V1.0.0` |
| `configuration/Automations/105大門門鈴自動化AI.yaml` | `105大門門鈴自動化AI (V4.0.1)` | `ai_105_front_door_doorbell_notify` | `V4.0.1` |
| `configuration/Automations/106C_解除網關警報整合AI.yaml` | `106C_解除網關警報整合AI (V4.2.1)` | `ai_106c_gateway_alarm_disarm_integration` | `V4.2.1` |
| `configuration/Automations/106D網關切換同步Aqara開關AI.yaml` | `106D網關切換同步Aqara開關AI (V4.2.2)` | `ai_106d_gateway_to_aqara_switch` | `V4.2.2` |
| `configuration/Automations/106網關系統AI.yaml` | `106網關系統AI (V4.1.6)` | `ai_gateway_anomaly_guard` | `V4.1.6` |
| `configuration/Automations/107Tesla充電器狀態與通知AI.yaml` | `107Tesla充電器狀態與通知AI (V4.3.3)` / `107B充電槍插上時間記錄AI (V4.3.0)` / `107C充電車輛鎖定AI (V4.3.0)` | `ai_107_tesla_charger_status_notify` / `ai_107b_charger_connected_mark` / `ai_107c_charging_vehicle_latch` | `V4.3.3` / `V4.3.0` / `V4.3.0` |
| `configuration/Automations/21A_客廳電風扇整合控制AI.yaml` | `21A_客廳電風扇整合控制AI (V4.4.3)` | `ai_living_room_fan_integrated_control` | `V4.4.3` |
| `configuration/Automations/21B_客廳電風扇異常告警AI.yaml` | `21B_客廳電風扇異常告警AI (V4.0.2)` | `ai_living_room_fan_anomaly_alert` | `V4.0.2` |
| `configuration/Automations/21B夏季模式自動判斷AI.yaml` | `21B夏季模式自動判斷AI (V4.1.5)` | `ai_21b_summer_mode_auto_v41` | `V4.1.5` |
| `configuration/Automations/22頂樓電風扇自動化AI.yaml` | `22頂樓電風扇自動化AI (V4.1.10)` | `ai_topfloor_fan_automation` | `V4.1.10` |
| `configuration/Automations/800-14樓梯燈單擊定時關燈AI.yaml` | `800-開關系列-14 二三樓樓梯燈（三樓開關下3單擊／客廳主開關下1雙擊）-定時3分鐘關燈、雙擊常開AI (V4.2.2) / 800-開關系列-14B 三樓樓梯燈（三樓開關下1／三樓開關上3單擊）-定時3分鐘關燈、雙擊常開AI (V4.2.2) / 800-開關系列-14C 三四樓樓梯燈（三樓開關上1／四樓開關下3單擊）-定時3分鐘關燈、雙擊常開AI (V4.2.2) / 800-開關系列-14D 四樓樓梯燈（四樓開關下1單擊）-定時3分鐘關燈、雙擊常開AI (V4.2.2)` | `ai_800_13_san_lou_xia_3_timed_off` / `ai_800_14b_san_lou_stairs_timed_off` / `ai_800_14c_san_si_lou_stairs_timed_off` / `ai_800_14d_si_lou_stairs_timed_off` | `V4.2.2` / `V4.2.2` / `V4.2.2` / `V4.2.2` |
| `configuration/Automations/800-15車庫主燈按鈕防小燈AI.yaml` | `800-開關系列-15 車庫主燈按鈕-單擊切換（5 秒防小燈）AI (V4.1.1)` | `ai_800_15_garage_main_button_small_light_guard` | `V4.1.1` |
| `configuration/Automations/TREM預警客戶端看門狗AI.yaml` | `TREM 預警客戶端看門狗AI (V4.3.0)` | `ai_trem_eew_watchdog` | `V4.3.0` |
| `configuration/Automations/地牛add-on預警接收AI.yaml` | `地牛 add-on 預警接收AI (V4.2.3)` | `ai_oxwu_addon_receiver` | `V4.2.3` |
| `configuration/Scripts/入侵警報AI.yaml` | `入侵偵測記錄訊號AI (V4.2.2) / 入侵警報AI (V4.2.3)` | `intrusion_record_signal` / `intrusion_alert` | `V4.2.2` / `V4.2.3` |
| `configuration/Scripts/地震預警系統遠端AI.yaml` | `地震預警系統(遠端)AI (V4.2.0)` | `eq99` | `V4.2.0` |
| `configuration/Scripts/廣播音效試聽AI.yaml` | `廣播音效試聽 (V4.2.3)` | `announce_sound_demo` | `V4.2.3` |
| `configuration/Scripts/情境檢查AI.yaml` | `情境檢查AI (V4.1.6) / 情境執行廣播AI (V4.0.0) / 離家樓梯燈延遲關閉 (V4.0.0)` | `scene_verify` / `scene_announce` / `stairs_delayed_off` | `V4.1.6` / `V4.0.0` / `V4.0.0` |
| `configuration/Scripts/手動廣播AI.yaml` | `手動廣播AI (V4.1.0)` | `announce_manual` | `V4.1.0` |
| `configuration/Scripts/手動通知AI.yaml` | `手動通知AI (V4.1.0)` | `notify_manual` | `V4.1.0` |
| `configuration/Scripts/氣氛燈AI.yaml` | `氣氛燈單區閃爍 (V4.0.0) / 氣氛燈關閉燈具顏色還原 (V4.0.0) / 氣氛燈機台整段變色 (V4.0.0) / 氣氛燈機台熄滅閃爍 (V4.0.0) / 情境氣氛燈AI-機台情境色 (V4.0.0) / 情境與狀況氣氛燈AI (V4.1.5)` | `mood_alert_pulse` / `mood_alert_restore_off` / `mood_alert_ap_hold` / `mood_alert_ap_blink` / `ambient_scene` / `mood_alert` | `V4.0.0` / `V4.0.0` / `V4.0.0` / `V4.0.0` / `V4.0.0` / `V4.1.5` |
| `configuration/Scripts/漸進情境AI.yaml` | `漸進情境AI (V4.0.3)` | `stage_scene` | `V4.0.3` |
| `configuration/Scripts/燈組動畫AI.yaml` | `燈組動畫AI (V4.1.6)` | `light_group_on` | `V4.1.6` |
| `configuration/Scripts/統一通知AI.yaml` | `統一通知AI (V4.0.2) / 統一廣播AI (V4.3.6) / 廣播音量保險 (V4.0.0)` | `notify_dispatch` / `announce` / `announce_volume_guard` | `V4.0.1` / `V4.3.6` / `V4.0.0` |
| `configuration/Scripts/緊急模式快照還原AI.yaml` | `緊急模式快照 (V4.1.0) / 緊急模式還原 (V4.1.0) / 車庫鐵門等無人無車再關 (V4.2.3)` | `emergency_snapshot_save` / `emergency_restore` / `garage_close_when_clear` | `V4.1.0` / `V4.1.0` / `V4.2.3` |
| `configuration/Scripts/車庫即時影像AI.yaml` | `車庫即時影像AI (V4.0.0)` | `garage_live` | `V4.0.0` |
| `configuration/Scripts/車庫快照AI.yaml` | `車庫快照AI (V4.0.1) / 車庫快照（條件式）AI (V4.0.0)` | `garage_snapshot` / `garage_snapshot_if` | `V4.0.1` / `V4.0.0` |
| `configuration/Scripts/車庫錄影AI.yaml` | `車庫錄影AI (V4.0.1) / 車庫短片LINE發送AI (V4.0.0)` | `garage_video` / `garage_video_line` | `V4.0.1` / `V4.0.0` |
| `configuration/Scripts/頂樓感應AI.yaml` | `頂樓動線事件發布 (V4.1.0) / 頂樓樓梯燈感應關燈（單盞） (V4.0.0) / 頂樓坎燈感應關燈 (V4.0.0) / 頂樓樓梯燈套用平常亮度 (V4.0.0) / 頂樓樓梯燈實體按鈕切換 (V4.0.0)` | `topfloor_publish_path` / `topfloor_stairs_off_one` / `topfloor_kandeng_off_if_auto` / `topfloor_stairs_apply_day` / `topfloor_stairs_button_toggle` | `V4.1.0` / `V4.0.0` / `V4.0.0` / `V4.0.0` / `V4.0.0` |

## 維護約定
- 調整邏輯時：
  1. 先更新檔內 `variables.automation_version`。
  2. 再同步本總表。
  3. 若有跨檔引用，優先保持 `id` 不變；若必須改 `id`，要全域搜尋後一併更新。

## Helper 變更紀錄

| 版本 | 日期 | 變更描述 |
|---|---|---|
| V4.5.10 | 2026-12-26 | 新增 `input_text.windows_server_version_manual`／`scrypted_version_manual`／`unifi_version_manual`（主機與網路各自的調整版本）與 `input_text.infra_update_note`（更新說明），供 00-2A 推播（SOP-29）。 |
| V4.2.2 | 2026-10-23 | 新增 `packages/v41_garage_away.yaml`：`input_datetime.garage_gate_opened_at`（SOP-20 重啟接續，車庫鐵門開啟時間記錄）。 |
| V4.2.2 | 2026-10-22 | 新增 `packages/v41_person_main_device.yaml`：`input_select.person_main_device_kenny／iris／jerry／elay`、`input_text.person_main_device_custom_*`、`input_boolean.person_main_device_busy`（內部）、`sensor.person_*_source_device`。 |
| V4.2.2 | 2026-10-22 | 升級 `packages/v41_outdoor_brief.yaml`：`sensor.leave_outdoor_brief` 整合近 36 小時在地災害告警（颱風、海嘯、豪雨、強風、淹水等）及白話安全提醒，清理失效的 `/browser_mod.js` 引用。 |
| V4.2.0 | 2026-10-18 | 移除影子模式 helper：`air_ai_shadow`（空氣清淨機）、`auto_scene_shadow`（到家早安）、`intrusion_watch_shadow`（入侵偵測）；新增 `packages/v41_light_anim.yaml`（燈組動畫 helper 與 7 個動畫燈）、`v41_outdoor_air.yaml`、`v41_outdoor_brief.yaml`、`v41_kitchen_air.yaml`。 |
| V4.1.5 | 2026-10-11 | 廚房「空氣品質危險」旗標條件：PM2.5>35 或 CO2>1500 或 TVOC>600 ppb（原 CO2>1000）。 |
| V4.1.5 | 2026-10-11 | 新增 `packages/v41_day_label.yaml`：`sensor.tw_day_label`（今日日型標籤，供 3D 儀表板日期列使用）。 |
| V4.1.5 | 2026-10-11 | 新增 `packages/v41_emergency_pause.yaml`：`input_boolean.emergency_triple_press_pause`（緊急三擊維修暫停，已加入 HomeKit 與自動化管理面板）、`timer.emergency_triple_press_pause`（2 小時自動恢復）。 |
| V4.1.0 | 2026-10-10 | V4.1 發布：at_home 範本優先讀 `person.*`；新增 packages：`manual_broadcast.yaml`、`stairs_hold.yaml`、`terncy_buttons.yaml`、`v41_supply.yaml`、`v41_scene_period.yaml`、`v41_day_type.yaml`、`v41_person.yaml`、`v41_emergency.yaml`、`v41_air_purifier.yaml`、`v41_env_alert.yaml`、`v41_auto_scene.yaml`、`v41_sleep_holiday.yaml`；`garage_light_cooldown_sec` 預設 120 秒。 |
| V4.0.0 | 2026-10-08 | V4.0 發布：新增通知分級／氣氛燈／廣播／頂樓動線／LINE Bot 輪替／車庫回家／門鎖日耗電率等 helper；新增 packages：`topfloor.yaml`、`persons.yaml`、`doorlock_battery.yaml`、`announce_tts.yaml`（詳見 helper.yaml 檔頭與本檔「本次調整（V4.0）」）。 |
| V4.0-beta 1 | 2026-10-04 | UI 重新設計：3D 平面圖 `picture-elements` + 單燈疊圖（`mix-blend-mode: lighten`，亮度/色相/飽和度同步），新增 iPad 橫向與 iPhone 直向首頁；由 `scripts/generate_floorplan_v4.py` 依 `spatial_scene_graph.json` 與 `render_manifest.yaml` 產生各樓層卡片（`floorplan_v4/`）。底圖暫用舊 3D SVG，待實際渲染圖。另新增 `entity_positions.yaml/json` 與 `ENTITY_POSITIONS.md` 位置實體表（含 5F 使用者校正後座標），供後續自動化使用。 |
| V3.24.0 | 2026-09-23 | 修復車庫/二樓 Wi-Fi 綜合判斷（加 30s delay_off、納入 Kenny iPad），強化 AP MAC 模板過濾與更新 Iris 預設追蹤器。 |
| V3.23.0 | 2026-09-20 | 新增 `input_boolean.line_bot_quota_exhausted_notified`（LINE Bot 額度用盡通知去重狀態開關），確保所有 Bot 配額用盡時僅推播一次告警。 |
| V3.22.0 | 2026-08-16 | 新增 `input_button.ding_lou_si_lou_lou_ti_deng_xiao_zheng`（頂樓四樓樓梯燈校正虛擬按鈕），將實體開關按鍵校正功能改由虛擬實體按鈕接管。 |
| V3.21.1 | 2026-08-09 | 修復 `supply_batt_lowest_23cd3dc` 的 friendly_name 為「耗材電量最低値_廚房無線開關」。 |
| V3.21.0 | 2026-08-09 | 新增 `input_number.garage_light_cooldown_sec`（車庫燈手動關閉冷卻秒數，預設 30 秒，可調 0～600 秒）。 |
| V3.19.0 | 2026-08-02 | 新增小米無線開關 HomeKit 門鈴橋接（`binary_sensor.da_men_men_ling`，`device_class: doorbell`），觸發後 3 秒復位。 |
| V3.18.0 | - | 新增 HomeKit 晚安/早安/離家/到家情境輔助開關與按鈕自動復位。 |

## Configuration 主設定檔變更紀錄

| 版本 | 日期 | 變更描述 |
|---|---|---|
| V4.0.3 | 2026-12-27 | 停用的舊設定註解裡，NAS 舊網址改成目前使用的網域（只有註解，不影響功能）。 |
| V4.0.2 | 2026-12-26 | `google_assistant` 的車庫與頂樓攝影機改為不開放給 Google Home（改由 Scrypted 接入），避免重複。用 `google_assistant.reload` 套用，不需重啟。 |
| V4.0.1 | 2026-12-26 | `google_assistant` 改用新的 Google Home 專案與服務帳戶金鑰檔（金鑰檔已加入 `.gitignore`）；裝置清單與狀態回報設定不變。需重啟 HA，並在 Google Home App 重新連結。 |
| V4.0 | 2026-10-11 | logger 降級事件觸發器「舊 device_id 已拆分」警告；recorder 排除 `ai_version_registry_dynamic`、`ai_version_snapshot_history`（屬性超過 16 KB）。需重啟 HA 生效。 |
| V3.6 | 2026-10-08 | recorder 保留 45 天並排除高頻雜訊實體（`button.*_info`、網路使用率、耗電電流電壓）；新增自動化管理面板與整合儀表板 `lovelace-smart`；packages 新增與 `person` 設定。 |
| V3.5 | 2026-08-16 | 依據 Home Assistant 2026.8 規範移除已棄用之 `http:` 區塊（由 HA 系統網路介面管理）；新增 logger 過濾規則屏蔽 Hisense TV 待機連線日誌與 HACS 自訂整合過渡期棄用警告。 |
| V3.0 | 2026-03-01 | 基礎架構重組，導入 AI managed automations & scripts include，設定 recorder、logger 與 Google Translate TTS。 |


## AI 更新步驟與注意事項（SOP）

### SOP-1：LINE 通知文案原則（易懂優先）
1. LINE 通知內容要**口語且易懂**，優先描述「發生什麼事、系統做了什麼、使用者要知道什麼」。
2. 避免在 LINE 內容暴露技術參數或內部 entity/service 名稱（例如 `automation.xxx`、helper 參數細節）。
3. 技術細節保留在註解、版本紀錄或 persistent notification 即可。

### SOP-2：LINE 分級開關與標題格式（每次更新必做）
1. 一般通知：必須檢查 `input_boolean.notify_line_general_enable`，標題格式建議為 `【系統名稱】一般 General 🪧`。
2. 重要通知：必須檢查 `input_boolean.notify_line_important_enable`，標題格式建議為 `【系統名稱】重要 Important ⚠️`。
3. 緊急通知：必須檢查 `input_boolean.notify_line_emergency_enable`，標題格式建議為 `【系統名稱】緊急 Emergency 🚨` 或 `緊急 Urgent ‼️`（同系統內需一致）。
4. 不可跳過分級判斷直接送 LINE（除非明確有例外需求並在更新註解說明）。
5. 若原有獨立開關已被統一分級取代，需同步移除舊 helper 與引用，避免殭屍開關。
6. 通知內容需維持易懂：標題先顯示等級，再描述事件重點、系統動作與目前狀態。

### SOP-3：Helper 相容性檢查與註記（每次更新必做）
1. 調整自動化前，先確認使用到的 helper/sensor/input_* 是否存在且型別相容。
2. 若有新增或調整 helper，需同步更新 `packages/helper.yaml` 版本與說明。
3. 每一支受影響自動化檔案頂部註解需標示「相容版本：Helpers Vx.y（已確認）」。

### SOP-4：版本三方同步（通知 / Helper / Registry）
1. 任何影響通知或 helper 相依邏輯的更新，需同步檢查並更新：
   - 自動化檔案內 `automation_version` 與 alias 版本。
   - `packages/helper.yaml` 版本與更新紀錄。
   - `AI_VERSION_REGISTRY.md` 的依賴版本與現況總表。
2. 三方版本必須一致可追溯，避免「自動化已升版、Helper/Registry 未同步」。

### SOP-5：更新資訊連結（建議）
1. 與版本、配額或維運相關通知，建議附上更新紀錄網址：`https://github.com/kennychiang1105/HomeAssistant_Automation/releases/`。
2. 若通知字數有限，至少保留可追溯版本資訊（系統名 + 版本）。

### SOP-6：避免重複通知
1. 同一事件流若會觸發多段通知，需加上流程控制（`choose` / `stop` / 去重旗標）避免重複推播。
2. 「狀態說明通知」與「自動化結果通知」若可合併，優先合併為單一通知。
3. 通知需包含當前關鍵情境（例如目前情境狀態），降低使用者二次查詢成本。
4. 清理、同步、預備判斷、取消原因等除錯型 `persistent_notification`，應優先由該系統 Debug Helper 控管；只有實際自動執行的開門、關門、告警、維安動作才預設保留永久通知。
5. Debug Helper 只控制原本不送 LINE 的除錯/清理訊息是否建立永久通知；不可因 Debug 開啟而新增 LINE 發送路徑。


### SOP-7：更新紀錄推播（00-2A）運作原理與更新點（每次改版必做）
1. **運作原理（變更才推播）**：
   - 00-2A 會讀取 `sensor.ai_version_registry_dynamic` 的 `versions` 屬性作為「目前版本快照」。
   - 00-2A 會讀取 `sensor.ai_version_snapshot_history` 的 `versions` 屬性作為「上次版本快照」。
   - 以 JSON 字典（Dictionary）逐鍵比對版本，僅輸出有差異項目（新增/升版/移除）。
   - 若是新建立項目，舊版視為 `V0.0`，通知顯示 `V0.0 -> 新版本`。
2. **後續改版需要更新的地方**：
   - `configuration/Automations/00-2A更新紀錄推播AI.yaml`
     - `variables.automation_version` 與 alias 版本。
   - `packages/helper.yaml`
     - `command_line.ai_version_registry_dynamic`：掃描路徑異動時需同步。
     - `template.ai_version_snapshot_history`：快照事件結構異動時需同步。
   - `configuration/AI_VERSION_REGISTRY.md`
     - Automations/Scripts 現況總表版本號。
     - 「本次調整」條目（描述此次升版重點）。
   - `packages/helper.yaml`
     - 若 00-2A 依賴 helper 有增減，需同步版本與註記。
3. **驗證建議**：
   - 檢查 `sensor.ai_version_registry_dynamic` 的 `versions` 屬性是否可正常產生。
   - 檢查 18:00 後 `sensor.ai_version_snapshot_history` 屬性是否已更新為最新 JSON。

### SOP-8：各獨立 AI 檔案頂部更新紀錄格式（每次更新必做）
1. 每個 `*AI.yaml` 檔案最上方需採用與 `100B自動離家AI.yaml` 一致的區塊格式：
   - 分隔線（`# ─────────────────────────────────────────────────────────────`）
   - 第一行：`# 檔名 (Vx.y.z)`
   - 第二行：`# 相容版本：Helpers Vx.y（已確認）`
   - 第三行：`# 更新紀錄（統一格式）：`
   - 後續以 `# - Vx.y.z：...` 由新到舊條列變更內容。
2. 同檔版本升級時，必須同步更新：
   - 頂部區塊版本。
   - `alias` 版本。
   - `variables.automation_version`。
3. 若同檔含多個 automation 區塊，版本號需一致，避免 registry 與通知版本不一致。

### SOP-9：版本號進位判斷規則（每次改版必做）
1. 穩定版版本號一律使用 `Vx.y.z`（語意化管理）。
2. **功能新增 / 行為擴充 / 流程重構**：升級次版本（`y + 1`，`z` 歸零），例如 `V3.3.1 -> V3.4.0`（可簡寫為 `V3.4`）。
3. **Bug 修復 / 小幅校正 / 文案或同步修正**：升級修補版（`z + 1`），例如 `V3.3 -> V3.3.1`、`V3.0 -> V3.0.1`。
4. 每次改版需在更新紀錄註明本次屬於「功能版」或「修補版」，並同步更新 alias、`variables.automation_version`、Registry 條目。(Helper與configuration套件版本每次確認之)
5. 同一個PR或Codex同一次僅需更新一次版本號

### SOP-10：LINE 發送可靠性防呆（每次涉及通知必做）
1. 修改 `persistent_notification` 或 Debug 通知時，需確認是否新增 LINE 路徑；若該訊息原本不送 LINE，Debug 開啟後也不得送 LINE。
2. **LINE 一律使用 `script.send_line_to_user`**（避免直接呼叫 `notify.line_*` 造成 DNS/整合暫時失效時中斷流程）。
3. 發送前必做三項檢查：
   - 目標 `user_id` 不可為 `unknown/unavailable/none/空字串`。
   - 對應分級開關（一般/重要/緊急）必須為 `on`。
   - 若有子系統額外開關（如 Tesla/耗材額外 LINE 開關）也必須為 `on`。
4. payload 格式統一為 JSON message array（多則訊息），至少包含：
   - 第 1 則：版本標題（例：`【系統名稱AI (Vx.y.z)】` + 等級行）。
   - 第 2 則：事件主訊息（發生什麼事 + 關鍵時間/狀態）。
   - 需要時第 3 則：補充資訊（溫度、電量、附註）。
5. 任何一項檢查不通過時：
   - 不可硬送 LINE。
   - 必須留下 `persistent_notification` 或 logbook 記錄「未發送原因」（例：user_id 無效 / 開關關閉）。
6. 新增或修改通知時，PR 必須附「最小驗證清單」：
   - 一般/重要/緊急各至少 1 條 payload 範例。
   - 開關關閉時不發送的驗證結果。
   - `user_id` 無效時 fallback 記錄結果。

### SOP-11：廣播系統音量恢復規範（每次涉及 TTS 廣播必做）
1. 觸發 TTS 廣播前，**必須先讀取並儲存**各廣播媒體播放器（HomePod 等）的當前音量至 action-level 變數。
   - 使用 `state_attr('media_player.entity_id', 'volume_level') | float(fallback)` 讀取。
   - 若讀取失敗（unknown/unavailable）則使用安全預設値（建議 0.5），避免恢復時静音。
2. 調整音量後呼叫 `tts.speak`，播音完成後必須恢復原始音量。
3. 等待播音完成的標準流程：
   - `tts.speak` 呼叫後延遲 2 秒，讓播放啟動（delay: "00:00:02"）。
   - 使用 `wait_template` 監聽播放器狀態離開 `playing`，timeout 建議設 12 秒。
   - **必須設 `continue_on_timeout: true`**，確保即使播放超時也一定恢復音量。
4. 無論是否 timeout，音量恢復動作必須執行（`wait_template` + `continue_on_timeout` 模式保證此點）。
5. 所有涉及 TTS 廣播的自動化均適用，包括门鈴、保全警報、地震、自定義廣播等。

### SOP-12：開關類自動化更新與維護規範（每次涉及實體開關必做）
1. **衝突檢測先行**：在新增或修改任何實體開關（小燕/小米）自動化手勢前，必須查閱 `SwitchCommand.md`，確認該開關在該手勢（單擊/雙擊/三擊/長按）下未被其他自動化占用。
2. **三擊手勢絕對專用**：全戶三擊（`click_times: 3` / `state: triple`）一律為最高優先權之「緊急模式（05E）」專用，禁止指派區域自訂功能。任何新開關加入時必須主動加入 `05E緊急實體按鈕`（`1744040282451`）。
3. **單擊防呆與消抖標配**：單擊（`click_times: 1`）自動化必須加入 500ms 長按防呆模板與動作序列末端 `- delay: '00:00:00.5'`，模式統一為 `mode: single, max_exceeded: silent`。
4. **雙表同步維護**：每次開關自動化變更完成後，必須同步更新 `SwitchCommand.md`（指令分類對照表）與 `AI_VERSION_REGISTRY.md`。

### SOP-13：Configuration 主設定檔更新與相容性規範（每次修改 configuration.yaml 必做）
1. **頂部更新紀錄格式規範（比照 helper.yaml）**：
   - `configuration.yaml` 檔案最上方必須採用標準分隔線與結構化更新紀錄區塊：
     ```yaml
     # ──────────────────────────────────────────────
     # AI Configuration（Vx.y）
     # ──────────────────────────────────────────────
     # 更新紀錄（統一格式）：
     # - Vx.y（YYYY-MM-DD）：
     #   • 變更摘要項目...
     # ──────────────────────────────────────────────
     ```
   - 每次修改必須由新到舊在頂部逐筆記錄版本、日期與變更細項。
2. **版本號進位原則**：架構重組、官方整合遷移（如 2026.8 移除 http:）升級次版本（`y + 1`，例 `V3.0 -> V3.5`）；細部日誌過濾或參數微調升級修補版（`z + 1`，例 `V3.5 -> V3.5.1`）。
3. **HA 重大升級相容性檢測**：每次 Home Assistant 核心升級時，主動檢視是否有被棄用（Deprecated）的根層級整合（如 HA 2026.8 棄用之 `http:` 區塊），並即時依官方規範遷移至 UI 或相應整合。
4. **Include 結構完整性保護**：嚴格保護所有 include 結構（`packages`、`automation`、`automation ai_managed`、`script`、`script ai_managed`、`recorder`、`logger` 等），禁止任意破壞或漏失引用目錄。
5. **版本雙向同步**：每次修改 `configuration.yaml` 頂部版本後，必須同步更新 `AI_VERSION_REGISTRY.md` 之「依賴版本」與「Configuration 主設定檔變更紀錄」。
6. **語法與重啟驗證**：修改後必須使用 Python YAML 載入器檢驗語法，並於 HA 開發者工具執行「檢查設定」確認無誤後重啟主機生效。

## 現況總表（Scripts）

| File | Alias | id | automation_version |
|---|---|---|---|
| `configuration/Scripts/地震預警系統遠端AI.yaml` | `地震預警系統(遠端)AI (V4.0.0)` | `eq99` | `V4.0.0` |
| `configuration/Scripts/情境檢查AI.yaml` | `情境檢查AI (V4.1.6) / 情境執行廣播AI (V4.1.6) / 離家樓梯燈延遲關閉 (V4.1.6)` | `scene_verify` / `scene_announce` / `stairs_delayed_off` | `V4.1.6` |
| `configuration/Scripts/手動廣播AI.yaml` | `手動廣播AI (V4.1.0)` | `announce_manual` | `V4.1.0` |
| `configuration/Scripts/手動通知AI.yaml` | `手動通知AI (V4.1.0)` | `notify_manual` | `V4.1.0` |
| `configuration/Scripts/氣氛燈AI.yaml` | `氣氛燈單區閃爍 (V4.0.0) / 氣氛燈關閉燈具顏色還原 (V4.0.0) / 氣氛燈機台整段變色 (V4.0.0) / 氣氛燈機台熄滅閃爍 (V4.0.0) / 情境氣氛燈AI-機台情境色 (V4.0.0) / 情境與狀況氣氛燈AI (V4.1.5)` | `mood_alert_pulse` / `mood_alert_restore_off` / `mood_alert_ap_hold` / `mood_alert_ap_blink` / `ambient_scene` / `mood_alert` | `V4.0.0` / `V4.1.5` |
| `configuration/Scripts/漸進情境AI.yaml` | `漸進情境AI (V4.0.3)` | `stage_scene` | `V4.0.3` |
| `configuration/Scripts/統一通知AI.yaml` | `統一通知AI (V4.0.2) / 統一廣播AI (V4.3.6) / 廣播音量保險 (V4.0.0)` | `notify_dispatch` / `announce` / `announce_volume_guard` | `V4.0.1` / `V4.3.6` / `V4.0.0` |
| `configuration/Scripts/緊急模式快照還原AI.yaml` | `緊急模式快照 (V4.1.0) / 緊急模式還原 (V4.1.0)` | `emergency_snapshot_save` / `emergency_restore` | `V4.1.0` |
| `configuration/Scripts/車庫即時影像AI.yaml` | `車庫即時影像AI (V4.0.0)` | `garage_live` | `V4.0.0` |
| `configuration/Scripts/車庫快照AI.yaml` | `車庫快照AI (V4.0.1) / 車庫快照（條件式）AI (V4.0.0)` | `garage_snapshot` / `garage_snapshot_if` | `V4.0.1` / `V4.0.0` |
| `configuration/Scripts/車庫錄影AI.yaml` | `車庫錄影AI (V4.0.1) / 車庫短片LINE發送AI (V4.0.0)` | `garage_video` / `garage_video_line` | `V4.0.1` / `V4.0.0` |
| `configuration/Scripts/頂樓感應AI.yaml` | `頂樓動線事件發布 (V4.1.0) / 頂樓樓梯燈感應關燈（單盞） (V4.0.0) / 頂樓坎燈感應關燈 (V4.0.0) / 頂樓樓梯燈套用平常亮度 (V4.0.0) / 頂樓樓梯燈實體按鈕切換 (V4.0.0)` | `topfloor_publish_path` / `topfloor_stairs_off_one` / `topfloor_kandeng_off_if_auto` / `topfloor_stairs_apply_day` / `topfloor_stairs_button_toggle` | `V4.1.0` / `V4.0.0` |

## 主機與網路調整版本（Windows Server／Scrypted／UniFi）

> 這裡是**調整版本**（我們改了幾次設定），不是軟體本身的版本。規則見 `PROJECT_RULES.md` SOP-29。
> 本檔是公開的：只寫改了什麼與效果，不寫 IP、連接埠、網址、防護設定細節、帳號或軟體的確切版本。

| 系統 | 目前版本 | 日期 | 內容 |
|---|---|---|---|
| Windows Server | `V1.0.4` | 2026-12-27 | UniFi 管理頁在家自動改走內網，可正確辨識使用中的裝置；在外維持安全連線。 |
| Windows Server（前版） | `V1.0.3` | 2026-12-27 | 安裝私人遠端連線程式，外出管理多一條不經過其他主機的路徑；原有遠端設定不變。 |
| Windows Server（前版） | `V1.0.2` | 2026-12-27 | 外網安全連線服務配合路由器憑證調整，修正 UniFi 管理頁無法開啟。 |
| Windows Server（前版） | `V1.0.1` | 2026-12-27 | 新增外網安全連線服務，外出使用智慧家庭多一條備援路徑；原有連線方式不變。 |
| Windows Server（前版） | `V1.0.0` | 2026-12-26 | 開始編號。系統更新、網路卡驅動更新（修正大量傳輸時掉封包）、每日備份後自動歸檔。 |
| Scrypted | `V1.0.0` | 2026-12-26 | 開始編號。主程式、外掛與執行環境更新到最新版；HA 移除載入失敗的 Scrypted 卡片資源。 |
| UniFi | `V1.0.12` | 2026-12-30 | 路由器系統安全性更新，設定與原有功能不變。 |
| UniFi（前版） | `V1.0.11` | 2026-12-27 | 停用沒有使用的舊式遠端連線服務，外出連線改用新的安全連線方式。 |
| UniFi（前版） | `V1.0.10` | 2026-12-27 | 暫停目前沒有使用的對外連線，遊戲主機改為需要時再開啟；其餘入口限定在主要線路。 |
| UniFi（前版） | `V1.0.9` | 2026-12-27 | 停用不再使用的推播服務，並再精簡對外服務入口。 |
| UniFi（前版） | `V1.0.8` | 2026-12-27 | 家中裝置的名稱查詢改由路由器統一處理，手機與平板可正確使用內網服務。 |
| UniFi（前版） | `V1.0.7` | 2026-12-27 | 再次精簡對外服務入口，檔案同步與測速改用新的安全連線網址。 |
| UniFi（前版） | `V1.0.6` | 2026-12-27 | 改用路由器內建憑證，不需再定期更新；移除不再使用的動態網址項目，並進一步精簡對外服務入口。 |
| UniFi（前版） | `V1.0.5` | 2026-12-27 | 訪客 Wi-Fi 登入頁修正，改用專用網址，並收緊訪客登入前可連線的範圍；精簡對外服務入口。 |
| UniFi（前版） | `V1.0.4` | 2026-12-26 | 五樓 AP 5 GHz 無線頻道與頻寬優化（解決遊戲主機無法連上 5 GHz 並降低重傳率），同步調整遊戲主機連線規則對應。 |
| UniFi（前版） | `V1.0.3` | 2026-12-26 | 防火牆與連線規則優化（關閉未使用的遠端存取與失效規則、精簡對外服務協定與閘道模組，強化入站防護）。 |
| UniFi（前版） | `V1.0.2` | 2026-12-26 | 動態網址改用路由器內建的 Cloudflare 更新功能，家裡外網 IP 變動時由路由器自動更新。 |
| UniFi（前版） | `V1.0.0` | 2026-12-26 | 開始編號。五樓攝影機夜視改成自動、安全性設定檢查與調整。 |

## 本次調整（V4.6.0 - 2026-12-27：外網安全連線、LINE 新網址、對外入口精簡、UI4.6.0）

- LINE 圖示、截圖、連結與智慧家庭網頁按鈕改用新的外網網址（2026-12-27）：`統一通知AI` V4.0.2、`入侵警報AI` V4.2.3、`車庫快照AI`／`車庫錄影AI` V4.0.1、`104-3` V4.3.6、`104-4` V4.3.1、`105` V4.0.1、LINE Bot 套件 V4.0.1、地震截圖套件 V4.2.5、`notify_body.jinja` V4.1.7、`00-2G` V4.0.1，流程不變；警報音檔維持走家裡區網，斷網時仍可播放。
- Windows Server 調整版本 `V1.0.1`～`V1.0.4`：新增外網安全連線服務與私人遠端連線，UniFi 管理頁在家自動改走內網。
- UniFi 調整版本 `V1.0.5`～`V1.0.9`：訪客 Wi-Fi 登入頁修正、改用內建憑證、家中名稱查詢改由路由器處理、停用不再使用的推播服務，並大幅精簡對外服務入口。
- Kiosk 瀏覽器與主畫面圖示改為藍色家庭符號。
- HA 自訂元件更新到最新版：Mushroom、mini-graph-card、Passive BLE monitor（皆無本機補丁；Passive BLE monitor 目前沒有設定使用）。
- UniFi 調整版本 `V1.0.10`、`V1.0.11`：暫停沒有使用的對外連線（遊戲主機改為需要時再開啟）、停用舊式遠端連線服務，其餘入口限定在主要線路。（2026-12-27 重新發布時納入）
- 「自動化管理」面板總覽的「網關、伺服器與警報」新增 Xbox 遊戲連線開關。（2026-12-27 重新發布時納入）
- UI 版本統一為 UI4.6.0：3D 左下角版本字樣、`alert-popup.js`、`smart-home.yaml`、Kiosk（`panel_page.html`、3D 與警報視窗），畫面與功能不變。HA 與 NAS kiosk 同步。

### 2026-12-29 補充
- **車庫自動關門被門外路過的車取消後沒有重試（104-2 V4.4.5、garage_close_confirmed V4.6、garage_gate_close_retry V4.4.6）**：12-29 09:18 Luxgen 出門，09:19 廣播準備關門時門外有車路過（攝影機車輛偵測 09:19:29～09:19:37），關門被取消；104-2 只寫「交給 104-3」，實際要等開門滿 10 分鐘才接手，鐵門開到 09:27。①廣播後的淨空確認已判定車已駛出、室內沒人沒車在動，且車輛偵測已熄滅 8 秒以上，就不再因為門外路過的車取消；有人、車還在畫面上、車位剛變動照舊取消。②自動關門被取消或沒完成而鐵門還開著，馬上啟動重試關門（每 1 分鐘重判，人車安靜且淨空確認通過才關）。用當天時間點與 8 種其他情況做模板重放，結果都符合預期；沒有實際開關鐵門測試。
- **3D 畫面自動重試與重試按鈕（floorplan-v4-3d.js V4.2.9，UI4.6.0）**：瀏覽器建立 3D 畫面失敗時依序自動重試：一般設定 → 釋放不在畫面上的舊卡片再試 → 省資源設定（關反鋸齒與陰影、降解析度）。都失敗才顯示簡短說明與「重試」按鈕；失敗的卡片離開再回到畫面也會自己重試。HA 與 Kiosk 已同步。

### 2026-12-30 補充
- **HA 核心與元件更新到最新版**：HA 核心、Xiaomi Gateway 3、Passive BLE monitor、Scrypted 整合。Xiaomi Gateway 3 有本機補丁（廚房、廁所、車庫樓梯三個人體感應器需要），官方更新會蓋掉，已合併回新版；補丁與說明放在 `custom_patches/xiaomi_gateway3_local/`，之後更新要照 README 重新合併。更新後實體數量與更新前相同，感應器都在線，尚未以實際走動測試。
- **UniFi 調整版本 `V1.0.12`**：路由器系統安全性更新，更新前後的設定比對沒有差異。

## 本次調整（V4.5.11 - 2026-12-26：登入失敗自動封鎖、路由器斷線保護、UniFi 動態網址、防火牆與無線優化、UI4.5.11）

- 新增自訂整合 `custom_components/home_ip_ban_exempt`（`V1.0.0`）：HA 登入失敗太多次會封鎖來源 IP，家裡的區域網路與目前的外網 IP 不計次。門檻在 HA 的網路設定，不寫在這裡。被誤擋時，刪除主機 `ip_bans.yaml` 裡的該筆並重啟 HA。
- UniFi 調整版本 `V1.0.1`：修正動態網址更新的目標。
- UniFi 調整版本 `V1.0.2`：動態網址改用路由器內建的 Cloudflare 更新功能，取代一直更新失敗的舊方式。
- UniFi 調整版本 `V1.0.3`：防火牆與對外連線規則優化，停用不需要的遠端存取與失效規則，並強化閘道防護。
- UniFi 調整版本 `V1.0.4`：五樓 AP 5 GHz 無線頻道與頻寬優化（解決遊戲主機無法連上 5 GHz 並降低重傳率），同步調整遊戲主機連線規則對應。
- `packages/v41_person.yaml`：路由器斷線或忙碌時，手機追蹤實體與所在 AP 沿用最後的值（恢復後再保留 30 秒），避免恢復連線被 `08-5F` 當成剛上樓而誤開頂樓情境。
- `configuration.yaml` 升級至 `V4.0.1`：Google Home 改用新的專案，裝置清單與設定不變；金鑰檔加入 `.gitignore`。
- `configuration.yaml` 升級至 `V4.0.2`：攝影機不再由 HA 開放給 Google Home（改由 Scrypted 接入），避免重複。
- `05B緊急模式通知AI` 升級至 `V4.2.4`、`08-6離家保全系統AI` 升級至 `V4.0.2`：警報音檔網址由 NAS 舊網址改為目前使用的網域，流程不變。
- `configuration.yaml` 升級至 `V4.0.3`：舊設定註解同步更新，不影響功能。（2026-12-27 重新發布時納入）
- UI 版本統一為 UI4.5.11：3D 左下角版本字樣、`alert-popup.js`、`smart-home.yaml`、Kiosk（`panel_page.html`、3D 與警報視窗），畫面與功能不變。HA 與 NAS kiosk 同步。

## 本次調整（V4.5.10 重新發布 - 2026-12-26：主機與網路調整版本、漸進情境略過離線裝置、SOP-29）

- `漸進情境AI` 升級至 `V4.0.3`：開關燈與家電時略過「無法使用」的裝置，電視關機後，晚安情境不再對它送關機指令（PR #235）。
- `00-2A更新紀錄推播AI` 升級至 `V4.1.0`：每日更新推播（HA 通知與 LINE）納入 Windows Server、Scrypted、UniFi 的調整版本與「主機與網路」說明；只有主機與網路變動時，不重複附上舊的自動化說明。
- `packages/helper.yaml`：新增上述三個版本欄位與說明欄；版本比對感測器與快照基準寫入器同步納入（感測器部分在下次重啟 HA 後生效，不影響推播）。
- Windows Server、Scrypted、UniFi 調整版本 `V1.0.0`（內容見「主機與網路調整版本」）。

## 本次調整（V4.5.10 - 2026-12-25：手機位置誤判修正、離家到家加入二樓門鎖判斷、鐵門提醒廣播、小燕開關人為判斷、SOP-28）

- `104-3鐵門判斷未關提醒及作動AI` 升級至 `V4.3.4`（2026-12-19）：鐵門開啟滿 10 分鐘的提醒加廣播，只播客廳 HomePod 與車庫攝影機喇叭；不延後 2 分鐘觀察期，晚安／熟睡中依 SOP-23 不播。
- `104-3B車庫主燈人為開關記錄AI` 升級至 `V4.3.5`（2026-12-23）：牆上的小燕車庫主燈開關也算人為操作，觀察期內按下會取消自動關門（原本由 800-15 代為切換、帶 parent_id，被誤認成自動化）；自動化開關燈仍不取消。
- UI 版本統一為 UI4.5.10：3D 左下角版本字樣、`alert-popup.js`、`smart-home.yaml`、Kiosk（`panel_page.html`、3D 與警報視窗），畫面與功能不變。HA 與 NAS kiosk 同步。
- `PROJECT_RULES.md` 新增 SOP-28：判斷「人為操作」還是「自動化操作」，不能只看 parent_id，要一併看 `input_text.terncy_btn_last`。
- 手機位置誤判修正（2026-12-25，依 11-25～12-25 紀錄回放驗證）：
  · `100B自動離家AI` `V4.2.5`：判離家要有出門證據（車庫鐵門或二樓大門 20 分鐘內開過）；沒有證據時等全員手機確定離線 10 分鐘，同時補判漏掉的離家。
  · `100A自動啟動到家早安情境AI` `V4.3.8`：「有人回到家」要有 AP 位置，或鐵門／二樓大門 5 分鐘內開過；離家情境 15 分鐘內從車庫／三樓跳到客廳不算。
  · `08-7A自動晚安情境AI` `V4.2.3`：Kenny 不在家時二樓要連續無人 20 分鐘；手機在家但讀不到 AP 時先不啟動。
  · `packages/helper.yaml`：UniFi 斷線時 `at_home_*` 沿用斷線前狀態，最多 30 分鐘。
- `08-7C入侵偵測訊號收集AI` 升級至 `V4.1.7`（2026-12-25，由 `scripts/intrusion_stats.py` 產生）：HA 重啟後大門狀態是 unknown，第一次開門（unknown → on）也算門鎖訊號；感應器清單固定排序，內容沒變時每週統計不再重寫檔案。

## 本次調整（V4.5.9 - 2026-12-17：3D 畫面 WebGL 釋放修正、保全狀態圖示顏色統一、UI4.5.9）

- 3D 畫面 `floorplan-v4-3d.js` 升級至 V4.2.7：修正「Error creating WebGL context」。卡片移除後沒有釋放 WebGL，HA 重新排版、儀表板重新載入、直橫切換累積到瀏覽器上限（iPad／iPhone Safari 很少）。現在離開畫面 20 秒就 dispose＋forceContextLoss，回到畫面再重建；同一張卡片重新設定先釋放舊的；建立失敗時先釋放已不在畫面上的舊卡片再重試一次，仍失敗才提示重新整理。
- 3D 畫面升級至 V4.2.8：側欄「保全狀態」圖示顏色統一：綠＝正常（警戒中、上鎖、關閉）、藍＝打開／解除（保全解除、五樓警戒解除／豁免、二樓門鎖開鎖、車庫鐵門開啟／開關中）、紅＝異常（警報、倒數、故障、離線；五樓保全警報中／嚴重故障時紅色閃爍）。3D 房門燈光顏色不變。
- UI 版本統一為 UI4.5.9：3D 左下角版本字樣、`alert-popup.js`、`smart-home.yaml`、Kiosk（`panel_page.html`、3D 與警報視窗）。HA 與 NAS kiosk 同步。

## 本次調整（V4.5.8 - 2026-12-12：五樓保全進房判斷與狀態燈光、頂樓樓梯燈偏暗、手機版保全區排版）

- `08-5A五樓保全系統AI` 升級至 `V4.2.4`：修正 12-12 12:43／12:49 Kenny 不在家時有人進房間卻沒警報（樓梯線漏抓、書房線相隔 173 秒，舊的 15 秒跨線時間鏈不成立）。房門跨線、或頂樓攝影機模型判斷消失在房門（`input_text.topfloor_cam_ai_exit_last` → bedroom）都算進房，交給新腳本 `script.wu_lou_bao_quan_room_entry`（mode single）。
- 規則：Kenny 在家就豁免（不管是誰）；Kenny 不在家 → 警報（15 秒內剛好回家則豁免）；手動防禦不豁免。以模型判斷是否真的進房：房門線是雙向、去書房也會跨到（10/29 起 739 次房門線，模型判斷進房 199、往樓梯 218、往書房 181、無結果 141），所以房門跨線後等最多 25 秒看頂樓攝影機模型：判斷進房 → 警報；往樓梯／書房 → 不是進房，只記日誌；沒有結果 → 看書房感應開關左側 PIR（進房 89%、去書房 77%、下樓 20% 會感應），有動靜才警報（通知註明未確認），沒動靜只記日誌。模型自己判斷進房（房門線漏抓，10/29 起 78 次）也會警報。
- `08-5C頂樓樓梯感應燈AI` 升級至 `V4.1.9`：修正頂樓樓梯燈白天一直停在深夜亮度（60%／3000K）。12-12 10:40 實體按鈕先開 4F 樓梯燈並清掉「用過深夜亮度」旗標，感應開頂樓樓梯燈時就沒調回平常亮度，燈況記憶又把深夜值記成平常值。改為每盞燈各自看燈泡記住的亮度／色溫是否為深夜值，且燈況記憶是深夜值時改用面板「起床後」參數。
- 新增狀態實體 `sensor.wu_lou_bao_quan_status`（五樓保全；判斷在 `custom_templates/wu_lou_bao_quan.jinja`）與 `input_select.wu_lou_bao_quan_alarm_level`（警報中等級，手動防禦＝緊急、自動盯防＝一般）。狀態：停用（灰）／手動防禦（紫紅）／無人在家自動盯防（紅）／不盯防（綠）／緊急警報中（紫紅＋洋紅閃）／警報中（紅＋藍閃）／故障（黃）／嚴重故障（黃＋白閃）。
- 3D 畫面 `floorplan-v4-3d.js` 升級至 V4.2.6：5F 房間門口（平面圖折門 x 606.5、y 312～387）加保全燈光（地面燈條＋光幕＋光暈），顏色照狀態實體；側欄「保全系統」下面加「五樓保全」。
- 五樓保全狀態改名：停用→豁免（改綠色）、手動防禦→嚴格警戒、無人在家自動盯防→警戒中（只看 Kenny 在不在家，其他人在家照樣警戒）、不盯防→警戒解除；名稱／顏色／圖示集中在 `custom_templates/wu_lou_bao_quan.jinja`，之後改名改色只要 reload_custom_templates。
- 開關改名：「五樓保全｜Kenny 不在家自動警戒」（原無人在家自動盯防）、「五樓保全｜嚴格警戒時警報廣播」（原手動防禦時警報廣播）；自動化管理面板重新產生。
- 手機版（compact）保全區排版（`floorplan-v4-3d.js` V4.2.6）：狀態格（保全系統／五樓保全／二樓門鎖／車庫鐵門）平均排一列，1F／5F 攝影機按鈕另起一列平分寬度（狀態格變多時攝影機不會被拆成兩列）；電腦版不變。HA 與 NAS kiosk 同步（kiosk `server.py` 開放 `sensor.wu_lou_bao_quan_status` 唯讀、`web/mdi.json` 補 shield-alert／shield-remove）。

## 本次調整（V4.5.7 重新發布 - 2026-12-12：五樓保全新增開關、自動化管理面板）

- `08-5A五樓保全系統AI` 升級至 `V4.2.3`，新增 `packages/v45_topfloor_security.yaml` 三個開關（預設打開）：`input_boolean.wu_lou_bao_quan_enable`（總開關，關閉＝整個 08-5A 不運作，關閉當下中止進行中的警報流程）、`input_boolean.wu_lou_bao_quan_auto_enable`（無人在家自動盯防）、`input_boolean.wu_lou_bao_quan_siren_enable`（手動防禦時警報廣播）。跨線時間由 08-5J／08-5F 記錄，樓梯燈不受影響。
- 自動化管理面板（`scripts/generate_automation_panel.py` 重新產生）：三個開關放在「安全」分頁（平常開著），總開關也放在總覽「頂樓常用」；`input_datetime.ai_00_2u_last_restart` 歸到「系統維護」。

## 本次調整（V4.5.7 - 2026-12-11：資料庫寫入減半、日立冷氣雲端斷線自動重啟、HA 2026.12.2、備份只留 Google Drive）

- 資料庫寫入（`configuration.yaml` recorder exclude）：過去 24 小時 5.4 萬筆狀態＋7.2 萬筆事件，其中 `call_service` 事件約 6.8 萬筆（車庫畫面分析迴圈每 16 秒呼叫 7 個服務）。排除 `call_service`、`ai_version_snapshot_update`（超過 32KB 本來就不存）事件，以及 camera 網域、HomePod 同步旗標、地震預警心跳、地震／災害原始資料、Aqara 網關屬性、`button.*_info_*`、`sensor.*_cpu_utilization`／`*_memory_utilization`。用電、溫度等有長期統計的實體不動。服務呼叫除錯改看 trace。
- 新增 `00-2U日立冷氣雲端斷線自動重啟AI`（V4.0.0）＋ `packages/v45_hitachi_watch.yaml`（`input_datetime.ai_00_2u_last_restart`）：頂樓冷氣無法使用持續 5 分鐘 → 先重新載入日立整合，1.5 分鐘後仍無法使用就重啟 HA；2 小時內最多重啟一次、維護模式不動作，只發 HA 通知。
- `22頂樓電風扇自動化AI` 修補版升級至 `V4.1.10`：風扇由無法使用恢復時前一個狀態沒有 percentage 屬性，模板報 UndefinedError；改用 `attributes.get('percentage', 0)`。
- `104-5車輛準備出門偵測AI` 升級至 `V4.5.2`：車庫畫面分析改成事件觸發為主、定時保底。原本「出去可能性 ≥ 30%」一天約一半時間成立（家人手機連到車庫 AP、車庫燈亮等），沒有動靜也每 5 秒分析（每天約 2,900 次，佔全部 4,600 次的 6 成）。現在攝影機動作／人／車／物體偵測、鐵門狀態變動當下立刻分析；熱（動作中或 30 秒內、車庫有人、鐵門 2 分鐘內變動）每 3 秒（原 5 秒）；溫（60 秒內有動作、出去可能性 ≥ 30%、鐵門沒關好）每 15 秒保底（事件沒觸發但有動靜時仍會分析）；其餘每分鐘一次。
- 系統：HA Core 2026.12.1 → 2026.12.2；Google Drive Backup 本機只留最新 1 份（`max_backups_in_ha` 5 → 1，0 在此外掛是「不限」），本機舊備份已刪（都已在 Google Drive）。

## 本次調整（V4.5.6 - 2026-12-10：頂樓電風扇自動調速不再誤判手動、小米雲端燈具開機載入檢查、3D Tesla 煞車燈位置）

- `22頂樓電風扇自動化AI` 修補版升級至 `V4.1.9`：每 5 分鐘定時重算那次執行沒有 parent context，它送出的風速變動也沒有，原本被當成手動調速而開啟「手動調速防護罩」，之後不再自動調速（12-08 23:10 晚安中調到 80% 後，降溫仍停在 80%）。現在比對變動的 context 是否就是本自動化上一次執行（`this.context.id`），是就不算人為；定時過冷關機也不再被當成手動關機（3 小時關機防護）。
- 新增 `00-2T小米雲端燈具載入檢查AI`（V4.0.0）：HA 重開後 xiaomi_miot（MiCloud）偶爾顯示已載入，但 Yeelink 燈一盞都沒建出來（無錯誤紀錄），全家 Yeelink 燈與燈組（含頂樓樓梯燈、客廳／餐廳燈組）變成無法使用（12-09 更新後、12-10 05:17 00-01 週期重啟後各一次）。HA 啟動 3 分鐘後，或 Yeelink 燈過半無法使用持續 5 分鐘 → 自動重新載入 MiCloud 整合，最多 2 次，仍失敗才發 HA 通知（不發 LINE）；至少 3 盞且過半才動作。
- 3D 平面圖（`floorplan-v4-3d.js` V4.2.5）：車尾燈／頭燈／方向燈光暈改由車模燈具材質的頂點計算位置（Tesla 排除保險桿下方反光片），修正 Tesla 煞車燈光暈跑到車尾外側、高度偏低的問題；第三煞車燈維持在後擋風玻璃下緣（Model 3 位置）。HA 與 Kiosk 同步。

## 本次調整（V4.2.2 - 2026-10-22：家人主要裝置選擇與卡片、LINE 通知新格式（橫線／備註／示意條）、3D-UI 全域警報彈窗、離家災害提醒整合在地白話指引、災防告警縮短標色排版、離家通知重複修正）

- **車庫車輛畫面分析、出門偵測、充電判斷與 3D 顯示（SOP-25，V4.2.5，2026-10-26）**：新增 `scripts/garage_car_watch.py`＋`garage_roi.json`＋`packages/v42_garage_cars.yaml`＋`104-5車輛準備出門偵測AI`（含 104-5B 旗標復歸、104-5C 面板學習按鈕）。前／後位車輛（Luxgen N7、Tesla Model 3、房車／休旅車／機車）、車頭朝向、充電中的車與車位、出去可能性、準備出門判斷；自動開鐵門預設關閉（不需離家情境，嚴謹條件）。3D 平面圖車庫兩個車位綁實體並改畫實車車型與標籤；面板「保全」分頁新增「車庫車輛位置」與「車輛樣板學習」。另有 V4.2.4 頂樓上樓／下樓／夜燈情境廣播（`08-5L`、`script.topfloor_scene_announce`）與樓梯燈燈況記憶修正（00-2H 緊急模式期間不記錄）。
- **網關連續解除又警戒、反覆響的修正：網關同步鎖（V4.2.3，2026-10-25）**：按「解除網關警報」(106C) 時，Aqara 虛擬情境開關被多方同時改——106C 自己、106（開關→網關，`aqara_guan_bi` 變 on 會再跑一次「解除→在家→警戒」）、106D（網關→開關）、Apple 家庭自己的自動化（把 HA 的開關狀態又回送一輪指令）——網關連續「解除→警戒」4 次、每次都響；警戒瞬間變成解除還會讓 100A 判斷「保全不是在家」而啟動到家情境。新增 `input_datetime.gateway_sync_lock_until`（packages/v42_gateway_lock.yaml）：106C 一開始鎖 60 秒，106、106D、00-2J、100A 在鎖期間略過（HA 啟動的觸發照常）；106C 收尾等 15 秒讓 Apple 家庭回送完，再一次整理成「在家開、其餘關、網關在家警戒」，鎖再延 20 秒。
- **還原腳本中斷的修正（V4.2.3，2026-10-25 驗證時發現）**：10/25 22:51 誤觸發後的執行紀錄顯示 `script.emergency_restore` 在第一步 `scene.turn_on` 就報錯中斷（場景裡一個關著的風扇回「Preset mode Level 2 is not valid」），所以鐵門處理、通知、清旗標、終止 05B 全沒跑，快照一直有效，106C 後面的步驟也跟著中斷（這就是「沒有全部還原」的原因）。已改：`scene.turn_on` 加 `continue_on_error`；三台風扇另外記錄原本開關與風速（`input_text.emergency_fan_prev`）並單獨還原（不帶 preset）；106C 呼叫還原也加 `continue_on_error`。同時把那次殘留的過期快照作廢。
- **預警卡字級、5 弱／5 強判斷、鐵門還原、緊急模式卡片（V4.2.3，2026-10-25）**：①地震預警卡的「預估震度／預計抵達」改為 3xl 大字，震度顯示 5弱／5強／6弱／6強 時不再多一個「級」，並多一列「預估震央」；地牛截圖通知卡改用同一張預警卡版型（標題含「地震預警」）。②TREM 客戶端的預估震度會輸出 4／5弱／5強／6弱／6強／7 標籤（與廣播快取的句子一致，避免現場合成語音延遲）。③緊急模式還原：快照多涵蓋餐廳與客廳燈泡、燈組動畫、頂樓主燈 1~4（共 50 個實體）；預估 4 級以上時在氣氛燈閃爍「之前」先存快照（原本閃燈中被存進去，樓梯燈還原後變成開）；車庫鐵門改成 `script.garage_close_when_clear`：連續 20 秒沒有人、沒有車、沒有動作才關，最多等 10 分鐘，等不到只發 HA 通知。④05B 緊急模式 LINE 通知改成現代化卡片（狀態、觸發來源、請確認、還原方式四塊，取代原本 4 個泡泡的長文字；5 分鐘提醒版標題「緊急模式仍在啟動」）。
- **誤觸發後的收尾修正（V4.2.3，2026-10-25）**：①05B 緊急模式通知：每個延遲之後先確認緊急模式沒被解除（按解除網關警報或 `script.emergency_restore` 跑過就停），不再在已解除後補發 LINE、HA 通知與「緊急模式於五分鐘前啟動」廣播；該廣播只播一次（原本相隔 1 分鐘播兩次）。②106C 解除網關警報：第一步先停下 eq99、announce、mood_alert、詳情補發、正在播放的喇叭與網關警報器，再還原；還原後把機台與網關氣氛燈改回目前情境色（緊急期間氣氛燈腳本刻意不動燈色，原本沒人改回來，網關燈停在紅色）；全部完成後才用小音量（0.4）廣播「網關警報已解除」。③`script.announce` 新增選填 `volume`；緊急廣播音量 0.75→0.5（`input_number.announce_volume_emergency`，面板可調）。④eq99 遇到帶 `dry` 旗標的呼叫一律不處理；接收自動化的 dry 判斷改成真正的布林（原本 `1` 被當成假，測試誤啟動了真的預警）。⑤LINE 卡片的大圖與第二張圖可點擊放大。
- **地震預警多來源去重、截圖與震央詳情（SOP-24，V4.2.3，建置中）**：①`script.eq99` 開頭加入多來源去重（`input_datetime.eew_last_event`、`input_text.eew_last_info`、`input_number.eew_dedupe_window_sec`＝150 秒）：同一場地震只處理最快到的來源，後到的記錄慢了幾秒就略過，預估震度高 2 級以上才升級重新警報；呼叫端可帶 `source`（沒帶視為地牛）。②新增 `packages/v42_eew_detail.yaml`：`script.eew_screenshot_ready`（地牛截圖附圖通知）、`script.eew_detail_followup`（每分鐘查氣象署，最多 10 分鐘，補發震央／規模／深度／各縣市震度／報告圖），LINE 受 `eew_line_min_level`（預設 3 級）控管；`scripts/cwa_quake.py`（氣象署 E-A0015-001／E-A0016-001，授權碼在 secrets.yaml 的 `cwa_api_key`）。地牛 add-on（OX Wake Up 1.0.7，竹南鎮）已安裝並接上（`/config/oxwu/`、`automation 地牛 add-on 預警接收AI`）；TREM 已接上：`scripts/trem_eew.py`（公開 SSE 串流、不需金鑰，常駐 HA 容器）＋看門狗自動化，預警走同一個 webhook 與 eq99 去重；氣象署 PWS 先略過。地牛截圖改為裁掉標題列。氣象署報告 E-A0015-001／E-A0016-001 已驗證（欄位名稱、圖片網址、與預警時間比對正確）。
- **Kenny 換手機：iPhone 17 Pro Max → iPhone Duo（2026-10-24）**：`packages/persons.yaml` 的 person.kenny 改追蹤 `device_tracker.iphone_duo_kenny`（路由器）；面板「家人主要裝置」選項改為「iPhone Duo（路由器）」（`scripts/gen_person_main_device.py` 重新產生套件與 00-2S）；08-5F／5G／5J 與 helper 的備援追蹤實體同步改名。新手機尚未登入 HA App，所以沒有 App GPS／推播／Kiosk 感測器，登入後再補。
- **災害通知項目去重、熟睡不播頂樓、地震報告夜間不廣播（SOP-23，V4.2.3 fix2）**：①03 苗栗天氣告知系統改成「單一項目記憶」：NCDR 輪流發風力燈號版、降雨版、合併版（日期文字也會變），舊的「上一則比對＋3 小時／嚴重度冷卻」擋不住（10/23 17:26、22:37、22:45 同一內容三張卡）；現在把訊息拆成燈號／降雨等級＋在地地區的項目，最近 12 小時（`input_number.disaster_item_memory_hr`，面板可調）內通知過的項目不再發 LINE、HA 通知與廣播，有新項目才發；記憶存在 `input_text.disaster_seen_items`（內部），舊的 `disaster_nonurgent_gap_min`／`disaster_last_rank`／`disaster_last_nonurgent_sent` 移除。②`script.announce`：晚安情境（`aqara_wan_an`）或頂樓熟睡中（`sleep_silent_active`）時，非緊急（一般／重要）廣播所有喇叭都不播（整則略過，緊急照常；情境廣播 `kind: scene` 例外，晚安情境完成播報照播；新增 `force` 欄位，手動廣播與車庫鐵門動作前的安全警語帶 true）。③01 地震災害系統 (V4.2.3)：規模 6 以上才是緊急；其餘重要等級、地震報告音、只在 07:00–22:00 廣播，HA 通知不再閃燈（熟睡中重要等級不閃）；報告與地震預警要是同一場（時間差 −5～＋5 分鐘）才算「有預警的報告」，不再是「1 小時內有預警」就連在一起（10/24 04:48 小地震預警讓 04:58 另一場的報告被當成同一場）。
- **頂樓上樓時樓梯燈亮了又關（08-5J V4.3.4-beta 2，2026-10-28）**：10/28 21:16 上樓：頂樓上樓情境（HomeKit）一開就把床頭燈與檯燈打開，08-5J 把「床頭燈／檯燈被開啟」當成人進臥室（`enter_bedroom`），樓梯燈 5 秒後就被關掉，人還沒走到；跨線到達後又發 `arrive_up` 再亮一次，13 秒後再關。修正：上樓情境開啟 20 秒內，床頭燈／檯燈被開啟不當作進臥室（比照書房燈由感應開啟的誤判防護）。經查這次的模型判斷（21:16:38 判上樓）因跨線已先處理而沒有發事件，不是原因。
- **09C 電視待機喚醒AI（V4.2.4，2026-10-29）**：移除「電視已重新連線並關機待機」資訊通知（使用者不需要）；「電視無回應」通知保留。另車庫（`scripts/garage_car_watch.py`）：身分不明的「有車」且影像模型連續 8 次找不到車 → 判成空位（夜間紅外線＋鐵門關著時像素比對恆判有車）。新增開發工具 `scripts/dev_tools/garage_exit_scan.py`（逐幀掃描出門影片的左轉燈／煞車燈）。
- **防下樓家人寬限期＋客廳風扇結合室外溫度（V4.3.9，2026-10-31）**：①新增 `input_datetime.anti_down_family_seen`、`input_number.anti_down_family_grace_min`（預設 10 分鐘）與 08-7B「記錄家人出現」自動化：二樓人員辨識到 Iris／Kenny (iPad) 以外的人，或 Kenny／Elay／Jerry 的位置變成客廳／廚房／餐廳／廁所／車庫，之後 10 分鐘內防下樓時間窗為 off。原因：10/31 04:51～06:14 Jerry 在 4 樓房間、客廳、車庫之間來回，二樓人員辨識有 10～20 秒延遲、人暫時離開感應範圍就變「無」，共 46 次誤關他剛開的燈（開燈來源是 Apple 家庭自動化／廚房感測器與家庭 App 指令）。②21A 客廳電風扇自動風速結合室外溫度（竹南鎮氣象）：室內比室外熱加成、非夏季降檔改看室外溫度。
- **學習資料自動收集與第二輪學習（V4.3.9，2026-10-31）**：①自動收集：頂樓每張分析過的快照（約 15 KB）＋人物框與追蹤判斷存到 `/config/learn_collect/topfloor/<日期>/`；車庫每 60 秒（狀態一變立刻多存）存一張 1344 寬快照＋分析結果到 `/config/learn_collect/garage/<日期>/`；各保留 14 天、每天第一次寫入時自動清除過期資料夾。之後用 08-5J 實體感應器事件與使用者更正當標註重學。②車庫車位有沒有車：用 10/30 08:30～10/31 的 562 張新畫面做真正的樣本外驗證（10/31 留出測試 99.2%，YOLO 與分類器不一致的 57 張看圖確認：分類器對、YOLO 把鐵門外的車算進車位），再把確認過的「車進出中、紅燈眩光、全黑車蓋」難例加進訓練（occ_model v2，2881／2898 筆）。③頂樓去向：新增「進書房 or 臥室」學習式分類（邏輯迴歸，14 個軌跡特徵，`topfloor_track.py` 的 `DEST_LR`，88 段，依日期留一驗證書房判對 59%→83%、臥室 90%），不夠有把握（0.3～0.7）才用原本位移規則。評估工具：`scripts/dev_tools/learn2/`。
- **頂樓 HomePod 廣播連播兩次修正（統一廣播 V4.3.6，2026-11-01）**：21:16 上樓廣播連播兩次：HomePod 在送出後第 4 秒才回報「播放中」，剛好卡在原本 4 秒的重送等待邊界，被誤判沒播而再送一次。改為等 7 秒，且重送前確認 HomePod 狀態在送出後從未變動過才重送（真的連線中斷時仍會重送）。
- **鐵門重試關門間隔改 3 分鐘（V4.3.12，2026-11-01）**：`script.garage_gate_close_retry` 每 10 分鐘重判一次改為每 3 分鐘、最多 40 次（維持約 2 小時）；104-3 與自動開門追蹤的通知文字同步。
- **AI 4.3.3 發布（2026-11-01）**：自 V4.3.0（2026-10-26）起的更新統整。①車庫樓梯人體感應器＋樓梯口人流記錄＋模型控制燈（104-1 V4.3.4、104-6、`v44_garage_stair_ai`）：樓梯感應開燈順序（樓梯燈→0.5 秒→主燈）、模型判上樓提早關燈（含多重保護）、判下樓／看到人開燈、關燈前模型確認沒人；主燈防小燈保護 10 秒。②車庫關門安全（`v42_garage_cars`）：新增 `script.garage_close_confirmed`（淨空確認→車庫喇叭廣播→8 秒後再確認→才關）、模型看到車位以外的車或車在動就不關、換位後不誤判出門；104-2／104-3／重試關門／自動開門追蹤都走它。③車庫車輛辨識與出門偵測（左／右方向燈、雙黃燈連續檢查、occ 學習式判斷、微調車輛偵測、車牌 OCR、未知車輛）。④頂樓動線人體姿態模型（逐秒偵測、提早判斷上下樓、最後去向、防誤關）。⑤二樓夜間防下樓與噪音警告、客廳風扇室外溫濕度、充電通知卡片、耗材加入車庫樓梯感應器、3D 平面圖真車模與質感升級。各項細節見下方各條目。Release：https://github.com/kennychiang1105/HomeAssistant_Automation/releases/tag/V4.3.3\n- **車庫關門淨空確認加強：模型看到車輛在車位以外／在動就不關（V4.3.11，2026-11-01）**：`scripts/garage_car_watch.py` `--safety` 新增 `stray_vehicles`（模型框到的車和任何車位框重疊 < 0.3＝鐵門口／車道上的車）與 `moving_vehicles`（`--prev` 約 2 秒前的快照，車輛框邊緣位移 > 0.015、新出現或消失＝車在動）；`garage_close_safety_check` V1.3 先拍一張、隔 2 秒再拍一張，這兩項、攝影機車輛偵測（45 秒內）、車位狀態 30 秒內變動都是不可關門原因。用 2026-11-01 19:02～19:06 換車影片逐秒驗證（244 張）：車停好時兩者都不誤報（位移 ≤ 0.01），車在門口（19:03:41、19:04:16～21、19:05:24～54）被 stray 抓到，車在車庫內挪位（19:04:22～27，關門當下）被 moving 抓到；停好的畫面中有人走動時 moving 約 11% 誤報（只會讓關門延後重試）。車輛身分（Tesla／Luxgen）在停好的畫面全對，換位途中不穩定，未改相簿。\n- **車庫自動關門先廣播再確認、誤關門與換車誤開門修正（V4.3.11，2026-11-01）**：①新增 `script.garage_close_confirmed`（`packages/v42_garage_cars.yaml`）：自動關門先淨空確認→車庫攝影機喇叭廣播「車庫鐵門即將關閉，請注意安全」→等 8 秒再確認一次（廣播期間攝影機有人／車、車位狀態變動就取消）→才關；鐵門開啟不到 90 秒不關；沒關成交給 `garage_gate_close_retry`。`garage_open_followup`、`garage_gate_close_retry`、`104-2`、`104-3` 都改走它（人工按鈕關門 `tie_men_kai_guan` 不變）。②`garage_close_safety_check` 新增攝影機車輛偵測（20 秒內）與車位狀態 30 秒內變動／準備出門為不可關門原因（19:04 Tesla 停門口、Luxgen 正要出去時鐵門關下來）。③準備出門判斷：該車位或鐵門 3 分鐘內剛變動時不算出門（19:06 換位後 Tesla 被誤判出門，鐵門自己打開）；方向燈／雙黃燈不受影響。
- **車庫主燈防小燈保護加長到 10 秒（V4.3.10，2026-11-01）**：`104-1` V4.3.4 與 `v44_garage_stair_ai` V1.4.1：主燈剛關閉未滿 10 秒就等補滿 10 秒再開（原 5 秒）。2026-11-01 15:24 模型提早關燈後隔 8 秒又開燈，硬體切成小燈。`800-15` 按鈕防小燈仍為 5 秒，待確認再調整。
- **車庫樓梯感應開燈順序修正＋上樓提早關燈加強保護（V4.3.10，2026-11-01）**：①`104-1` V4.3.3：樓梯燈被自動化開啟的事件又觸發 104-1（restart 模式），把「樓梯燈→0.5 秒→主燈」流程中途砍掉，主燈改由攝影機晚 13～33 秒才開；新增自動化條件，樓梯感應器亮起 10 秒內由自動化造成的燈具開啟事件不重啟（人工按鈕照常）。②`v44_garage_stair_ai` V1.4.0：`garage_stair_up_off` 加入保護——2 分鐘內有人按過燈或手動關燈冷卻中不關、攝影機人體與動態恢復無人（最多等 40 秒）才進行、模型連續兩張（間隔 3 秒）都沒人才關、同批軌跡最後結束的不是上樓就不啟動（2026-11-01 15:24 人還在車庫燈卻被關）。
- **車庫開燈納入模型觸發（V4.3.10，2026-10-31）**：`packages/v44_garage_stair_ai.yaml` V1.3.0：模型在車庫畫面看到人而燈沒開，就先開樓梯燈、隔 0.5 秒再開車庫主燈（手動關燈冷卻期間不動作）；`104-6` V1.1.0 讓車庫攝影機動態也啟動模型迴圈。
- **車庫樓梯口模型下樓納入控制（V4.3.10，2026-10-31）**：`scripts/garage_stair_track.py` 新增下樓「提早判斷」（人剛走出樓梯口就發，不等軌跡結束）；`packages/v44_garage_stair_ai.yaml` V1.2.0 新增 `script.garage_stair_down_on`：判到下樓就先開樓梯燈、隔 0.5 秒再開車庫主燈（手動關燈冷卻期間不動作）。
- **車庫樓梯口模型判到上樓提早關燈（V4.3.10，2026-10-31）**：`packages/v44_garage_stair_ai.yaml` V1.1.0 新增 `script.garage_stair_up_off`：人體模型判到「上樓」後，鐵門已關＋樓梯感應器亮起（25 秒內）＋模型確認車庫畫面沒人，就提早關車庫主燈與樓梯燈；開關 `input_boolean.garage_stair_ai_control_enable`。
- **車庫樓梯感應器整合＋樓梯口人流記錄＋關燈前模型確認（V4.3.10，2026-10-31）**：`104-1車庫鐵門感應燈AI` V4.3.0 加入樓梯感應器 `binary_sensor.e406bf25cfea_motion` 開燈（先樓梯燈、隔 2 秒再車庫主燈），關燈前等樓梯感應器無人並呼叫 `script.garage_presence_confirm_empty`（Garage Vision 人體姿態模型每 30 秒確認，最多約 6 分鐘，仍有人不關；模型連不上沿用感應器判斷）。新增 `104-6車庫樓梯口人流記錄AI` V1.0.0＋`packages/v44_garage_stair_ai.yaml`＋`scripts/garage_stair_track.py`：多人軌跡記錄上樓／下樓／人數到 `/config/garage_stair/log.jsonl`（只記錄不控制，開關 `input_boolean.garage_stair_ai_enable`）。
- **耗材電量加入車庫樓梯人體感應器（V4.3.10，2026-10-31）**：`00-2C耗材更換AI通知` V4.1.7 把 `sensor.e406bf25cfea_battery`（代碼 garstair，車庫樓梯小米人體感應器）加入電量監控與定期摘要；`scripts/battery_forecast.py`、`scripts/generate_automation_panel.py` 同步加入預測與面板名稱。電量尚未回報前依既有規則排除，有效讀數出現後自動恢復。
- **風扇室外濕度、防下樓車庫有人豁免、車庫雙黃燈／右轉燈（V4.3.10，2026-10-31）**：①21A：室外 ≥24°C 且相對濕度 >60% 時 t_eff 每多 1% 加 0.04°C（上限 +0.6）。②08-7B：車庫攝影機偵測到人也記錄「家人出現」（寬限期豁免）；離家不豁免——Kenny／Elay／Jerry 任一人「離家確認中」或 5 分鐘內剛變離家就不算。③車庫出門判斷：`garage_turn_signal.py` 預設 `--side both`，左／右方向燈或雙黃燈（左右同步閃，振幅門檻 0.003）任一成立；閃 2 次即成立（原 3 次）；短片 3→2 秒、最小檢查間隔 5→3 秒（`v42_garage_cars.yaml`）。尚待真實出門影片驗證誤判率。
- **車庫方向燈連續檢查（V4.3.10，2026-10-31）**：新增 `script.garage_turn_fast`（有動靜且鐵門關著時連續錄 2 秒短片、不等上一段分析）、`script.garage_turn_analyze`（單段分析，可並行）、`script.garage_turn_act`（偵測到左／右方向燈或雙黃燈後標記準備出門並自動開門，沿用 5 分鐘不重複開、自動開門與方向燈開門開關）；104-5 有動靜時一併啟動連續檢查；原本車庫畫面分析內的方向燈檢查在連續檢查執行時讓出（避免同時錄影）。實測：`camera.record` 單次呼叫含串流啟動約 4～5 秒（2 秒短片實際 2.85 秒）、`lookback` 無效、不能同時錄兩段；單段分析約 2 秒。
- **充電通知現代化卡片＋9B 防下樓期間擋樓梯燈全開（V4.3.10，2026-10-31）**：①`custom_templates/notify_body.jinja` 新增「開始充電／充電完成」專用 LINE flex 卡片與 HA 通知（標題列＋色膠囊、資訊格、充電器溫度依高低著色）。②107Tesla 充電器通知：開始充電、充電完成改由 `script.notify_dispatch` 發 LINE（受「Tesla額外LINE」與一般通知開關控制），移除舊的三則文字訊息與「LINE 未發送」診斷通知。③`automations.yaml` 的 9B「樓梯間燈全開一段時間」加入條件：防下樓期間不執行。
- **頂樓動線防誤關與推論加速＋3D 平面圖五項修正（V4.3.8 / UI4.0-beta12，2026-10-31）**：①頂樓動線防誤關與提速（`scripts/topfloor_track.py`、`packages/v43_topfloor_cam_ai.yaml`、Garage Vision 0.5.3）：去向判斷至少需拍到 4 幀人物（`exit_min_det: 4`）才判進房，防止從臥室走向樓梯只拍到 2 幀被誤判成進書房而關掉樓梯燈；`topfloor_cam_ai_loop` 改為管線化（拍下一張 `camera.wu_lou_she_ying_ji_medium` 與分析上一張平行執行）並取消每輪 0.3 秒延遲，Garage Vision 0.5.3 改用 16:9 矩形輸入 `384x640` 的 `yolo11m-pose.onnx` 並提高 `THREADS=6`，單幀推論降至約 200ms、整體每輪由約 1.15 秒縮短至約 0.45 秒。②3D 平面圖修正（`www/floorplan/v4/floorplan-v4-3d.js`、`floorplan_src/furniture.yaml`）：Luxgen N7 休旅車加高並加厚方正 SUV 車艙（`hk: 1.08`），修復瀏覽器舊版 `luxgen_n7.glb` 快取導致白底板與車頂壓扁問題；新增未知車輛通用 glTF 車模（`sedan.glb` 房車、`suv.glb` 休旅車、`motorcycle.glb` 機車）；充電線依車模實際充電孔位置接線（Tesla Model 3 接左後尾燈內側、Luxgen N7 接右前葉子板）並沿車位側邊地面走線，不再斜穿車底；2F 客廳外窗移除拉上窗簾設定（`furniture.yaml`），改以透明玻璃顯示；5F 窗邊退讓（`clearOf`）排除 `chair`，防止書桌椅與化妝椅被推離桌面。HA 與 NAS kiosk 皆已同步更新。
- **3D 平面圖真車模（V4.3.7，2026-10-30，`floorplan-v4-3d.js`）**：車位改用 glTF 真車模（`www/floorplan/v4/models/tesla_model3.glb`、`luxgen_n7.glb`，檔案不進版控），新增 three.js r160 `lib/GLTFLoader.js`、`lib/BufferGeometryUtils.js`。自動判斷車頭方向、縮放到車位長度、車底貼地，車漆改成實車白色並加環境反光；尾燈／頭燈／方向燈材質接到原本的車燈狀態；載入失敗沿用程式車模。車模出處（CC-BY 4.0）：「Tesla M3 model」by wintrez、Luxgen N7 以外型相近的「Zeekr X 2025」by ItsDiyor 代替（sketchfab.com）。HA 與 NAS kiosk 都已部署。
- **3D 平面圖質感升級＋車模擬真與車燈（V4.3.6，2026-10-30，`floorplan-v4-3d.js`、`packages/v42_garage_cars.yaml`）**：①整體改成建築模型風：ACES 色調、暖白主光＋柔和陰影（PCF soft，實心模型投影／受光、樓層下方只顯示陰影的地面，全棟時只留最底層）、預設牆色暖白、描邊改細淡暖灰、淺色模式背景改淡色漸層＋點格、深色模式改暖石墨。原有細節全部保留。②Luxgen N7、Tesla Model 3 依實車照片重做（深色車窗、黑色下護板／輪圈、Tesla 全景黑玻璃車頂、Luxgen 前後貫穿燈條與 n7 車牌、白色後照鏡、第三煞車燈），車身前後收圓、腰線以上內收。③車燈依實際狀況顯示：新增 `input_boolean.garage_lamp_front／back`（車庫畫面分析「車燈亮」→ 尾燈／煞車燈／頭燈點亮＋光暈），`input_datetime.garage_turn_seen_front／back`（偵測到左方向燈 → 左側前後方向燈約 1.5 Hz 閃 30 秒）。Kiosk `server.py` 同步開放這 4 個實體唯讀。
- **車庫車輛偵測微調 Garage Vision 0.5.0（2026-10-30）**：用 10/26～10/30 車庫畫面（2493 張＋紅外線風格擴增）微調 YOLO11m（car／person），`/data/garage_car.onnx`，/analyze 時與原模型車輛偵測合併（框重疊取信心高的，人物仍用原模型，頂樓路徑不跑）。10/29～10/30 驗證集（挑自分群標註，獨立於框標註）：後位紅外線近距離有車 88%→100%（n=33），其餘情境持平（前位 100%、後位彩色 99%）。模型檔 80 MB 不進版控，放 add-on /data 與 `C:\ai_lab\garage\garage_car.onnx`；訓練流程見 `scripts/dev_tools/garage_ft/`。
- **頂樓動線 人體姿態模型 V4.3.6（2026-10-30）**：Garage Vision 0.4.0 新增 YOLO11-pose（`/data/yolo11m-pose.onnx`，`persons_only=1&pose=1`），`topfloor_track.py` 改用它找人（框＋17 個關鍵點，格式相容）。用 10/27～10/29 共 120 段頂樓錄影回放：有標「上樓」的 28 段，提早判對 24→27（漏的 3～4 段本來只拍到頭肩被漏掉），進臥室去向 26→34 段判對。新增 `descend_on`（框高縮小規則，預設關）。分析工具在 `scripts/dev_tools/topfloor_pose/`。
- **車庫「有沒有車」學習式判斷 V4.3.6／Garage Vision 0.4.0（2026-10-30）**：add-on 新增 `occ=1`：每個車位回傳 `occ`（有車機率；固定車位框的 CLIP 特徵→邏輯迴歸，權重 `/data/occ_model.json`，用 10/26～10/30 的 2493 張車庫畫面分群標註＋即時紅外線空車位畫面訓練，依日期留一驗證 99.7%～100%），`garage_car_watch.py` 連續 2 次 occ ≤ 0.2 判空位、≥ 0.8 判有車，不受日夜／紅外線／車燈／開門光線影響。同時加入人體姿態推論（`persons_only=1&pose=1`，需 `/data/yolo11m-pose.onnx`，尚未啟用）。訓練流程見 `scripts/dev_tools/garage_occ/`。
- **車庫出門偵測 V4.3.6（2026-10-30）**：有動靜（攝影機動作中或 60 秒內、有人、出去可能性 ≥ 30%）時每 5 秒分析一次，攝影機動作一開始就立刻分析；左方向燈檢查冷卻 30 秒 → 5 秒，攝影機動作也算觸發檢查條件。修正：自動開門後的 3 分鐘等待改由獨立腳本 `script.garage_open_followup` 非阻塞執行，不再卡住 `garage_car_watch_run`（10/30 08:21 開門後分析停擺 3 分多鐘，車開走了鐵門約 3 分鐘才關）。
- **二樓夜間防下樓 V4.3.6（2026-10-30）**：結束時間改為平日日出後 0 分、假日 +30 分，並新增「一律解除時間」`input_datetime.anti_down_cutoff`（預設 06:20，之後不論日出一律解除）；緊急狀況（緊急模式快照有效、`script.eq99`、緊急模式判斷開關 I～IV、30 分鐘內地震預警、煙霧／CO 警報）時一律不擋；新增 `input_boolean.anti_down_override`（今晚解除）：客廳主開關下3（`event.ke_ting_zhu_kai_guan_xia_3_double_press`）連按兩下切換，晚安情境再次執行或中午 12:00 自動復位。
- **二樓夜間防下樓＋噪音警告（08-7B／08-7E、packages/v43_anti_down.yaml，V4.3.5，2026-10-29）**：晚安情境已執行、頂樓熟睡鎖開著、00:30 起到日出＋30 分（平日）／＋60 分（假日）之間，二樓沒人或只有 Iris（Kenny (iPad) 不算人）時，二樓客廳／餐廳／廚房燈、二三樓與三樓樓梯燈、電視、客廳電風扇一被打開就立刻關掉（`binary_sensor.anti_down_window` 為時間窗；Kenny 剛下樓、氣氛燈提醒、噪音警告中都為 off），並用客廳 HomePod 以一般音量廣播「夜間睡覺期間請勿…」；電視只用網路指令（`remote.turn_off`）關機待機，不送紅外線，09C 喚醒中不處理。100A（V4.3.5）、08-8A（V3.4.1，標頭註記）在時間窗內不啟動，避免誤判成早安／到家或互搶。噪音警告：打開 `input_boolean.noise_warning` → 客廳 HomePod 重要級警告廣播（`script.announce` 新增 `mood_flash` 欄位，V4.3.5）＋廚房／餐廳／客廳／二三樓／三樓樓梯燈閃爍，播完開關自動關回。開關：`input_boolean.anti_down_enable`、`anti_down_announce_enable`、`noise_warning`。
- **頂樓攝影機模型判斷：最後去向（08-5J V4.3.4-beta 3、topfloor_track.py、v43_topfloor_cam_ai.yaml，2026-10-28）**：人在畫面消失超過 2.5 秒，就依「消失位置＋走動方向」判斷去向：往左下樓梯口（x≤0.45、腳底貼底）消失＝下樓梯；在右側房門口區（x≥0.60）消失＝進房。書房門與臥室門在畫面裡都落在 x≈0.70～0.80，位置分不出來，改看走動方向：從左側（樓梯側）往右走到門口＝臥室，從右邊緣往左走到門口＝書房，位移不到 0.05 不猜。回放 82 段錄影（10/20～10/28）：上樓後進臥室 38/46 判對；進書房 11/21 判對（另 6 段是從樓梯側往右走，實際上更像回臥室，標籤本身可能有誤）；樓梯口樣本少。事件 `topfloor_cam_exit` 給 08-5J：消失後等 6 秒對照實體訊號（書房 PIR 右／書房線／書房燈、房門線、床頭燈）——進書房且有書房訊號 → 補發 `enter_study`；回臥室（往右走、位移 ≥0.08）且無書房訊號 → 提早發 `enter_bedroom`；下樓梯只記錄；每次都統計一致／不一致（`input_number.topfloor_ai_exit*`，週報顯示）。獨立開關 `input_boolean.topfloor_cam_ai_exit_enable`（不加 initial，SOP-20）。
- **頂樓攝影機模型判斷：逐秒人物偵測＋軌跡，提早判斷上樓／下樓（08-5M、08-5J V4.3.4-beta 1、add-on 0.3.1，2026-10-28）**：頂樓攝影機有動靜（motion）或偵測到人（person_detected）就啟動 `script.topfloor_cam_ai_loop`：動靜期間每秒一張快照 → Garage Vision add-on 新增 `persons_only=1`（只跑 YOLO 人物偵測，單張約 0.3 秒）→ `scripts/topfloor_track.py` 累積軌跡並提早決定方向（上樓：頭肩從畫面底邊冒出來、框越來越高，或從樓梯口側往右走出去；下樓：從遠處走近樓梯、或往左進入樓梯口並逐漸沉下去），動靜結束後再多看 6 秒收尾，單次上限 60 秒；判斷為上樓就發事件 `topfloor_cam_ai`，08-5J 新增 `cam_ai` 觸發：8 秒內沒有跨線、近 30 秒沒發過同方向，就提早發出 `arrive_up`（補漏、提速，以既有跨線為準）。**下樓目前只記錄不發事件**（`fire_dirs` 預設只有 up）：回放 25 段沒有上下樓標籤的走道錄影，down 誤報 9 段（走道上走向鏡頭也符合），召回又只有 2/9，且 08-5J 的下樓標籤本身有誤標，等累積標籤再調。**回放結果（2 幀／秒，近 7 天）**：有標籤的上樓（08-5J `arrive_up` 53 筆，加 9 筆下樓類標籤）上樓提早判斷 44/48（92%），第 1 次決定的時間中位數比 08-5J 早 0.5 秒（最多早 5 秒）；25 段沒有上下樓標籤的走道錄影誤報 up 3 段。總開關 `input_boolean.topfloor_cam_ai_enable`（新增 helper 預設關，已驗證後開啟）；統計 `input_number.topfloor_ai_*` 併入週報。方向規則與門檻在 `topfloor_track.py` 的 `DEFAULT_CFG`，可由 `/config/topfloor_ai/topfloor_roi.json` 覆蓋。回放驅動 `scripts/dev_tools/topfloor_replay_eval.py`（步驟見 SOP-26）。
- **車在車庫內挪位置被當成駛出、鐵門被關上＋重開機歸零開關（104-2 V4.3.0-beta 5、車庫套件 V4.3.0-beta 7，2026-10-28）**：10/28 10:28 Luxgen 由後位挪到前位準備出門（後位變空、前位同時變 Luxgen），10:30:01 開門後 104-2 把「開門前 120 秒內後位變空」當成駛出憑證，10:30:52 自動把鐵門關上，車還在車庫裡；加上 HAOS 重開機把「自動開鐵門」「左方向燈可直接開門」歸零（`initial: false`），使用者亮左轉燈時鐵門也沒開。修正：①開門前變空的車位若同時另一車位在 3 分鐘內變成有車（車在車庫內挪位置）不算憑證；②淨空確認新增「車位 3 分鐘內變成有車＝車上可能還有人」（車庫攝影機看不到車裡的人）；③出門偵測 5 個開關（總開關、左方向燈偵測、自動開鐵門、左方向燈可直接開門、出門通知）拿掉 initial，重啟後保留設定（SOP-20）。
- **車位判斷：影像模型確認空位並自動重學基準（`garage_car_watch.py`，2026-10-28）**：10/28 07:56～08:00 Tesla（前位）開走後，前位一直顯示 Tesla。用當天 7:54～8:00 的 UniFi 錄影逐幀回放確認：Tesla 在 08:00:28 開走，影像模型（YOLO）在 08:00:28 之後的畫面前位都找不到車，但像素比對的空車位基準因光線輕微飄移（差異 18.2，門檻 14），一直判成有車。新增規則：影像模型連續 3 次在車位框內找不到任何車，且像素差異小於 2 倍門檻（真的有車時 > 28）→ 判成空位，並用當下畫面重學空車位基準；車身區域大幅變化（車剛開走）時也馬上問模型。模擬基準飄移 17.7 的測試：第 3 次判成空位、第 4 次差異回到 0；自我測試 PASS。當場已用「學習」把前位學成空位。
- **鐵門自動關門取消後的重試（104-3 V4.3.1、車庫套件 `script.garage_gate_close_retry`，2026-10-28）**：104-3 的三種取消（觀察期內有人車活動、車庫 AP 有人、模型淨空確認未通過）以及「10 分鐘時三分鐘內有人車活動而略過」「重啟接手時有人車活動」，原本之後沒人再處理、鐵門會一直開著。現在都交給重試腳本：每 10 分鐘重判一次、最多 12 次（約 2 小時）；人／車安靜超過 3 分鐘、車庫 AP 無人、鐵門仍開啟，且模型淨空確認通過才關門；鐵門自己關上就結束；最後仍沒關成功發一則重要通知（說明系統不再自動關門，請自己關），並一律廣播到客廳 HomePod 與車庫攝影機喇叭（不看熟睡／晚安，走統一廣播的重要等級音量並恢復）。關門前一刻都會再確認鐵門仍是開啟（避免開關切換式的關門自動化把剛關上的門又打開）。整體配合：104-2（開門憑證→緩衝→淨空確認→關）→ 104-3（開滿 10 分鐘提醒→觀察→淨空確認→關）→ 重試腳本（每 10 分鐘，約 2 小時）→ 最後通知（重要）；手動按鈕與緊急模式還原不受影響。
- **關門前模型淨空確認＋Garage Vision 加人物偵測（104-2 V4.3.0-beta 4、104-3 V4.3.1、車庫套件 V4.3.0-beta 6、add-on 0.3.0，2026-10-28）**：Garage Vision add-on 新增人物偵測（YOLO COCO 類別 0，門檻 0.30，整張畫面），`/analyze` 回傳 `persons`；用 10/27 20:48 車庫實際片段驗證（有人的畫面信心 0.69～0.91，空車庫為空）。`garage_car_watch.py` 新增 `--safety`（強制問一次 add-on）。新增 `script.garage_close_safety_check`：畫面辨識到人、車燈／煞車燈亮、車身位移、攝影機人員／動作偵測、家人手機連在車庫 AP 任一成立就回 `safe: false` 並列出原因；add-on 無法使用時改用感測器判斷。套用在所有「自動」關門：104-2 條件式關門、104-3 十分鐘提醒後自動關門、車庫套件自動開門誤判後的關門（不安全每 30 秒重判、最多 10 次，仍不安全就不關並通知原因，交給 104-3）；手動按鈕（`tie_men_kai_guan`）與緊急模式還原不受影響。
- **鐵門開關門邏輯回放檢查（104-2 V4.3.0-beta 2，2026-10-28）**：用 10/24～10/27 共 25 次鐵門開啟紀錄（車位狀態、保全、人／車／動作偵測、車牌 webhook、HA 實際下的開關門指令）逐筆回放現行判斷，結果與實際一致（10/27 11:04:32 離家自動關門、15:29:13 由 104-3 十分鐘提醒後關門，其餘因保全在家或沒有憑證而未關）。找到並修正三處：①車位在鐵門「開到底之前」就已變空（車在門升起途中開走）也算駛出憑證，原本只認開到底之後的變化，10/27 11:03 靠雜訊碰巧補上、15:17 完全漏掉；②憑證等待改固定 6 分鐘期限，被忽略的舊訊號不再重置計時，也不會重複 6 次後被當成憑證；③「準備出門旗標」不再當憑證（車還停著只是亮燈準備就可能被當成已駛出，45 秒後關門），一定要看到車位變空或車牌。beta 3：車庫有人（攝影機或手機在車庫 AP）而車還沒開走時，不照 45 秒關門，改等車位變空（不設上限，車一直沒走由 104-3 鐵門未關處理）、車走後再等一次緩衝。
- **未知車輛辨識與 3D 顯示（V4.3.0-beta 5、UI4.0-beta11，2026-10-27）**：①影像讀到的車牌和家裡兩輛都差 3 個字元以上（信心 ≥0.7）＝別人的車：車位改為房車／休旅車／機車（依車型），不再被影像樣板誤判成 Luxgen／Tesla（今天 15:17～15:36 車牌 BNM2707 的訪客車曾被誤判）；讀到的車牌記錄在 `garage_plate_seen`。②同一輛車被判在前後兩位：車子移動中（倒車入庫）時另一位改回空位，靜止時才當成另一輛。③3D 平面圖：沒車的車位不顯示模型、虛線框與標籤；非 Luxgen／Tesla 的車顯示對應車型並標「未知車輛｜房車／休旅車／機車」。UI 版號 UI4.0-beta11（Kiosk 同步）。
- **頂樓上樓廣播：上次上樓後有沒有離開，改看最近一次上樓情境（V4.3.3，2026-10-28）**：22:22 下樓上廁所、22:55 上樓（略過未播），00:46 又下四樓上廁所、00:49 上樓，原本因 22:22 的下樓時間晚於「上次有播報的上樓」就誤播。新增 `input_datetime.topfloor_last_up_seen`（每次上樓情境都記，不論有沒有播報，無 initial，重啟保留），`08-5L` 記錄前先把舊值傳給腳本，腳本以「上次播報上樓」與「最近一次上樓情境」較晚者為基準；回家後第一次上樓一定播、隔天早上（超過 10 小時或中間有下樓／夜燈情境）照常播。純模板推演：00:49 再上樓＝略過，隔天早上 08:00＝播。
- **頂樓上樓廣播：回家後第一次上樓一定播（V4.3.2，2026-10-27）**：回家動作會順帶觸發下樓情境，原本被當成「短暫下樓再上樓」而漏播（21:09 從二樓上樓沒播、22:16 從四樓上廁所回來反而播）。08-5L 新增 Kenny 離家→在家觸發，記錄 `input_datetime.topfloor_last_arrival`；上樓廣播腳本在「回家時間晚於上次上樓廣播」時略過短暫下樓／沒換情境兩道限制；離家需超過 15 分鐘才記錄回家（Wi-Fi 閃斷不算）；頂樓情境廣播五個時間 helper 拿掉 `initial`，HA 重啟後保留記錄（SOP-20）。
- **左方向燈偵測（絕對出門訊號，V4.3.0-beta 4，2026-10-27）**：新增 `scripts/garage_turn_signal.py`：車頭朝鐵門的已知車輛亮煞車燈時，`garage_car_watch_run` 用 `camera.record` 錄 3 秒（30fps→10fps），看車尾左後角（車身偵測框左 22%）橘色像素比例是否短促一亮一滅至少 3 次（慢速起伏、反光、車子移動不算）；偵測到＝絕對出門訊號：直接成立「準備出門」並通知記錄，不需出去可能性與人在車庫。實際自動開鐵門另有開關 `garage_turn_signal_open_enable`（預設關，需同時開 `garage_depart_auto_open_enable`）。總開關 `garage_turn_signal_enable`。已用 2026-10-27 11:03 的真實 Luxgen 左方向燈影片校正：左後角（車身框左 0～24%、高度 10～40%）橘色比例約每 0.9 秒一亮一滅（亮 0.5 秒），右後角恆定；偵測用 3 秒滑動視窗、至少 3 次亮起且間隔規律。另外空車位基準改成日夜（彩色／紅外線）各存一份（`empty_<車位>_<color|ir>.npy`），日夜切換不再互相覆蓋。
- **影像車牌文字辨識（Garage Vision add-on 0.2.1，V4.3.0-beta 3，2026-10-27）**：add-on 新增 RapidOCR（onnx，整張畫面約 1 秒，夜間紅外線也讀得到），`/analyze` 多回傳 `plates` 與每個車位的 `plate`（一塊車牌只歸屬包含它的最小偵測框）；`garage_car_watch.py` 讀到家裡車牌（EAK8030／EBH8030，信心 ≥0.8，高信心可容許 1 字誤讀）就直接當身分（`identity_src=plate`），優先於 CLIP 樣板；`garage_car_watch_run` 1A 加入「影像讀到車牌／另一位讀到車牌排除法」校正並重學樣板，`input_text.garage_plate_seen` 記錄最近讀到的車牌（含經過的非家用車牌）。輔助 UniFi Protect 的車牌偵測，兩者互補。
- **車輛身分仲裁（車牌＋UniFi Protect＋排除法，V4.3.0-beta 2，2026-10-26）**：`script.garage_car_watch_run` 新增 1A 仲裁：兩車位被判成同一輛時以樣板距離與車牌（`lpr_last_event` 近 15 分鐘）校正，一位已知另一位認不出時用車牌或車型（Luxgen＝休旅車、Tesla＝房車）推論；車牌證實時自動用目前畫面重學該車位樣板（每 10 分鐘一次，`input_datetime.garage_id_fix_last`），紀錄寫入 `input_text.garage_id_fix_log`；UniFi Protect 動作偵測（3 分鐘內）成為車身位移的必要條件，車燈訊號不受限。
- **AI 4.3.0 發布（2026-10-26）**：①**「車牌辨識」升級為「車輛動態辨識系統AI」（測試中，V4.3.0-beta 1，正式版預計 V4.3.5）**：`104-2車輛動態辨識系統AI`（原 104-2車牌辨識AI）、`104-5` 系列（準備出門偵測、旗標復歸、面板學習）、`script.garage_car_watch_run`／`garage_car_learn_apply`、Garage Vision add-on 與 3D 平面圖車輛顯示全部掛 beta 版號 `V4.3.0-beta 1`；自動開鐵門預設關閉。②其餘自動化正常更新並統一到 `V4.3.0`：08-5L 頂樓情境廣播、107 充電通知（含 107B 插槍時間、107C 充電車輛鎖定）、104-4 車庫回家通知、00-2H 燈況記憶、TREM 預警看門狗、統一廣播（頂樓 HomePod 播放重送）。③自動化更新包版本 `V4.3`、UI 為 `UI4.0-beta10`。
- **UI 版本統一為 UI4.0-beta10（2026-10-26）**：3D 平面圖卡片（`floorplan-v4-3d.js`，含左下角版本字樣）、全域警報視窗（`alert-popup.js`）、`smart-home.yaml` 註解與 kiosk 的對應檔案一起更新。手機版（compact）日期列修正：節日名稱很長時（如「臺灣光復暨金門古寧頭大捷紀念日（補假）」）原本日期列不換行、把第一欄撐開，右邊天氣被擠變形；改成第一欄 `minmax(0,1fr)`、節日標籤在自己的欄內換行。
- **3D 平面圖依照片細緻化（V4.2.3，UI4.0-beta9，`floorplan-v4-3d.js`、`floorplan_src/furniture.yaml`）**：1F 車庫依照片重做：白色方磚地（新增樓層屬性 `floor_tile` 畫磁磚溝縫）、白色鐵捲門、兩片長方形 LED 吸頂燈（`車庫主燈`）、木製衣櫃頂上紙箱、兩台腳踏車、藍綠水桶、鐵線鞋架（Tesla 充電樁旁）、廁所門口藍色招財貓門簾、後牆綠框推拉窗、後門凳子堆紙箱與腳踏墊、後院晾衣架／梯子／紅色垃圾桶／塑膠椅、鐵捲門旁橘色水桶。2F 補飛輪健身車、白色立扇×2、煤油暖爐、餐廳掛畫、前陽台盆栽。5F 補照片圈選的冷氣旁條紋筒形吊燈、立扇×2、樓梯間相框。3F／4F 無照片，沿用其他樓層風格：木地板、米黃牆、綠色鋁窗框、窗簾（3F 咖啡色、4F 米色，浴室不掛）、磁磚樓梯＋深木扶手、深木衣櫃、淺木書桌＋黑色辦公椅、壁掛冷氣、立扇、浴室磁磚地與米色牆。新家具類型：`bike` `shoe_rack` `boxes` `bucket` `drying_rack` `ladder` `stool` `noren` `fan` `heater` `spin_bike` `pendant` `picture`；`garage_door` 可設 `color`／`slats`。Kiosk 同步 `web/cfg/map3d_*.json` 與 JS。
- **日出日落判斷加入天氣（陰雨）前後調整（SOP-22，V4.2.3）**：原本所有依日出日落的判斷都只看太陽位置。新增 `packages/v42_weather_sun_adjust.yaml`：依 `weather.homeweather_zhu_nan_zhen` 分級（陰 1、雨 2、大雨雷雨 3，三個「持續」感測器防抖動），輸出 `sensor.weather_sun_shift_min`（預設陰 20／雨 40／大雨 60 分鐘，面板可調，`weather_sun_adjust_off` 可整體關閉）與 `sensor.weather_dark_deg`（分鐘 × 0.25°）。套用 4 處：早安／到家時間窗（起點更晚、終點更早，新增 `sunrise_eff`／`sunset_eff`／`shift_min` 屬性，原 `sunrise`／`sunset` 不變）、100A 自動情境最早啟動、燈組動畫氣氛色調（有效仰角＝仰角−`weather_dark_deg`）、08-4 大門開光（「仰角 < `weather_dark_deg`」，晴天與原本的 below_horizon 等價）。新增或修改 template 套件，需重啟 HA 一次。
- **03 非急迫災害訊息冷卻、緊急判斷改嚴、一般災害廣播改普通提示音**：2026-10-23 17:15 同一颱風的降雨公報與燈號公報間隔不到 15 分鐘各發一張 LINE，且降雨公報因提醒文字「請慎防…土石流」被誤判成緊急。①緊急類改為只有疏散、撤離、土石流（紅／黃）警戒、堰塞湖溢流／潰決等；②重要類（非緊急）的燈號／降雨公報在 `disaster_nonurgent_gap_min`（預設 180 分）內不重發 LINE、HA 通知與廣播，除非嚴重度升級（黃燈／大雨 1、橙燈／豪雨 2、紅燈／大豪雨 3、超大豪雨 4；竹南淹水、洩洪、停水停電不受影響；冷卻中仍更新「上一則」簽章，NCDR 輪流發不同版本不會 A→B→A 重發）；③CWBEEW 只用在地震預警與疏散警告：`broadcast_kind()` 只有「疏散／撤離」字樣才回傳 evac，其餘一般災害廣播（颱風、豪雨、燈號、海嘯、土石流）依等級用普通提示音。（`03苗栗天氣告知系統AI.yaml`、`v42_disaster_cooldown.yaml`、`notify_body.jinja`）
- **廣播音效依類別區分，並補上配對的結束音（SOP-21，V4.2.3）**：原本廣播開始音只有 3 種（依等級），緊急類全都用地震預警音，也沒有任何結束音。現在 `script.announce` 依類別（kind）選開始音與配對的結束音：地震預警／疏散警報＝氣象署 CWBEEW＋由它衍生的 `cwb_end`；地震報告＝成對雙音嗶聲；緊急模式＝銅管重擊；保全＝小調叮咚；天氣、一般與重要通知、訪客門鈴、情境＝「廣播前音樂」風格的旋律＋和弦＋迴響（長度約 1.4～3.1 秒）。結束音由合成流程直接接在語音後面（`mk_announce.py` 新增選用的結束音參數，快取鍵含結束音，沒給時行為不變）；合成失敗或不合成路徑則在語音後另外播放。音效由 `scripts/make_chimes.py`（純 Python 合成，表格可調）產生；新增 `input_boolean.announce_end_chime_off`（總開關）、`script.announce_sound_demo`＋`input_select.announce_demo_kind`（只播頂樓 HomePod、音量 0.3 的試聽）、面板「廣播音效」區塊；`broadcast_kind()` 巨集供 03 天氣災害與手動廣播判斷疏散類（只有「疏散／撤離」字樣用 CWBEEW，其餘一般災害廣播用普通提示音）；暖機清單同步改用新音效名稱。（`統一通知AI.yaml`、`mk_announce.py`、`warm_announce.py`、`make_chimes.py`、`notify_body.jinja`、各呼叫端的 `kind`）
- **SOP-20 重啟接續審核後修正（fix12）**：
  · **104-3 鐵門提醒**：原本「車庫人車活動安靜滿 3 分鐘才提醒」寫在最上層，被改放進巢狀 `if/then` 的 `condition`——巢狀區塊裡 condition 不成立只會結束該區塊、不會中止整個自動化（已在 HA 實測），結果有人車活動也照樣提醒與自動關門。現在改成 `if（不安靜）＋stop`。重啟接手的固定 `delay` 改成 `wait_for_trigger`（鐵門關上就中斷）。
  · **104-3A 鐵門開啟時間記錄（新）**：原本寫在 104-3 內（沒有狀態過濾，屬性變化與 `unavailable` 都會寫入，且 single 模式會在等待期間丟掉開關門事件），拆成獨立 queued 自動化，只在 `open`／`closed` 且來源不是 `unavailable`／`unknown` 時寫入 `input_datetime.garage_gate_opened_at`。
  · **08-4 客廳大門開燈**：重啟接手改用 `if＋stop`（原本燈沒亮也會往下走、約 6 分鐘後把路燈與門口燈關掉），並恢復「日落後」條件、緊急模式中不接手。
  · **08-5G 書房燈關閉**：移除重啟接手（「書房燈無人檢查」每分鐘已涵蓋，原寫法可能在人還在書房時關燈），檔案還原為 V4.1.5。
  · **800-1B 晚安／離家**：移除重啟接手（頂樓孤兒燈已由 08-5K 開機自癒處理，原寫法可能關掉有人在用的樓梯燈）。
  · **08-7 入侵偵測接手**：警報通知帶入實際感應器名稱（原為固定文字）；重複警報由 `入侵警報AI` 既有的 30 分鐘冷卻擋住。
  · **09C 紅外線復位**：延遲改回 3 秒（先前無故改成 5 秒）。另清除多餘的行尾空白。
- **燈號與降雨同在一則訊息（颱風公報）時，本地降雨警戒被忽略**：原本只要有燈號組，卡片、簽章、語音都只處理燈號。2026-10-23 薔琵颱風公報同時有橙色燈號與「新竹縣山區、苗栗縣山區局部豪雨或大豪雨」，降雨部分沒顯示。現在燈號卡片後面接「降雨警戒」本地組（LINE 與 HA 通知）、去重簽章同時包含燈號與降雨組、語音廣播也念本地降雨；只有燈號或只有降雨的訊息輸出與原本完全相同（回歸測試卡片大小一致）。`disaster_digest` 也保留本地降雨組（超過 255 字時先丟降雨再丟其他）。（`notify_body.jinja`：`disaster_sig`、`disaster_voice`、`special_body`、`special_md`、`disaster_digest`）
- **颱風訊息進不來（`sensor.disaster_raw` 狀態超過 255 字元）**：HA 狀態上限 255 字元，REST 感測器內文超過就被改成 `unknown`，每 1～2 分鐘報一次 ERROR，`sensor.disaster` 停在上一則。2026-10-23 的颱風公報長達 1380 字（颱風位置＋降雨＋紅橙黃燈號＋海浪），整則颱風警報因此沒進系統。新增 `disaster_digest` 巨集：超過 255 字時濃縮成只含竹南／苗栗／新竹的燈號組或降雨組（格式與原文相同，簽章與廣播詞與原文一致），255 字內原樣回傳；`earthquake_raw` 也加 255 字保護。（`notify_body.jinja`、`packages/earthquake_disaster.yaml`，REST 平台感測器需重啟 HA 才會生效）
- **SOP-20 重啟接續（批次 3：for: 持續時間與範本觸發類自動化重啟接續）**：
  · **100B 自動離家AI**：新增 `ha_start` 觸發，HA 重啟後 delay 4 分 10 秒重新檢查「全員不在家＋離家情境未開（或剛開過未滿 3 分鐘）」，成立才接續執行離家情境；保留離家已開超過 3 分鐘跳過防重複機制。
  · **08-7A 自動晚安情境AI**：新增 `ha_start` 觸發，重啟 90 秒後重新檢查二樓無人與就寢安全區條件，符合則自動執行晚安情境；二樓有人或晚安已開則安全終止。
  · **09C 電視待機喚醒AI**：新增 `ha_start` 觸發，重啟 2 分鐘後重新檢查電視是否仍斷線，若仍斷線才送紅外線喚醒情境，已連線則自動略過；紅外線復位開關加 ha_start 5 秒自動關閉防呆。
  · **21A 客廳電風扇整合控制AI**：新增 `ha_start` 接手，重啟 15 秒後重新評估環境溫濕度與 Kenny 位置，動態切換兒童鎖與風速調節；全域加入 `trigger.to_state is defined` 保護。
  · **08-5J 頂樓動線推理AI**：保護 `src` 變數（手動執行與 `ha_start` 時防止 `trigger.event` 存取異常），重啟後並行推理自動歸零無殘留旗標。

- **SOP-20 重啟接續（批次 2：安全相關自動化重啟接續與計時保存）**：
  · **08-7 離家入侵偵測AI**：新增 `ha_start` 重啟接手，重啟 1 分鐘後若仍為離家模式、無人在家且近期有 2 個以上感應訊號，重新從 45 秒寬限開始起算並重新評估；保護 `trigger.id` 避免模板未定義錯誤。
  · **05B 緊急模式通知AI**：新增 `ha_start` 重啟接手，重啟 1 分鐘後若緊急模式仍開啟，僅發送一則 HA info 級系統通知，不發 LINE 避免重複洗版與消耗額度。
  · **104-3 鐵門判斷未關提醒及作動AI**：新增 `input_datetime.garage_gate_opened_at`（在開門時記錄時間戳，關門時清除）；重啟 1 分鐘後依此時間戳精確計算已開門時間，接續剩餘秒數倒數後進行 10 分鐘提醒與 2 分鐘觀察關門。
  · **08-5A 五樓保全系統AI**：新增 `ha_start` 重啟接手，重啟 30 秒後若解除開關為開啟則自動復位為關閉，避免解除開關卡住。
  · **00-01 UnifiProtect 看門狗**：新增 `ha_start` 觸發，重啟後重新啟動 1 小時看門狗觀察計時；保護 `trigger.entity_id` 避免未定義錯誤。
  · **100C GoogleHome 情境虛擬按鈕橋接AI**：新增 `ha_start` 接手，重啟 15 秒後重置 4 個虛擬按鈕旗標為關閉，避免按鈕卡在開啟狀態導致語音觸發失效。
  · **長計時器重啟保存（restore: true）**：為 `packages/v41_emergency.yaml` 的 `emergency_snapshot_expire`（2 小時）與 `packages/helper.yaml` 的 `living_room_fan_light_sync_snooze`（1 小時）加上 `restore: true`，確保重啟後計時不歸零。
  · **08-3 鐵門狀態不穩、104-2 車牌辨識、104-4 車庫回家通知、08-5H 深夜熟睡**：經盤點確認重啟後皆能安全重新開始或交由其他機制處理，無重複通知或危險誤動作風險。

- **SOP-20 重啟接續（批次 1：燈光類自動化重啟防呆自癒）**：
  · **800-14 樓梯燈（14、14B、14C、14D）**：新增 `ha_start` 觸發，HA 重啟 1 分鐘後若樓梯燈亮著且非常開模式，自動進入 3 分鐘定時關燈倒數，避免重啟中斷倒數導致樓梯燈常亮；保護 `trigger.to_state is defined`。
  · **08-5K 頂樓開機狀態自癒檢查AI**：重啟 30 秒後若頂樓感應暫停旗標開啟但計時器已結束（或遺失），自動解除感應暫停。
  · **00-2J 氣氛燈情境同步AI**：新增 `ha_start` 重啟接手，重啟 1 分鐘後（避開提醒閃燈）依目前情境自動同步機台氣氛燈顏色。
  · **106D 網關切換同步Aqara開關AI**：新增 `ha_start` 重啟接手，重啟 1 分鐘後檢查網關警戒模式與 Aqara 虛擬情境開關是否一致，不一致則自動同步；全變數與條件加 `trigger.to_state is defined` 保護。
  · **08-4 客廳大門開門燈**：新增 `ha_start` 接手，重啟 1 分鐘後若路燈／門口燈亮著，自動接續檢查大門狀態並在關門後 5 分鐘關燈。
  · **盤點確認無需更動**：800-15、800-10、104-1B、21A 經稽核皆為短等待（<30s）或即時翻轉按鈕，重啟不會遺留懸掛狀態。

- **3D 面板 UI4.0-beta8／全域警報彈窗（`www/floorplan/v4/alert-popup.js`）**：
  · **全域智慧跳窗**：涵蓋智慧家庭儀表板（`/lovelace-smart/*` 所有分頁）與牆上 Kiosk（8130 埠，透過 `window.__kioskHass` 動態載入）。
  · **精準警報過濾**：本地橙色／紅色燈號、疏散、海嘯、土石流、颱風警報、大豪雨與國家級警報才會彈出，一般水務搶修、黃色燈號不再打擾。
  · **逾時防干擾與全文字雜湊去重**：超過 1 小時且未讀的舊災害與地震報告不彈出；使用全文雜湊鍵（`hashStr`）取代前 120 字比對，避免同則訊息後續修訂被誤遮蔽；新地震預警直接覆蓋舊預警。
  · **自適應防跑版與自動倒數**：30 秒倒數進度條自動關閉，支援右上 `✕`、底部「我知道了」、背景遮罩與 `Esc` 關閉；全欄位採用 `min-width:0` 與 `overflow-wrap:anywhere`。
- **離家戶外摘要加入在地災害提醒（`packages/v41_outdoor_brief.yaml`，`sensor.leave_outdoor_brief`）**：
  · 整合近 36 小時內影響苗栗／竹南／新竹的氣象與災防警戒（颱風、海嘯、豪雨、強風燈號、淹水等）。
  · 自動附帶在地白話安全叮嚀（如防風、避開低窪積水等），並與戶外一般降雨／強風提醒智慧去重，避免語音與文字重複叮嚀。
- **通知告警排版縮短與在地顏色標記（`custom_templates/notify_body.jinja` 的 `disaster_hint` 與 `special_body`）**：
  · 離家等通知中的「氣象告警」採用精簡短版：僅保留「原因・災種」與在地燈號，下一行提醒縮減為一句；紅／橙色燈號地區及安全關鍵字精準標色（紅/橘）。
  · 地震預警速報、最新地震報告、氣象告警通知採用一致的結構化卡片與視覺燈號。
- **03苗栗天氣告知系統AI 更新**：同步更新為 `V4.2.0`（`ai_miaoli_weather_disaster_notify`），LINE 告警訊息格式優化。
- **家人主要裝置選擇（`00-2S家人主要裝置切換AI`、`packages/v41_person_main_device.yaml`）**：自動化管理面板「系統維護」每位家人一張現代化卡片，顯示 person.* 目前參考的裝置與在家狀態，可選主要裝置（含「其他（自訂）」輸入 `device_tracker.xxx`，只有選「其他」才出現輸入欄）；Kenny 的手錶追蹤欄位 `input_text.watch_tracker_entity_kenny` 併入卡片。切換前檢查該裝置在家狀態要和 person 一致，再改寫 `persons.yaml` 並 `person.reload`。細節見下方 V4.2.0 區段的追加項目。
- **LINE 通知新格式（`notify_body.jinja`，`PROJECT_RULES.md` SOP-15）**：標題與每個小段落上方橫線、卡片上緣留白、所有 `※` 備註小字並對齊圖示且上方有整條橫線、顏色示意條、氣象告警自成縮排小段落（一個重點一行）、紫外線最多橘色；所有 LINE 卡片（含地震／災害專用卡片標題列）共用。
- **LINE 段落分隔統一（`notify_body.jinja` 的 `flex_rows`）**：訊息裡的空白行就是段落分界，所有 LINE 卡片在分界處自動加一條橫線（原本只有小標題行上方有），不用每則通知各自處理。疑似入侵通知（`入侵警報AI`）同步改寫：刪掉「在『家庭』App 按『解除網關警報』」的括號說明，家人回來改成「到『家庭』App 點選『早安』或『到家』情境」，倒數與結果改成「名稱：數值」列並只把重點（秒數、觸發網關警報）標紅，不再整段紅字、也不會太早換行；「家人回來」保留圖示、合成一段話（「家人回來：到『家庭』App 點選『早安』或『到家』情境，就會取消，不會響警報。」，「就會取消」標綠）。`flex_rows` 的一般句子（沒有「名稱：」的句子）也支援 `⟦o:重點⟧` 顏色標記。
- **離家入侵偵測誤報（`08-7離家入侵偵測AI`、`入侵警報AI` V4.2.2）**：2026-10-22 14:29 家人開車回家，車庫攝影機動作先觸發緊急通知、幾秒後才取消。原因：車庫攝影機在 HA 有兩個名稱相同的裝置（UVC G6 Instant／G6 Instant），一次動作被當成「2 個不同裝置」。①「不同裝置」改用裝置名稱判斷，同一台實體裝置只算一個訊號；②新增寬限 `input_number.intrusion_grace_sec`（預設 45 秒，面板「離家入侵偵測」可調 0～300）：2 個訊號成立後先等這段時間再檢查一次，家人已回到家（手機連上 Wi-Fi 或網關切到在家）就完全不發通知。
- **離家通知重複修正（`100B自動離家AI` V4.2.0）**：重新載入範本／person 造成 `at_home_*_location` 短暫 unavailable，離家計時重啟而重複發送；離家情境已開超過 3 分鐘就不再重發。
- **自由文字災害通知的語音廣播與去重簽章用整段原文**：廣播會把全國縣市整段念出來（違反「只念在地」），簽章也因其他縣市文字改變而不同，NCDR 只改其他縣市重發時會重複通知。現在兩者都改用解析後的本地警戒組：廣播詞只念「時段＋本地地區有○○」加安全提醒（130 字內）；簽章只含警戒種類＋本地地區。實測只改其他縣市的兩版簽章相同。（`notify_body.jinja`：`disaster_voice`、`disaster_sig`）
- **燈號卡片排版**：與竹南／苗栗／新竹無關的燈號組（例如只列臺北、南投的黃色燈號）整組不顯示；本地燈號組內時段、地區標籤、說明之間的間距加大、框內留白加大，較好閱讀（LINE 卡與 HA 通知）。
- **燈號通知地區清單有括號時，竹南／苗栗／新竹被漏掉**：2026-10-22 23:10 的颱風風力橙色燈號，地區清單含「臺東縣(含蘭嶼、綠島)」，LINE／HA 卡片的解析規則碰到括號就從括號後重新開始，只剩「澎湖縣」，漏掉新竹市、新竹縣、苗栗縣（在地廣播詞與去重簽章也受影響）。現在地區部分允許括號，並先移除括號補充說明再拆地區；實測該則訊息可正確標出新竹市、新竹縣、苗栗縣，在地廣播詞與簽章也正確。（`notify_body.jinja`：`parse_alert_region` 與 5 處燈號解析式）
- **HA 重新啟動後車庫燈一直亮（104-1 V4.2.0，加上啟動接手）**：「鐵門關閉＋5 分鐘無人車活動後關燈」是記憶體裡的計時，HA 重啟就消失。2026-10-23 11:29 重啟時剛好在倒數，重啟後主燈與樓梯燈一直亮著（104-1C 全員離家關燈只在沒人在家時才動作）。現在 104-1 加上「HA 啟動」觸發：啟動 1 分鐘後若車庫主燈或樓梯燈亮著，就重新進入關燈流程；`is_manual_action` 變數補上沒有 `to_state` 時的保護。
- **通知內文「一句塞多個重點」改成分行（SOP-15）**：把擠在同一句的多個重點改成「標題行＋名稱：數值列＋※ 備註」，涵蓋緊急模式（05B）、門鎖電量四級與換電池校正（100C1／100C2）、Tesla 充電器（開始、完成、離峰未充、異常、超過 6 小時、插槍未充、測試）、鐵門提醒與自動關門結果與取消（104-3）、車牌辨識關門流程（104-2）、網關回到在家警戒（106）、緊急三擊暫停與恢復（05G）、頂樓風扇三則（22）、疑似入侵取消與未觸發（入侵警報）、失效實體巡檢（00-3）、入侵偵測測試未發送（08-7）、家人主要裝置切換（00-2S，含 `gen_person_main_device.py`）、頂樓感應暫停。地震預警／地震報告與災害卡片本來就由專用卡片處理，LINE 舊式 payload 原本已逐行分好，未更動。
- **LINE 卡片底部連結區**：「開啟家庭控制」頁尾的密碼改為正確大小寫（不公開），帳號與密碼同一行、PIN 與「僅外網需要」同一行；底部連結說明與「來源・時間」之間加分割線、間距與灰色區塊內邊距加大；鐵門自動關門卡不再顯示「已執行自動化…」。（`統一通知AI.yaml`）
- **自由文字的災害通知（土石流、颱風豪雨、淹水警戒）沒有標出竹南／苗栗／新竹，也是一整段字**：這類訊息沒有「局部地區有…燈號」句型，原本只顯示一大段文字。現在 LINE 卡與 HA 通知都會：①最上方列出「本地影響」（竹南紅、苗栗藍、新竹綠）；②依「警戒種類（豪雨／大豪雨…）＋時段＋地區」分組，地區中的竹南／苗栗／新竹以顏色標示，其餘縮成灰色小字；③「超大豪雨地區：…」等額外行、④安全提醒條列、⑤注意事項各自成框。沒有提到本地時顯示「本則訊息未提到竹南、苗栗、新竹」。只顯示與竹南／苗栗／新竹有關的警戒組（無關地區整組隱藏、不再列「其他地區」），影響時段每組都顯示；土石流類通知標題改為「淹水災害警戒」（本地不易發生土石流）。（`custom_templates/notify_body.jinja`：`hl_spans`、`hl_html`、`free_parse`、`special_body`、`special_md`）
- **提醒閃燈後機台 LED 停在紅色（`氣氛燈AI` `mood_alert`）**：UniFi 機台 LED／網關夜燈不回報 RGB，`scene.mood_alert_snapshot` 只能還原成「開」不能還原顏色，提醒色（重要＝橘、緊急＝紅）一直留到下一次情境。2026-10-22 21:34 車庫回家通知閃燈後車庫機台停在紅色，但當時是在家模式，重按到家才變綠。現在提醒結束時依 `input_text.ambient_scene_state` 把機台改回目前情境色（呼叫 `script.ambient_scene`）。
- **更新紀錄被誤判成地震預警卡片（`notify_body.jinja` 的 `special_body`／`special_md`）**：每日 18:00 的「智慧家庭更新紀錄」內文列了「地震預警速報、災害訊息、燈號」等字，專用卡片原本連內文一起判斷，被當成地震預警卡片顯示（還帶著舊的 3 級 20 秒）。現在卡片種類只看標題與來源，以及嚴格的訊息格式（地震報告要以「月/日 時:分…發生規模」開頭、災害要有「…局部地區有…（橙色燈號）」句型），標題或來源含「更新紀錄」一律不套專用卡片。HA 通知與 LINE 卡片同時修正。
- **災害訊息不重複通知（`03苗栗天氣告知系統AI` V4.2.2、`notify_body.jinja` 的 `disaster_sig`、`alert-popup.js`）**：NCDR 常常只改其他縣市名單或時段文字就再發一版（10/22 16:55 與 17:23 兩版只差其他縣市，LINE 發了兩次）。改用「在地內容簽章」（燈號＋竹南／苗栗／新竹地區＋條件）判斷是否為新訊息，在地內容沒變就不再通知、不廣播；3D 面板彈窗的已讀鍵也用同一個簽章（HA 與 Kiosk 兩份都更新）。在地內容真的變了（例如苗栗縣橙色燈號解除）仍會通知。
- **智慧家庭儀表板（`smart-home.yaml`，現在納入 git）**：①上方分頁列新增「自動化管理」分頁（`/lovelace-smart/automation-link`），點了直接跳到自動化管理面板（`floorplan-v4-impl.js` 的導向，分頁內也有一顆「前往自動化管理面板」按鈕當備援）；②「系統」頁的「即時通知」改成和自動化管理面板一樣的現代化卡片：氣象與災害告警（燈號分色、地區與條件分行、可展開完整內容）、最新地震報告（規模、最大震度、時間、震央）、Tesla 充電器（狀態標籤），最後保留「清除所有通知」。
- **離家入侵偵測誤報修正與 LINE 段落橫線統一（V4.2.2）**：同一台實體裝置只算一個訊號（車庫攝影機有兩個同名裝置，一次動作被當成兩個）、判定後先寬限 `intrusion_grace_sec`（預設 45 秒）家人回家就不發；LINE 卡片空白行即段落分界、自動加橫線；疑似入侵通知改寫（刪掉括號說明、只標重點色、家人回來合成一段並保留圖示）。細節見下方 V4.2.0 區段的追加項目。
- **V4.2.0 發布後併入本版的修正**：早安／到家廣播報室內空氣、晚安廣播報明日天氣；車庫燈手動關燈冷卻不再被離家情境逐環關燈誤判（104-1B）；04 苗栗天氣（按鈕）LINE 訊息補回 `type`；補回 `auto_scene_earliest_*` 兩個 helper（重複的 `input_datetime`）。

## 本次調整（V4.2.0 - 2026-10-18：燈組動畫與魔方、戶外空氣品質、3D 面板 UI4.0-beta7、通知排版統一、移除影子模式；含原 V4.1.6 全部內容）

- **自動化管理面板新增「耗材與額度」專屬分頁**（`scripts/generate_automation_panel.py`）：
  · **專屬分頁整合**：側邊欄自動化管理面板新增「耗材與額度」（`supply`）頁面，採用 iOS 圓角與自適應 vertical-layout 卡片排版。
  · **LINE Bot 全月消耗預測模型**（`packages/v42_linebot_forecast.yaml`，`sensor.line_bot_forecast`）：依據本月累積發送量與經過天數動態計算日均消耗率，推估一般 Bot（Bot 1~3，門檻 196 則）耗盡日期，精準預警是否會動用到緊急 Bot（智慧家庭A / Bot 0），並預測動用後能否支撐至每月 1 日官方額度重置。
  · **4 大 Bot 額度進度看板**：顯示當前使用中 Bot、輪替目標、各 Bot 已用量、剩餘額度、使用率進度條。
  · **空氣清淨機濾網壽命監控**：即時讀取濾網剩餘壽命百分比，搭配門檻警示（≤10% 準備備品、≤5% 請更換）與通知狀態旗標。
  · **9 大感測器電池壽命預估**：串接 `sensor.battery_forecast`，列出客廳門鎖、鐵門感應器、書房開關、魔方、廁所感應、廚房感應、夜燈、電鈴、無線開關之電量、預估可用天數、耗盡日期與日耗電率。
  · **耗材設定與一鍵測試操作**：耗材更換額外 LINE 推播開關、定期摘要時間設定、一鍵執行耗材電量系統測試按鈕。

- 打包 V4.1.6 草稿至今的全部更新發布為 V4.2.0（次版本：新增動畫燈、戶外空氣品質、通知卡片統一排版等功能）。
- **清理（冗余移除）**：①移除影子模式。07 空氣清淨機（`air_ai_shadow`）與 100A 到家早安（`auto_scene_shadow`）早在 2026-10-10 核准並關閉，程式碼分支與 helper 刪除、行為不變；入侵偵測 08-7（`intrusion_watch_shadow`）依使用者決定改為正式運作，判定成立即緊急通知、廣播、倒數後觸發網關警報，`script.intrusion_alert` 只剩 real／dry／test 三種 mode，乾跑（事件 `intrusion_signal` 加 `test: dry`）與 LINE 測試模式保留。②自動化管理面板不再列這三個開關（`scripts/generate_automation_panel.py` 的 GONE 清單）並已重新部署。③已停用的舊 07／07-1～07-4／舊 100A 在 V4.1.5 已刪除，不再保留。
- **情境廣播（`script.scene_announce`，`Scripts/情境檢查AI.yaml`）**：早安／到家廣播加上目前室內空氣狀況（廚房 PM1.0／2.5／10、CO2、TVOC、甲醛、CO 取最差一項；良好只報良好，稍高或偏高時說明是哪一項並建議開空氣清淨機，偏高時依戶外空氣建議開窗或先不要開窗）；晚安廣播加上明天天氣（用 `weather.get_forecasts` 逐 3 小時預報算天氣、氣溫範圍、降雨機率，必要時提醒帶傘、防曬或加衣；預報讀不到就維持原句）。晚安廣播仍只在手動觸發時播報。
- **車庫燈（`104-1B` V4.2.0）**：修正離家／晚安情境逐環關燈被當成手動關燈而啟動冷卻。2026-10-18 16:28 長按餐廳燈啟動離家情境、約 1 秒後單擊車庫主燈開燈，情境最後一環又把它關掉，因 5 秒內有 Terncy 單擊紀錄被判成手動關燈，啟動 120 秒冷卻，期間攝影機偵測到人與鐵門開啟都不重新開燈。現在離家或晚安情境開啟 90 秒內的關燈不算手動、不啟動冷卻。
- **氣象告警通知縮短（`custom_templates/notify_body.jinja` 的 `disaster_hint`）**：離家等通知裡的「氣象告警」改成短版，只留「原因・災種」與各地區燈號（例：氣象告警：颱風外圍・強風　苗栗縣橙色燈號、新竹市、新竹縣黃色燈號），下一行提醒也縮成一句（例：可能下雨、有強陣風，外出請帶傘、小心行車）；只有紅／橙色燈號的地區與提醒裡的重點動作用橘（紅）色標示，其餘一般色。廣播用的語音文字不變。追加：離家等通知的氣象告警自成一個縮排的小段落放在最後，一個重點一行（「氣象告警：」小標題下，原因、紅／橙／黃色燈號的地區各一行，下面接一句提醒），只有紅／橙色燈號的地區與提醒裡的重點動作上色，其餘一般色；紫外線、空氣品質等其他提醒仍在「戶外狀況」段落內。提醒行改用新的小字標記 `※~`（`notify_body.jinja` 的 `model`／`flex_rows`：LINE 字級 xxs，縮排對齊上一行的圖示而不是文字）；紫外線讀數與提醒最多用橘色（不再用紅色）。所有 LINE 卡片（`flex_rows`）：每個小段落（小標題行或【段落】）上方加一條橫線，提醒小字（`※~`）上方加一條短橫線（連續的提醒只加第一行）；HA 通知與地震／災害專用卡片（`special_body`）沒有改。
- **修正**：①`04苗栗天氣告知系統（按鈕）`（`automations.yaml`）的 LINE 訊息第二則缺少 `"type":"text"`，LINE 會拒收，已補上；②`packages/v41_auto_scene.yaml` 有兩個重複的 `input_datetime:`（V4.1.6 加 `scene_verify_skip_alarm_until` 時造成），後面的蓋掉前面的，`auto_scene_earliest_workday`／`auto_scene_earliest_holiday`（100A 日出時間讀不到時的備援時間）沒有建立，已合併成一個區塊，兩個 helper 恢復（預設 05:30／07:00）。
- **3D 面板 UI4.0-beta8／全域警報彈窗（`www/floorplan/v4/alert-popup.js`）**：①只對本地橙色／紅色燈號、疏散、海嘯、土石流、颱風警報、大豪雨與國家級警報跳窗，水務搶修、黃色燈號與只是提到地區的訊息不再跳；②超過 1 小時且沒讀過的災害／地震報告不彈（災害用 `sensor.disaster_last_valid_update`、地震用報告本身寫的時間，不看會在重載歸零的更新時間），感測器離線後舊訊息回來也不彈；③已讀判斷改用整段文字的雜湊（原本只比對前 120 字）；④新的地震預警直接取代畫面上的上一則；⑤牆上 Kiosk（8130）也載入彈窗：`kiosk/server.py` 的 `/api/states` 多給災害、地震報告、地震預警實體與 `last_updated`，`kiosk/web/index.html` 設 `window.__kioskHass` 後載入 `alert-popup.js`；⑥版本顯示 UI4.0-beta8（HA 與 Kiosk 一致）。
- **家人主要裝置選擇（`00-2S家人主要裝置切換AI`、`packages/v41_person_main_device.yaml`、`scripts/person_set_main.py`、`scripts/gen_person_main_device.py`）**：自動化管理面板「系統維護」頁新增「家人裝置追蹤」：表格顯示 Kenny／Iris／Jerry／Elay 的 person.* 目前實際參考哪個裝置（`sensor.person_<id>_source_device`，取 person 的 source 屬性）與該裝置的在家狀態，下方四個選單（`input_select.person_main_device_<id>`）可選每個人的主要裝置。選擇後先檢查「選的裝置在不在家」要和 person 目前一致（不一致就退回原選項並發 HA 通知，避免切換後在家狀態突然改變而誤觸發離家／到家情境），再改寫 `packages/persons.yaml`（舊檔存 `persons.yaml.bak`）、`person.reload`、驗證並發 HA 資訊通知；HA 啟動 60 秒後選單對齊 person 實際參考的裝置。選項與裝置對照由 `gen_person_main_device.py` 產生（改候選裝置請改這支再執行）。選單最後一項「其他（自訂）」：在該家人的文字欄位（`input_text.person_main_device_custom_<id>`，只接受小寫的 `device_tracker.xxx`，HA 的 pattern 與自動化都會檢查）輸入清單以外的裝置，選「其他」之後改文字欄位也會重新套用；裝置不存在或離線、或在家狀態和 person 不一致都會退回並通知。面板每位家人一張現代化卡片（button-card：頭像、在家狀態、person 目前參考的裝置與其在家狀態），下方是主要裝置選單；自訂裝置輸入欄只有選了「其他」才出現（conditional 卡片），欄位還是空的時選單停在「其他」、不退回也不通知，輸入有效的 device_tracker 後才套用；Kenny 的卡片併入 `input_text.watch_tracker_entity_kenny`（手錶追蹤裝置：顯示名稱與在家狀態，欄位直接在卡片下修改，不再出現在一般清單）。新增 helper：`input_select.person_main_device_kenny／iris／jerry／elay`、`input_text.person_main_device_custom_kenny／iris／jerry／elay`、`input_boolean.person_main_device_busy`（內部，不顯示）。
- **離家通知重複（`100B自動離家AI` V4.2.0）**：重新載入範本／person 時 `sensor.at_home_*_location` 會短暫 unavailable，「全員離家 4 分 10 秒」的計時重新開始，約 4 分鐘後又發一次離家通知（2026-10-22 11:36、13:01、13:08、13:19、13:45 家人群組重複收到，都是範本重新載入造成）。現在離家情境（`aqara_li_jia`）已開著超過 3 分鐘就不再重發。
- **LINE 卡片分割線與間距**：所有 LINE 卡片標題下方加一條橫線（`notify_dispatch`、舊格式轉換卡片、地震／災害專用卡片的標題列下方；LINE Bot 額度通知因沒有標題列，改在標題句下方），卡片內容上緣由 14px 加到 20px，標題上下留白加大。
- **LINE 新格式規定套用到全部訊息（`custom_templates/notify_body.jinja` 的 `model`／`flex_rows`、`PROJECT_RULES.md` SOP-15）**：所有 `※` 備註（不含不縮排的 `※※` 圖例說明）一律小字、縮排對齊上一列圖示、上方一條延伸到右邊的橫線；橫線原本的短線改為整條；新格式規定（標題與段落橫線、同主題重點分行縮排、備註格式、只標重點色）寫進 SOP-15。
- **LINE 顏色示意條**：`※※ 綠色正常　黃色注意　紅色異常` 這類圖例說明改成一條淺灰圓角的小字示意條（「顏色示意　● 正常　● 注意　● 異常」），圓點顏色與卡片裡的綠 `#16A34A`／橘 `#D97706`／紅 `#DC2626` 一致（`flex_rows` 的 `※※` 圖例判斷，所有用這句的通知都套用）。
- **發布注意**：入侵偵測沒有經過影子觀察就轉為正式，若發生誤報請在 Known Bugs 回報；`env_alert_co_dry_run`（CO 緊急乾跑）不是影子模式，維持開啟。

- 3D 儀表板側欄（`www/floorplan/v4/floorplan-v4-3d.js`）：窄版（側欄寬度 < 250px，例如 iPad mini 5 橫向）時，時間旁的日型標籤（工作日／節日名稱）被時間擠成只剩「工…」。現在標籤固定在時間右邊、完整顯示，秒數縮小（.74em）；放不下時 `_fit()` 依序縮小時間與標籤（fit1：23px／10px、fit2：20px／9px、fit3：17px），寬度 130px 以上都能一行完整顯示（瀏覽器實測 240／200／170／150／130px）。HA 與 NAS kiosk 都已更新（載入時不快取，重新整理即可）。
- `100A自動啟動到家早安情境AI`（V4.1.6）新增觸發 `living_room`：任何一位家人（person 位置 `sensor.at_home_*_location`）在客廳停留 1 分鐘（原 2 分鐘，2026-10-14 縮短），且網關不在在家模式（`aqara_zai_jia` 為 off），就依時段自動啟動早安或到家情境。停留期間位置跳到別處或離家會重新計時（只有持續在客廳才算）；仍受最早啟動時間（半夜在客廳不會啟動）、總開關、影子模式、3 分鐘防重複與保全模式限制，不需要「家裡有活動跡象」。
- `100A自動啟動到家早安情境AI`（V4.1.6）：燈光／設備／鐵門觸發（客廳小燈、餐廳燈、廁所燈、廚房燈、客廳電風扇、車庫鐵門關閉）新增條件：至少一位家人（`binary_sensor.at_home_anyone_home`）在家才啟動，避免非家人進屋碰到燈或設備讓網關自動變成在家模式；有人回到家／門鎖解除離家模式／有人在客廳三種觸發不受影響。
- 新增 **離家入侵偵測**（V4.1.6）：`08-7離家入侵偵測AI`（偵測與判定）、`08-7C入侵偵測訊號收集AI`（由 `scripts/intrusion_stats.py` 自動產生，把候選感應器的觸發轉成 `intrusion_signal` 事件）、`08-7D入侵偵測感應器統計AI`（每週日 03:50 或按統計按鈕）、`Scripts/入侵警報AI.yaml`（`script.intrusion_record_signal`、`script.intrusion_alert`）、`packages/v41_intrusion.yaml`（開關、參數、手動覆寫欄位、`sensor.intrusion_sensor_lists`、`sensor.intrusion_effective_summary`）。
  · 監控條件：總開關開、四位家人都離家滿 10 分鐘（`intrusion_arm_nobody_min`）、網關離家情境滿 20 分鐘（`intrusion_arm_away_min`），且網關不在在家模式（在家／早安／到家就不監控，倒數中也取消）。
  · 訊號：室內動作感應器、客廳門鎖（事件型，有人開門才回報，不看離線比例）、車庫鐵門（開啟後緩衝 5 分鐘等家人回來；用 HA／HomeKit／自動化開的不算）、二樓門鎖同步開關（緩衝 90 秒）。5 分鐘內來自「不同裝置」的 2 個以上訊號才判定疑似入侵。
  · 處理：緊急級 LINE／HA 通知（附車庫與頂樓攝影機截圖兩張、攝影機即時影像與「家庭」App 按鈕、備註「家人回來切到在家或早安情境即可避免觸發」）＋廣播 → 倒數 30 秒（家人回來／切到在家模式／關閉功能就取消）→ 觸發網關警報（`aqara_chu_fa`，由 106 同步到實體網關）；30 分鐘內不重複。
  · 面板開關：`intrusion_watch_enable`（總開關）、`intrusion_watch_alarm_enable`（觸發網關警報）、`intrusion_watch_shadow`（影子模式，預設開：只寫 logbook，不通知不響警報）、各項秒數／分鐘設定、強制納入／排除欄位；`intrusion_watch_test` 測試按鈕只發通知（不廣播、不響警報）。
  · 每週統計（離家期間資料）：離線比例 > 10% 或離家時每小時觸發 > 0.5 次的排除，穩定的（觀察 ≥ 24 小時、有回報）自動納入，包含新裝的感應器；有變動發 HA 資訊通知。首次統計（74 小時離家資料）：納入 15 個，排除 3 個（廁所夜燈、車庫夜燈離線比例過高；廚房毫米波每小時亂跳 1.6 次）。
  · `統一通知AI`（V4.1.6）：`notify_dispatch` 新增選填欄位 `image2`（第二張圖）。
  · 限制：家裡沒有獨立的門窗磁簧感應器，窗戶只能靠室內動作偵測；客廳門鎖是事件型感應器。
- `入侵偵測測試通知`（V4.1.6）：新增 `input_boolean.intrusion_watch_test_mode`（LINE 測試模式，預設關）；沒開時按測試按鈕只發一則 HA 說明通知，開了才會真的發 LINE 測試卡（送出一次後自動關閉）。按鈕觸發（測試與統計）加 `not_from: unavailable／unknown`，避免重新載入 helper 時被當成按下（2026-10-13 重新載入時誤發過一次測試通知）。
- `100B自動離家AI`（V4.1.6）離家時「門鎖／鐵門有未上鎖或未關」通知改成說清楚是哪一個（鐵門開著、或二樓門鎖同步開關顯示未上鎖）與狀態更新時間，等級維持緊急。2026-10-13 的誤報原因：`input_boolean.er_lou_men_suo_tong_bu_kai_guan` 的 on／off 設定相反，已由使用者修正。
- `情境檢查AI`（V4.1.6）：保全模式複檢前再等最多 10 秒（網關切換有時要 6 秒以上才回報，原本固定 5 秒；2026-10-14 11:31 的「離家情境補救後仍未到位（保全模式）」誤報原因）；`106C_解除網關警報整合AI`（V4.2.1）重置流程開始時寫入 `input_datetime.scene_verify_skip_alarm_until`（現在＋60 秒），期間情境檢查略過保全模式檢查（離家情境後馬上解除網關）。
- 3D 儀表板「全棟」模式右側樓梯燈標籤被卡片右緣切掉（`floorplan-v4-3d.js`）：右欄標籤位置用第一次量到的寬度（量不到就用 90px）快取，實際標籤比它寬時就超出右緣；改成標籤顯示時每次排版重新量寬度，右欄靠右位置也多留 12px 並保證不小於左邊界。HA 與 NAS kiosk 都已更新（重新整理即可）。
- 3D 儀表板「全棟」模式（手機與電腦，`floorplan-v4-3d.js`）：工具列（恢復預設視角／名稱等按鈕）不再被隱藏；全棟預設顯示名稱標籤（手動切換過名稱按鈕則依使用者設定）；手機版縮小圖示與文字，並限制左右欄標籤寬度不超過卡片一半（過長名稱以刪節號截斷），避免被切掉或跑版。HA 與 NAS kiosk 皆已更新（重新整理即可）。
- LINE 卡片排版（`custom_templates/notify_body.jinja`，所有 LINE 訊息共用，含舊格式純文字訊息）：圖示只留給需要注意的行（警告、異常、未關、未上鎖、離線、不穩…），一般項目不放圖示；「名稱：數值」拆成灰色名稱＋粗體數值；內文與標題中的 emoji 一律移除。
- `08-3鐵門狀態不穩通知`（V4.1.6）：改用統一通知（LINE 卡片），移除舊的三段純文字；鐵門中斷 4 分鐘時，若 UniFi 設備 20 分鐘內剛重開機或不是已連線（例如更新路由器／AP），先最多等 10 分鐘讓鐵門恢復，仍未恢復才通知。
- LINE／HA 通知圖示改版（`custom_templates/notify_body.jinja`）：標題行不放圖示（保持單行）；小標題（冒號結尾）、「名稱：數值」與警告行才放圖示；新增 70 款扁平圓形圖示（`www/icons/b2/<名稱>_<n|g|o|r>.png`，圖案自動置中），顏色依重要度（紅=緊急、橘=警告、綠=正常完成、藍=一般）；依關鍵字自動挑對應圖示（電量、天數、時間、鐵門、門鎖、保全、網路…）。
- LINE 卡片細節：「名稱：數值」間距縮小、注意符號 ⚠︎（無圓圈）緊接在「請注意。」後面、圖示對齊換行文字的第一行；LINE Bot 額度通知（即將切換／額度用盡）改用同一套新格式。
- `00-2J氣氛燈情境同步AI`（V4.1.6）：一樓 mesh、四樓 extender 重開機／更新後 60 秒自動重新套用目前情境顏色（原本更新後 LED 變回預設色，需手動再按情境）。
- `氣氛燈AI`（V4.1.6）：通知閃燈（重要／緊急）加入車庫樓梯燈（`switch.lou_ti_deng`，開關式，閃完還原原本開／關；不可用時略過）。原本已含客廳／餐廳彩燈、三樓樓梯燈（開關）、四樓與頂樓樓梯燈（`yeelink_color5_0fb7/13b8`）及 UniFi 機台 LED。
- LINE 卡片（共用範本）：「…通知」標題用鈴鐺圖示避免與下方內容圖示重複；重點行（開始時間、結束時間、用電量、預估、狀態…）最多 3 行用綠／紫對比色；沒有冒號的舊式行（例如「開始時間 2026-10-15」）也自動當成名稱／數值行。
- 新增 `09C電視待機喚醒AI`（V4.1.6）：客廳電視（Android TV 遙控與 Chromecast）都連不上 2 分鐘 → 開啟 `input_boolean.tv_ir_power`（自動復位，由 Apple 家庭自動化觸發 Aqara 紅外線電視情境）→ 等電視重新連上 → 用網路指令關機，讓電視停在待機且保持連線；連不上發通知不重送。總開關 `input_boolean.tv_keepalive_enable`，維護模式期間不動作。需自行把 `input_boolean.tv_ir_power` 加入 HomeKit 橋接並建立 Apple 家庭自動化。
- Xiaomi Gateway 3（HACS）更新 v4.2.4 → v4.3.0（2026-10-16）：官方只動 `core/devices.py` 以外的轉換器與新裝置支援，你自己改過的 `core/devices.py` 五處（藍牙溫濕度計 19457/19458/18435、Motion Sensor 2s 19552、旋鈕電量 1.p.1、濕度浮點 18440、Linptech 23308）以三方合併保留；本機修改存成補丁 `scripts/xg3_devices_local.patch`（相對官方 v4.2.4），備份在 `backup_20261016_xiaomi_gateway3_v424/`。**之後 HACS 再更新這個整合會把 `devices.py` 蓋回官方版，需要重新套回你的五處修改**。
- 3D 儀表板感測器名稱（`floorplan-v4-3d.js`）：廚房／廁所人體感應固定顯示「廚房人體感應」「廁所人體感應」；廚房兩組溫濕度改名「廚房溫濕計」、空品儀佔用改「廚房空品儀 佔用」；單層畫面不再把「廚房／客廳／餐廳」前綴去掉（同一層有多個房間，只會去掉樓層字樣如頂樓、五樓、車庫）。
- `06環境異常通知AI`（V4.1.6）：空氣品質等通知的讀數改成條列（超標項目、目前讀數各一組，每項一行並縮排），數值與圖示依等級標綠／黃／紅（`notify_body.jinja` 新增行尾標記 `⟦g⟧⟦o⟧⟦r⟧` 與 `env_tag()` 燈號巨集；門檻：CO2 1000／2000、PM2.5 15／35、TVOC 220／600、CO 9／35、甲醛 0.05／0.08、溫度 15–30／10–40、濕度 40–60／30–70），TVOC 改「總揮發性有機物」，「超過門檻」另起一行，內文不再重複標題。其他通知也可在行尾加 `⟦g⟧⟦o⟧⟦r⟧` 標示數值等級。
- `08-5F頂樓自動上下樓情境AI`（V4.1.6）：上樓不再被「剛下樓的保護鎖」卡住——保護期間只要 iPhone 90 秒內連上頂樓 AP 且攝影機 30 秒內看到人（確定回來），就直接成立上樓情境並解除下樓鎖；下樓鎖 90 秒縮為 45 秒（含 `08-5F頂樓下樓補判AI`）。起因：2026-10-17 21:36 下樓補判成立後 20 秒就回頂樓，上樓情境晚了 1 分 40 秒（21:38:04 才成立）。
- 新增統一電池電量預估（`scripts/battery_forecast.py`、`packages/v41_battery_forecast.yaml`、`00-2Q電池預估更新AI`）：讀 HA 長期統計（1 年以上），每日中位數＋5 天移動中位數去掉突波與來回跳動，偵測換電池分段，日耗電率＝本輪平均（含最後一次下降後一直沒掉的時間＋半格）、最近 60 天較快時往快修正、有上一輪完整電池或門鎖上一輪日耗電率時混合；目前電量依耗電率從最後一次下降往下推（不低於最後讀數減一格），所以裝置久久才回報時剩餘天數仍會每天遞減。結果在 `sensor.battery_forecast`（屬性 items），每天 03:50 與 HA 啟動後更新。客廳門鎖 `sensor.doorlock_batt_days_left_last_model` 改為優先使用這個預估（舊公式 291 天 → 新 393 天）。
- `00-2C耗材更換AI通知`（V4.1.6）：定期摘要電量以顏色標在百分比上（綠健康／黃偏低／紅請更換），下一行縮排淡色顯示預估還能用多久（半年以上綠、1～6 個月黃、1 個月內紅），已排除與資料天數改為備註，名稱縮短避免換行，最後附顏色說明；分階段提醒附預估天數。通知範本新增 `※` 開頭的備註行（小字淡色、縮排）與行內顏色標記 `⟦g:文字⟧⟦o:…⟧⟦r:…⟧⟦n:…⟧`。
- V4.1.6 修正與追加：①魔方轉動改成「亮第一個還沒亮的單元（小燈→組一→組二→組三），全亮再轉一格才全關」，不再用已亮數量判斷（避免只亮組一時轉動沒反應）；魔方經 Aqara 網關只回報離散的 rotate 事件，沒有角度或方向，無法依轉動大小細調；②`06環境異常通知AI`：開窗或關門窗統一看戶外空氣（AQI>100／PM2.5≥35.5／PM10≥125 為不佳），空氣品質、甲醛、CO2、溫度警示的 LINE 與廣播在戶外不佳時建議不要開窗、開空氣清淨機，一氧化碳維持開窗通風。
- 燈組動畫 V4.1.6 追加：①「氣氛」色彩依太陽位置分 4 個時段換色調（黎明金橘、白天天藍→淡藍→暖白、黃昏橘→玫瑰→紫、夜晚柔和琥珀→藕紫→靛藍且較暗較慢）；②新增 style「快速」與「滑動」：Aqara 魔方轉動時，新亮起的那組以該時段色調光暈一閃再回到記憶（約 1 秒）；魔方滑動時餐廳三顆光帶快速掃過（約 3 秒）；關燈仍瞬間，helper 選「關閉動畫」時一律瞬間開（`configuration/Scripts/燈組動畫AI.yaml`、`automations.yaml` 魔方自動化 `1781414206841`）。
- 新增客廳／餐廳開燈動畫（`Scripts/燈組動畫AI.yaml` → `script.light_group_on`、`packages/v41_light_anim.yaml`）：打開客廳小燈、燈組一／二／三／全、餐廳燈組、全部時，燈依序（`input_select.light_anim_style`＝依序）或以暖橘→粉色光帶掃過再回到記憶色溫亮度（氣氛）亮起；只對關著的燈做動畫；緊急模式、氣氛燈提醒、熟睡鎖、總開關 `light_anim_enable` 關閉或風格選「關閉動畫」時瞬間開；關燈一律瞬間。入口＝7 個「（動畫）」template light（`light.ke_ting_xiao_deng_dong_hua`、`…_deng_zu_yi/er/san_dong_hua`、`…_deng_zu_quan_dong_hua`、`light.can_ting_deng_zu_dong_hua`、`light.ke_ting_can_ting_quan_bu_dong_hua`）；800-2／800-5／800-6 實體按鈕、`漸進情境AI`（到家／早安開燈）、3D 面板（`floorplan-v4-3d.js` 的 `switchLights`）、Google 暴露清單（`configuration.yaml`）都改走動畫；Apple 家庭請自行把動畫燈加進 HomeKit 橋接。`00-2H燈況記憶AI`（V4.1.6）記憶範圍擴大到客廳 7 顆＋餐廳 3 顆＋四樓／頂樓樓梯燈，改用燈泡自己的 `light.mode`／`light.color_temperature`／`light.brightness` 判斷（HA 的 color_mode 對這些燈常誤報 rgb）。
- 新增戶外空氣品質（`packages/v41_outdoor_air.yaml`）：`sensor.outdoor_pm2_5`／`outdoor_pm10`／`outdoor_aqi_us`（Open-Meteo Air Quality API，免金鑰、CAMS 模式資料、每 30 分鐘更新，座標取自 zone.home）與 `sensor.outdoor_air_quality`（台灣 PM2.5 分級）。`06環境異常通知AI`（V4.1.6）：廚房「空氣品質危險」若只有 PM2.5 超標、其他項目正常且戶外 PM2.5 ≥ 25，改發一般級「戶外空氣品質偏差／太差」（建議關閉門窗並開啟空氣清淨機，語音同步改寫），列出戶外 PM2.5 與等級；其他空氣品質通知的讀數最後多一行戶外 PM2.5。之後想換成環境部測站實測資料（需免費申請 API 金鑰），只要換 rest 的來源，感測器名稱不變。
- 戶外空氣品質改接環境部開放資料（`scripts/moenv_fetch.py`、`packages/v41_outdoor_air.yaml`、`00-2R環境部空品更新AI`；API 金鑰在 `secrets.yaml` 的 `moenv_api_key`，不進 git）：頭份測站 AQI／PM2.5／PM10／O3／NO2／SO2／CO／風速風向、後龍站紫外線指數、竹苗空品區 AQI 預報；每 30 分鐘更新。對外：`sensor.outdoor_air_quality`（官方 AQI 等級，屬性 aqi／pm25／pm10／level／source）、`sensor.outdoor_aqi`、`sensor.outdoor_uv_index`、`sensor.outdoor_aqi_forecast`；環境部資料超過 4 小時沒更新時退回 Open-Meteo。（data.moenv.gov.tw 憑證缺 Subject Key Identifier，Python 3.13+ 預設嚴格檢查會失敗，腳本只關掉 VERIFY_X509_STRICT，憑證鏈與主機名稱仍驗證。）
- 廚房 PM1.0 與 PM10 加入空氣品質檢測：`06環境異常通知AI` 讀數列表、超標項目（PM1.0>35、PM10>125）、戶外成因判斷；新增 `sensor.kitchen_particulate_level`（`packages/v41_kitchen_air.yaml`，三項取最差，良好／普通／偏高）。3D 面板空氣品質方塊改顯示官方 AQI。
- 離家通知與離家廣播加入「戶外狀況」（`packages/v41_outdoor_brief.yaml` 的 `sensor.leave_outdoor_brief`）：天氣、紫外線、空氣品質三行（顏色標記）；異常時附提醒——紫外線 ≥ 6、AQI > 100、降雨機率 ≥ 50% 或正在下雨、氣溫 ≥ 35°C 或體感 ≥ 38°C、氣溫 ≤ 12°C、風速 ≥ 40 km/h。`100B自動離家AI`（V4.1.6）各分支的 HA 與 LINE 通知最後附這段；`scene_announce` 的離家廣播多念一句戶外狀況。
- 3D 面板（`floorplan-v4-3d.js`）：天氣卡片新增紫外線（依等級上色：低量綠／中量黃／高量橘／過量紅／危險紫）；空氣品質卡片改用 Apple 家庭風格的 AQI 圓點圖示——電腦版圖示在左、等級與「AQI 數值 · PM2.5」在右；手機版第一行「圖示＋AQI 數值」、第二行等級小字，與天氣卡片同高。通知範本新增紫外線圖示。
- 3D 面板 UI4.0-beta7（`floorplan-v4-3d.js`）：①廚房室內感測器群組（廚房環境）點一下除了拉近，還會跳出「廚房室內空氣品質」面板：PM1.0、PM2.5、PM10、二氧化碳、總揮發性有機物、甲醛、一氧化碳各項數值與優良／普通／偏高標示，整體結論與建議（含戶外空氣不佳時請先關窗）、溫濕度與戶外 AQI，隨資料即時更新，點背景或 ✕ 關閉；②iPad mini 窄側欄（約 155 px）縮小空氣品質卡、紫外線行與在家成員的間距與字級，並讓成員清單可捲動，4 位成員都能顯示。
- 新增維護模式（`packages/v41_maintenance.yaml`）：`binary_sensor.maintenance_active`（手動 `script.maintenance_start` / `maintenance_stop`、UniFi 設備 20 分鐘內重開機或非已連線、更新安裝中，任一成立即啟動）；維護期間 `notify_dispatch` 與舊格式 `send_line_to_user` 略過一般／重要級且屬連線／離線／失敗／異常類的通知（保全、入侵、門鎖、未關、緊急級照常發送），並寫日誌。
- 新增 `106D網關切換同步Aqara開關AI`（V4.1.6）：在 HA 伺服器（或實體網關、面板）直接切換網關警戒模式時，補上對應的 Aqara 虛擬情境開關（在家警戒→`aqara_zai_jia`、夜間警戒→`aqara_wan_an`、離家警戒→`aqara_li_jia`；先關其他四個再打開目標，避免 106 看到 2 個以上開關同時為 on 而走異常分流）。切換後先等 6 秒讓 Apple 家庭同步，沒對應才由 HA 補上；只處理人為／實體切換（context 無 parent_id），不處理 106／情境／100B 等自動化改的模式，所以不會迴圈。不處理解除與警報觸發（106 的解除情境會先解除再回到在家警戒）。（2026-10-14 紀錄：直接切網關時 Apple 家庭的同步有延遲 1 秒～數分鐘，甚至沒有同步。）
- 修正 `100B自動離家AI`（V4.1.6）：離家通知整個漏掉。2026-10-12 08:09:57 判定全員離家時鐵門正在關（`closing`，08:10:05 才 `closed`），原本兩個通知條件一個要「已關」、一個要「開著」都不成立，什麼都沒發，且觸發條件維持成立不會再觸發。現在通知前先等鐵門停下來（`open`／`closed`，最多 90 秒），並新增預設分支：兩個條件都不成立時仍發一般級離家通知（含情境、鐵門與門鎖同步狀態）。
- `00-2M實體引用檢查AI`（V4.1.6）：不再把服務（action）名稱（`fan.set_preset_mode`、`weather.get_forecasts`…）與「只是前綴」的字串（`sensor.chu_fang_…_chu_fang`，後面用 `~ '_co2'` 組合）當成「可能不存在的實體」誤報（2026-10-12 03:40 的 3 則都是誤報）；修改 `scripts/check_entities.py`，修正後檢查結果為 OK。
- `100A自動啟動到家早安情境AI`（V4.1.6）：新增通知開關 `input_boolean.auto_scene_notify_enable`（預設開，自動化管理面板可關）；關閉後自動啟動情境時不發「自動啟動早安／到家情境」HA 資訊通知，情境照常啟動、logbook 與 `input_text.auto_scene_last` 照常記錄。
- 修正 `107Tesla充電器狀態與通知AI`（V4.1.6）：充飽後 00:02 誤報「離峰時段已過仍未充電／仍未開始充電」。「這次連接後是否已充過電」原本比較 `tesla_charger_start_time`（只到秒）大於 `vehicle_connected.last_changed`（含毫秒），插槍同一秒就進入充電時 start_time 反而略小而判成沒充過；改成容許 10 秒誤差。2026-10-11 18:35:57 插槍即充電、22:12:57 充飽，00:02 誤報一次。
- 新增 `08-8A 廚房燈無人保險關燈AI`（V3.4.0）與 `08-8B 廁所燈無人保險關燈AI`（V3.2.0）：燈亮著、感應器無人超過 10 分鐘就關燈（廚房需小米人體與毫米波兩顆都無人）。原本只在感應器「變成無人」那一刻關燈，手動開燈時感應器本來就是無人（沒有變化）會一直亮著。廚房「感應燈自動化」被長按關掉、廁所「手動關閉模式」啟用時不處理。

## 本次調整（V4.1.5 - 2026-10-11：夏季模式自動判斷、災害訊息分級、到家情境併入門鎖、風扇防抖、車庫誤報修正、緊急三擊維修暫停與清理）

- `22頂樓電風扇自動化AI` 修補版升級至 `V4.1.5`：風扇「關→開」時裝置自行回報的風量變動（0%→N%），以及開機後 10 秒內的風量回報，不再被判定為人為調速（原因：這類更新沒有使用者與上層動作，被 `manual_actor_detected` 誤判，導致 `ding_lou_fan_manual_speed_snooze` 自動開啟、自動調速停擺）。人為在風扇運轉中調速仍會啟用防護罩。
- 同版追加：自動調速門檻由「差 5%」降為「差 2.5%」（與 2.5% 級距一致）；新增每 5 分鐘定時重算觸發（`time_pattern`），感測器長時間沒更新時風量也會跟上；定時觸發時略過「冷氣同步開機」（避免過冷關機後被每 5 分鐘反覆開起），並補強 `manual_actor_detected` 對沒有 `to_state` 觸發的防呆。
- 新增 `05G緊急三擊維修暫停AI (V4.1.5)`＋helper `emergency_triple_press_pause`（開關＋2 小時計時）：維修時暫停「實體開關連點三下→緊急模式」（`05E緊急實體按鈕` 加了「暫停開關不是 on」條件：用範本判斷，開關失聯／不存在時仍可觸發緊急模式，不會因 helper 異常而讓緊急按鈕失效）。到期自動恢復並發 HA 通知；只暫停實體開關三擊，HomeKit／虛擬按鈕、地震預警、CO 自動觸發不受影響。開關已加入 HomeKit（HASS Bridge）與自動化管理面板。
- 修正 `800-開關系列-12E／12F`（UI 自動化，`automations.yaml`）：觸發實體被刪除（`to_state` 為空）時不再誤判為雙擊上樓／長按下樓（2026-10-11 11:09 Terncy 網關重連、裝置被移除，誤觸發上樓情境）；事件觸發（`terncy_pressed`）行為不變。
- 修正 `800-開關系列-12A／12B`（UI 自動化）：「四樓樓梯開關上2」（來源 `540f57fffe8239d3-02`）與「頂樓樓梯燈／四樓樓梯開關上1」（來源 `540f57fffe8239d3-01`）在 2026-10-11 被刪除並重新加入後，`terncy_pressed` 事件改帶新的 device_id（`058a0c17…`、`e259d035…`），原本只認舊 id（`ea7743a9…`、`ad6e414d…`）的單擊觸發失效；已補上新 id（保留舊 id）。05E／12E／12F 原本就已含新 id。
- 修正 `08-5C頂樓樓梯燈解除深夜亮度AI`（V4.1.5）：兩盞樓梯燈同時被打開（如手動上樓情境）時，頂樓樓梯燈會因旗標被先跑完的那一輪清掉而被跳過，卡在深夜亮度（60%／3000K）；改為等 3 秒後依「燈是否仍亮著且仍是深夜亮度／色溫」決定是否調回平常亮度，不再依賴共用旗標。
- 日誌整理（`configuration.yaml` V4.0，需重啟生效）：降級事件觸發器舊 device_id 警告、recorder 排除兩個超大屬性的版本感測器；`00-01` 週期重啟加 `continue_on_error`，檔內三支自動化統一升為 V4.0.0。
- 3D 智慧家庭儀表板日期列新增「日型標籤」：節日／週末紅色、工作日／補班日一般文字色，並顯示節日名稱（含補假、不放假的紀念日）。新增 `packages/v41_day_label.yaml`（`sensor.tw_day_label`：由 `sensor.tw_day_type_today`＋`calendar.tai_wan` 產生，`calendar.get_events` 再以 start<=今天<end 過濾）；前端為 `www/floorplan/v4/floorplan-v4-3d.js` 的 `floorplan-v4-sidebar`（直向 compact、橫向寬版與窄版皆有；標籤過期或感應器不存在時退回週六日＝週末）。前端 JS 已在 git（`www/floorplan/v4/floorplan-v4-3d.js`），本機副本在專案資料夾 `www/floorplan/v4/`。
- 修正 `情境與狀況氣氛燈AI`（`script.mood_alert` V4.1.5）：同一則通知被呼叫兩次時，第二次排隊到第一次跑完才開始，超過 8 秒去重窗口又跑一輪，且快照拍在第一輪收尾的暫時開燈期間，導致原本關著的客廳燈提醒後留成亮著（橘色）。改為結束時重寫去重時間，並在拍快照前等 `mood_alert_restore_off` 結束。
- 廚房「空氣品質危險」旗標（`packages/helper.yaml`，MQTT `kitchenmqtt_pm25_homekit_alarm`）條件：原 PM2.5>35 或 CO2>1000，改為 PM2.5>35 或 CO2>1500 或 TVOC>600 ppb（CO2 與 06 的「重要」門檻 1500 一致，並新增 TVOC）。1000～1500 ppm 只走 06 的「一般」CO2 警示。
- `packages/v41_env_alert.yaml`：`input_number.env_co2_l1`（CO2 一般門檻）預設 1000 → 1500 ppm。同時 `env_co2_l2`（重要）預設 1500 → 2000 ppm，三級為 1500／2000／2500，避免超過 1500 ppm 時一般與重要同時通知。
- `氣氛燈AI` 重要級（橘色）閃爍加長：每次亮 0.8→1.5 秒、熄滅 0.4→0.8 秒（2 次，約 4.6 秒；原約 2.4 秒），緊急級（紅色）不變。
- `06環境異常通知AI`（V4.1.5）：LINE 與 HA 通知內文帶上相關數值——空氣品質／甲醛／一氧化碳危險列出「超標項目」與「目前讀數」（CO2、PM2.5、TVOC、CO、甲醛、溫度、濕度），CO2／CO／溫度分級警示也加上「目前讀數」。
- 修正 `104-1車庫鐵門感應燈AI`（V4.1.5）：樓梯燈被別的自動化關掉時，「燈具關閉」觸發讓 restart 模式的本自動化重啟，中止鐵門關閉後的 5 分鐘關燈倒數，車庫主燈就一直亮著。移除該觸發，手動關燈冷卻拆成 `104-1B`（parallel）。
- 新增 `104-1C全員離家關閉車庫燈AI`（V4.1.5）：所有人都不在家（`binary_sensor.at_home_nobody_home` 持續 1 分鐘，HA 啟動後 2 分鐘也檢查一次）自動關閉車庫主燈與車庫樓梯燈。Jerry 一律只用 iPhone 16 判斷（`person.jerry` 與 `at_home_jerry*` 都只含 `device_tracker.iphone_16_jerry`）。 關燈後的 HA 通知由 `input_boolean.garage_away_off_ha_notify`（`packages/v41_garage_away.yaml`）控制，預設關閉。
- 修正 `104-4車庫回家通知系統AI`（V4.1.5）：人在車庫用遙控器開門時，車庫 Wi-Fi 在家判斷因手機換 AP 短暫掉線（約 30 秒），加上攝影機剛看到人不到 2 分鐘的寬限期，被誤報成「有人即將到家」。現在 Wi-Fi 判斷「剛掉線不到 2 分鐘」也視為車庫有人，不通知。
- `100A自動啟動到家早安情境AI`（V4.1.5）新增「有人回到家」觸發：家裡原本沒人、離家情境（`aqara_li_jia`）持續超過 10 分鐘，之後有人連上 Wi-Fi（`at_home_nobody_home` 由 on 變 off 持續 30 秒），自動啟動早安（早安時段）或到家情境；不受最早啟動時間與活動跡象限制，仍受總開關、影子模式、3 分鐘防重複與保全模式限制。Jerry 只用 iPhone 判斷。
- `100A自動啟動到家早安情境AI`（V4.1.5）：「最早啟動時間」由平日 05:30／假日 07:00 改為日出時間，新增 `input_boolean.auto_scene_earliest_use_sunrise`（預設 on，關閉退回固定時間）與日出後偏移 `input_number.auto_scene_earliest_sunrise_offset_min`（工作日，預設 30 分）、`input_number.auto_scene_earliest_sunrise_offset_holiday_min`（非工作日，預設 150 分＝2.5 小時），`packages/v41_auto_scene.yaml`。
- 刪除已被取代且停用的舊自動化（`automations.yaml`，2026-10-11 使用者確認新版運作正常）：`07空氣清淨機-自動啟動`、`07-1空氣清淨機自動通知`、`07-2空氣嚴重通知`、`07-3空氣嚴重通知 (嚴重)`、`07-4空氣清淨機-自動關閉`（由 `07空氣清淨機整合AI` 取代）、`100A自動啟動到家早安情境`（由 `100A自動啟動到家早安情境AI` 取代）；`configuration.yaml` 同步移除 07-2／07-3 的 Google 助理曝光設定（需重啟生效）。
- `106網關系統AI`（V4.1.5）：移除「自動化重載」觸發（避免每次重載都對實體網關重送警戒指令，2026-10-11 一天內已送出 29 次）；HA 啟動時若實體網關正在警報中／倒數中，不覆蓋它。實體網關 → 虛擬情境開關的回寫維持由 Apple 家庭處理。
- `21A_客廳電風扇整合控制AI`（V4.1.5）自動調速防抖：t_eff 在門檻上下 0.1°C 抖動會讓風量每 15～30 秒大小來回（30 小時 67 次變化）。改為遲滯（`input_number.living_room_fan_hysteresis_c`，預設 0.3°C）、自動調速最短間隔（`input_number.living_room_fan_min_interval_min`，預設 3 分；`timer.living_room_fan_speed_dwell`）、濕度加成改連續線性、曲線下限 20%。新增 `packages/v41_living_fan.yaml`。
- `22頂樓電風扇自動化AI`（V4.1.5）：上樓情境「介於門檻」那一段已設過風速時，步驟 5 略過，不再在同一次執行內重複送同一個風速。
- 決議（2026-10-11 使用者）：`auto_scene_enable` **不**公開給 HomeKit；「補班日資料來源自動化」**不做**（補班日維持手動填 `input_text.tw_makeup_workdays`）。`08-4客廳大門開啟自動開燈` 已用 `sun.sun` 低於地平線判斷（日落／日出），無需再改。
- 清理（2026-10-11 使用者核可）：移除 `packages/helper.yaml` 內 10 個已不使用的 `input_number.supply_batt_lowest_*`（00-2C V4.1.0 起改用 `supply_battery_lastvalid`／`supply_battery_stage`）。`input_text.at_home_*_trackers`（5 個）同日移除：`packages/helper.yaml` 的在家判斷樣板本來就優先讀 `person.*`，現在不再有 input_text 備援（Kenny／Elay／Jerry／Iris 讀 person 的 `device_trackers`，Kenny iPad 固定為 `device_tracker.ipad_pro_2024_kenny`）；移除前後 `binary_sensor.at_home_*`、`sensor.at_home_count`／`who_home` 狀態逐一比對相同。22 個未載入的整合依使用者決定保留。舊 07／07-1～07-4／舊 100A 已於 UI 自動化刪除。
- `08-5F頂樓自動上下樓情境AI`／`08-5G書房燈感應AI`／`08-5J頂樓動線推理AI`（V4.1.5）：手機追蹤實體改讀 `sensor.kenny_phone_tracker`（person.kenny 的 source），不再讀 `input_text.iphone_tracker_entity_kenny`；該輔助項目與 `00-4手機追蹤比對AI`、`binary_sensor.v41_phone_ap_match`、`input_number.v41_phone_match_ok/bad` 一併移除（切換完成）。
- `03苗栗天氣告知系統AI`（V4.1.5）：災害訊息依內容分級。重要類（竹南有影響：竹南的淹水警戒／停水停電／洩洪；縣市層級且列有苗栗的颱風警報、豪雨特報、橙紅燈號）→ LINE／HA 用「一般」級、並廣播；緊急類（疏散、土石流、國家級警報）→「重要」級；info（鄰近鄉鎮、大雨預報、解除、演練演習）只發 HA 資訊通知；地震不處理（由 02 負責）；海嘯仍由 03 處理（內文有苗栗→緊急類，解除或沒寫苗栗→info）。新增 `packages/v41_disaster_notify.yaml` 四個開關：`notify_line_disaster_important_enable`／`notify_line_disaster_emergency_enable`（LINE，已公開給 HomeKit『HASS Bridge』）、`notify_ha_disaster_important_enable`／`notify_ha_disaster_emergency_enable`（HA）。另有廣播開關 `announce_disaster_important_enable`／`announce_disaster_emergency_enable`（不公開給 HomeKit；關閉後該類不廣播、早晨補報也停）。自動化管理面板新增「災害訊息廣播開關」小組。歷史 255 則訊息測試：重要 2、緊急 0、info 23、不通知 230。此自動化目前為**關閉**狀態（2026-08-26 起）。
- `104-4車庫回家通知系統AI`（V4.1.5）：車庫攝影機偵測到人（不論多久）或 60 秒內才剛變沒人時不通知，修正人走進車庫再開鐵門的誤報；Wi-Fi 判斷規則不變。
- `100A自動啟動到家早安情境AI`（V4.1.5）：併入「105門鎖自動判斷到家」（新增觸發 `lock_home`：門鎖解除離家模式 → 依時段啟動早安／到家，不受最早時間與活動跡象限制，但受總開關、3 分鐘防重複、保全模式限制）；舊 105（UI 自動化 id 1691155847932）已刪除。
- 新增 `21B夏季模式自動判斷AI`（V4.1.5）：依今日預報體感最高（weather 每小時預報 feels_like_temperature）與今日實測體感最高（戶外體感感測器）自動開關 `input_boolean.summer_mode`；分數 ≥ 28.5°C 開、< 26°C 關、之間維持現狀，06:30–18:00 每 30 分鐘判斷。人工切換（context 無 parent_id）會記 `input_datetime.summer_manual_date`，當天不再自動調整，隔天恢復。新增 `packages/v41_summer_auto.yaml`：`summer_auto_enable`（總開關）、`summer_auto_on_feels_c`／`summer_auto_off_feels_c`（門檻）、`summer_manual_date`、`summer_auto_today_flag`／`summer_auto_last`（內部）。
- 根目錄 `automations.yaml` 與 `configuration.yaml` 納入 git（2026-10-11）：`configuration.yaml` 的小米風扇 token、LINE 權杖與 client id 改為 `!secret`（值在 `secrets.yaml`，不進 git）。
- Helper 套件版本由 `V4.1.0` 增加獨立 package `v41_emergency_pause.yaml`（`helper.yaml` 本身未異動）。

### Known Bugs／待實體驗證（V4.1.5）
- `03苗栗天氣告知系統AI` 目前為關閉狀態（2026-08-26 起）；分級只以歷史 255 則與模擬訊息驗證，尚無真實災害訊息實測。
- 尚未實體驗證：`05G` 三擊維修暫停（開／關）、`100A` 的 `arrive`（離家超過 10 分鐘後連上 Wi-Fi）與 `lock_home`（門鎖解除離家模式）觸發、`104-4` 車庫攝影機偵測、`21B` 手動切換偵測與隔天恢復。
- 根目錄 `automations.yaml`（UI 自動化）與 `configuration.yaml` 不在 git 內；本版 12A／12B／12E／12F／05E 修補與 105 刪除只存在主機與本機備份（`V4.1.5/automations.yaml`）。

### Next Version（V4.2 候選）
- `104-2車牌辨識AI優化`；智慧家庭 Home UI 4.0 優化（UI 4.0-beta 8）。
- `input_text.at_home_*_trackers` 仍用於在家判斷，評估改讀 `person.*` 後再清除；22 個未載入的整合保留。

## 本次調整（V4.1 - 2026-10-10：八項功能、Terncy 無線開關、樓梯燈／車庫／感應燈與頂樓優化）

### 新功能（八項規劃）
- **耗材通知整合與修復**（`00-2C` V4.1.0）：濾網壽命只通知一次（≤10% 通知、回升 >50% 才重置）；電池改階段式（≤35% 準備備品、≤20% 請更換、≤10% 緊急，各階段一次，≤20% 每 7 天再提醒）；電量讀不到時用 7 天內最後有效值，7 天都沒有就排除（只通知一次）；一鍵測試與 15 天摘要改為真實報告。
- **緊急模式快照還原**：`05A` 啟動時先存快照（`script.emergency_snapshot_save`，38 個受影響設備），解除網關警報時（`106C` V4.2.0，`emergency_restore_route`）可還原燈／開關／風扇／插座／頂樓空調、警報開關關閉；鐵門「無人車才自動關回」，二樓門鎖只通知；地震預警與 CO 自動觸發排除狀況後也可還原；`05F` 管理 2 小時到期。
- **手機追蹤 person 化**：`helper.yaml` 的 `at_home_*` 範本優先讀 `person.*`；新增 `sensor.kenny_phone_ap_mac`，頂樓 `08-5F`／`5G`／`5J` 改讀它（V4.0.4／V4.1.3／V4.1.1）；`00-4` 比對新舊判斷；`00-3` 每週巡檢 unavailable＋restored 失效實體（清理 71 個舊空殼）。
- **日出日落時間窗**：`binary_sensor.scene_morning_window`（日出前 30 分～日落前 60 分，上下限 05:00／18:30，皆可調）；`00-2J`、`105`、`800-0／0B／13`、`106C`、新 `100A` 共用，功能開關 `scene_window_use_sun`（預設開）。
- **假日判斷**：`sensor.tw_day_type_today／tomorrow`、`script.tw_day_type`（Workday 整合只用 `government` 類別；補班日填 `input_text.tw_makeup_workdays`）。
- **100A 自動到家／早安 AI 版**（V4.1.0）：具名觸發、依平日／假日最早時間、HomeKit 總開關；影子模式（`auto_scene_shadow`）預設已關＝實際運作，舊 100A 已停用（未刪除）。
- **熟睡起床搭配國定假日**（`08-5H` V4.3.0）：03:00／05:00、09:30／10:30 改為可調 helper，功能開關 `sleep_holiday_aware`（預設開）。
- **環境異常通知**（`06` V4.1.0）：CO2／CO／廚房溫度三級、危險感測器、攝影機 CO 警報、感測器失聯；CO 危險自動觸發緊急模式已實際接線（`env_alert_co_dry_run` 預設關，可打開改回乾跑）。
- **空氣清淨機整合**（`07` V4.1.0）：單一自動化取代舊 07 系列；影子模式（`air_ai_shadow`）預設已關＝實際運作，舊 07 系列已停用（未刪除）；手動關機尊重 30 分鐘。

### 開關與樓梯燈
- **Terncy 無線開關**（`08-9` V4.1.1）：37 鍵無線模式、單擊切換；雙擊／三擊事件對照表。
- **樓梯燈定時關燈**（`800-14` 系列 V4.1.2／14D V4.1.3）：單擊 3 分鐘後關、雙擊常開；四樓樓梯燈若頂樓感應正在使用，交給頂樓感應與頂樓樓梯燈一起關（`stage_scene` V4.0.1）。
- **車庫主燈**：按鈕 5 秒防小燈（`800-15` V4.1.1）、感應冷卻與保護（`104-1` V4.1.1）、回家通知提早廣播（`104-4`）。
- **廚房／廁所感應燈**：重新偵測與縮短關燈延遲（`08-8A` V3.3.0／`08-8B` V3.1.0），廚房不用毫米波開燈。

### 頂樓
- 熟睡鎖統一只看 `sleep_silent_active`、動態解鎖（`08-5H`）；動線仲裁與書房燈防呆（`08-5J`／`08-5G`）；樓梯燈使用權與手動保持（`08-5K`）。
- `topfloor_publish_path` 動線事件仲裁（`頂樓感應AI` V4.1.0）。

### 其他
- `手動廣播AI`／`手動通知AI`、`00-2J` 氣氛燈、`05B` 復原說明、`22` 頂樓電風扇、自動化管理面板分類更新、3D 平面圖調整。

### 已修正的問題
- `max(0.5)` 過濾器不能用在單一數值（`800-15`、`104-1`、`800-10`：燈關閉 5 秒內再按／再感應時報錯、燈沒開）。
- 自動化 `reload` 會中斷正在等待中的執行（08-5F 下樓 120 秒等待）——操作面提醒，非程式錯誤。

### Known Bugs／待實體驗證
- 新 `07空氣清淨機整合AI`、`100A自動啟動到家早安情境AI` 已實際運作（使用者核准，未經長時間影子觀察）；舊 07／07-1～07-4／舊 100A 已停用但未刪除，異常時重新打開舊的並把 `air_ai_shadow`／`auto_scene_shadow` 開回即可退回。
- CO 危險自動緊急模式（`env_alert_co_dry_run` 已關）尚未實測：會開全屋燈、車庫鐵門、響網關警報、解二樓門鎖；誤觸時可按解除網關警報還原。
- 緊急模式快照還原端對端（HomeKit 觸發 → 解除網關警報）尚未實測；`sleep_holiday_aware` 預設開，補班週六需手動填 `tw_makeup_workdays`。
- `fan.set_preset_mode: Favorite`（空氣非常嚴重加強運作）需實機確認。

### Next Version（V4.2 候選）
- 觀察穩定後：刪除已停用的舊 `07`、`07-1～07-4`、舊 `100A`；刪除 `supply_batt_lowest_*`（9 個）與 `input_text.at_home_*_trackers`、`iphone_tracker_entity_kenny`。
- `08-4客廳大門開啟自動開燈` 改用日落／日出；`auto_scene_enable` 公開給 HomeKit。
- 補班日資料來源（目前手動填）。

## 本次調整（V4.0 - 2026-10-08 AI 4.0 正式版：通知分級、氣氛燈與廣播、頂樓動線重構、車庫回家通知、LINE Bot 輪替）

### 1. 通知與廣播全面統一
- `script.notify_dispatch`：四級（資訊／一般／重要／緊急）HA 通知＋LINE 扁平卡片，內文自動配主題圖示、每句換行；HA 通知分級開關（`notify_ha_*`）；資訊級只發 HA。
- `script.announce`：一律播放「提示音＋語音」合成單一音檔（`mk_announce.py`，同文字快取；`00-2L` 開機與每日 03:30 預先合成 530 句），合成失敗重試 3 次、仍失敗只播提示音並發 HA 資訊通知；可同時指定多個喇叭；新增 `announce_volume_guard`（HomePod 逾時中斷時等廣播結束後還原音量）。
- 地震預警（`eq99`）：廣播最先、不阻塞，開頭廣播與氣氛燈同時開始；第一段（預估秒數）播完 0.1 秒內接第二段緊急音效＋避難提示並再閃一次氣氛燈（原本固定等 25 秒會空 11 秒）。

### 2. 情境與氣氛燈
- 氣氛燈提醒（`mood_alert`）：緊急級各區同時閃、機台 LED（UniFi AP）同步；燈況記憶（`00-2H`）依「色溫＋亮度」還原，還原後確認回到色溫模式（最多重送 3 次）；排隊上限 10；去重窗口 8 秒。
- 情境氣氛燈（`00-2J`）：離家紅／晚安暖橘／早安與到家綠；漸進情境、情境檢查、情境廣播。
- 夜燈情境（08-5D）：確認關閉後單純開燈，讓床頭燈回到最暗夜燈模式。

### 3. 頂樓動線重構（08-5C / 5F / 5G / 5J / 5K）
- 新增 08-5J 動線推理（攝影機、跨線 Webhook、PIR 左（房間）／右（書房）、AP 多證據推理）、08-5K 燈具使用權（手動開燈 5 分鐘保護）。
- 08-5G 書房燈：開燈與無人檢查看右側（書房）PIR；「書房回房間」（左側觸發＋剛上樓或右側先觸發）關書房燈並依延遲關樓梯燈；不再被「進房間」推理事件誤關。
- 08-5C 樓梯燈：深夜（熟睡鎖）60%／3000K，起床後第一次開燈用「燈況記憶」的平常亮度／色溫；牆壁開關、實體按鈕（12A／12B／12D）一致；走出房間（左→右）開燈。
- 08-5F 新增下樓補判；11B 長按暫停頂樓感應（書房燈閃 1／2 下）。

### 4. 其他新增與修復
- 新增 104-4 車庫回家通知系統（遙控開鐵門時廣播＋氣氛燈，不發 LINE）。
- LINE Bot：Auto 沿用主用 Bot（sticky）；「即將切換」預告同一個 Bot 只報一次；切換通知加 30 秒穩定與「不等於主用 Bot」防誤報。
- 107 Tesla：拔槍重插（狀態經 unknown）補發開始充電通知；插槍後「充電完成」但沒充電的 00:02 提醒；充飽不拔槍不再誤報 6 小時未充電。
- 修復：08-6 離家保全（Iris 手機實體已失效）改用 `person.*`；21A 風扇備援感測器與 `t_eff` 判斷；13 魔方、00-2C 魔方電量失效實體；`sensor.lights_on`；門鎖日耗電率 `doorlock_battery_drop_mean_7d` 重建（00-2P 每日紀錄）。
- 新增 00-2M 每晚 03:40 實體引用檢查（`scripts/check_entities.py`）；資料庫保留 45 天並排除雜訊實體；自動化管理側邊欄面板與整合儀表板「智慧家庭」。
- 移出載入範圍：測試觸發機制 00-2G 與 `test_trigger` package（保存在 `deprecated_automations_backup/Archived_20261008/` 與 `scripts/dev_tools/`）、106-1、00-2廣播系統測試、00-3 手動清理空間。

## 本次調整（V4.0-beta1 追加 - 2026-10-05：通知分級、統一廣播、漸進情境、LINE Bot 輪替修正）

| 項目 | 檔案 | 版本 | 說明 |
|---|---|---|---|
| LINE Bot 輪替 | `packages/linebot.yaml` | V1.12 | 沿用主用 Bot（跨月不回 Bot1）、切換預告以 196 門檻計算；`send_line_to_user` 自動將「標題+等級+內文」多泡泡合併為 1 則扁平 Flex 卡片（節省額度） |
| LINE 額度監控 | `00-2BLINE推播AI` | V3.5 | 改用 `notify_dispatch`；切換/低額度=重要、用盡=緊急、例行摘要=資訊 |
| 統一通知 | `Scripts/統一通知AI.yaml` | V1.0.2 | `script.notify_dispatch`（HA 通知+LINE Flex，資訊級不發 LINE）、`script.announce`（提示音播完才播 TTS，播完恢復音量；提示音改本機 media-source，保底秒數=實際長度） |
| 漸進情境 | `Scripts/漸進情境AI.yaml` | V1.0.2 | 依按鈕位置由近到遠分環開/關；離家由開關觸發時樓梯燈豁免，3 分鐘後關閉 |
| 情境檢查 | `Scripts/情境檢查AI.yaml` | V1.0.2 | 晚安/離家/早安/到家執行後檢查、補救；補救成功=資訊（僅 HA），失敗=重要（HA+LINE） |
| 通知開關初始化 | `00-2D通知開關初始化AI` | V1.0.0 | HA 通知資訊/一般/重要開關首次一次性開啟，之後由使用者調整 |
| 通知測試 | `00-2E通知測試AI` | V1.0.0 | 4 個測試按鈕 |
| 等級套用 | 約 20 個 `*AI.yaml` + `automations.yaml` | — | `notify.persistent_notification` → `script.notify_dispatch`（line:false，保留原 LINE 發送）；45 組「提示音+固定延遲+TTS」→ `script.announce` |
| 廣播群組 | HA 設定 | — | 廣播群組All→緊急、通知→重要，新增「廣播群組一般」（客廳 HomePod+車庫攝影機）；實體 ID 不變 |
| Helper | `packages/helper.yaml` | V4.0-beta1 | 新增 `notify_ha_*_enable`、`notify_test_*`、`line_bot_sticky`、`scene_origin_device` 等 |

### V4.0-beta1 追加：情境與狀況氣氛燈AI（2026-10-05）
| 項目 | 檔案 | 版本 | 說明 |
|---|---|---|---|
| 氣氛燈提醒 | `Scripts/氣氛燈AI.yaml` | V1.0.1 | `script.mood_alert`：LINE（重要/緊急）或廣播送出時，客廳小燈→餐廳燈2→三樓樓梯燈→四樓→頂樓樓梯燈依序閃爍（重要=琥珀橘約 4 秒、緊急=紅色約 6 秒），完成後還原；離家模式不提醒、晚安/夜燈情境只有緊急提醒、緊急模式 05A/05B/05E 執行中或 3 分鐘內略過；25 秒內與 LINE/廣播同事件去重 |
| 呼叫點 | `統一通知AI.yaml` V1.0.4、`packages/linebot.yaml` V1.13 | — | `notify_dispatch`、`announce`、舊格式 LINE 送出後觸發 `mood_alert` |
| Helper | `packages/helper.yaml` | V4.0-beta1 | `mood_alert_enable/_important_enable/_emergency_enable`（首次由 00-2D 一次性開啟）、`mood_alert_active`、`mood_alert_last` |

### V4.0-beta1 追加：情境執行廣播（2026-10-05）
| 項目 | 檔案 | 版本 | 說明 |
|---|---|---|---|
| 情境廣播 | `Scripts/情境檢查AI.yaml` | V1.0.4 | 新增 `script.scene_announce`：離家/晚安/早安/到家執行時用「一般」廣播播報；離家、晚安僅手動（實體開關）觸發時播，早安、到家一律播；60 秒內同情境不重複；`scene_verify` 開頭呼叫 |
| Helper | `packages/helper.yaml` | V4.0-beta1 | `scene_announce_enable`（首次由 00-2D 一次性開啟）、`scene_announce_last`、`scene_announce_init` |
| 其他 | 漸進情境 V1.0.3、`07*` 空氣清淨機自動化 | — | 早安/到家不再開空氣清淨機；07/07-1/07-2/07-3 需有人在家（aqara_zai_jia）才啟動 |

### AI 4.0 版號統一（2026-10-05）
V4.0-beta1 期間新增或修改過的自動化與腳本（00-2A/2B/2C/2D/2E、03、05B、08-5A/5F/6、100B、100C1/2、104-2/3、105、106、107、21A/21B、22、地震預警、統一通知、漸進情境、情境檢查、氣氛燈）版本統一為 `V4.0.0`；未異動的檔案維持原版號。00-2A 於 18:00 偵測到版本差異時會自動推播更新通知（依 SOP 步驟 8 不手動設基準）。

## 本次調整（V3.6.9 - 2026-09-20 AI 4.0 測試導入、LINE Bot 額度判定與去重修復、Tesla 充電樁充電完成通知邏輯修復、車庫主燈與樓梯燈自動關閉修復）
- **AI 4.0 測試導入（全新 Agent 與次世代模型完整接管，全面 AI 化更新）**：
  - **全新 Agent 完整接管**：正式導入全新世代 AI Agent 與深度思考模型，全面接管智慧家庭系統架構維護、YAML 自動化開發、版本重構與 HA 核心系統運維。
  - **全自動化 GitOps 升級流程**：實現需求分析、即時代碼調整、Pre-flight 語法檢驗、主機熱重載、實體驗證門禁至自動提交 PR 與 GitHub Release 發布之全流程全面 AI 化。
  - **SOP 步驟 8 確立**：建立 GitHub Release 發布後自動更新「更新推播系統」儀表板實體之標準作業程序（保留版本差異供 00-2A 自動推播）。
- **104-1車庫鐵門感應燈AI 升級至 `V3.4.0`**：
  - **解鎖自動關燈死結**：移除 `mode: restart` 下之「燈具必須為 off」條件限制，允許持續活動時平滑延長 5 分鐘關燈計時，徹底消除開燈等待期間被後續人車偵測中斷導致燈具永遠常亮的致命問題。
  - **納入手動開燈守護**：新增 `light_turned_on` 觸發監聽（`switch.che_ku_zhu_deng` / `switch.lou_ti_deng` 變為 on），雙擊開關、HomeKit 或 App 手動開燈後，若無人車活動滿 5 分鐘亦自動安全關閉。
  - **多重感測融合防抖**：整合 UniFi 人員/車輛偵測與 Scrypted 動作偵測，防止單一 Protect 感測器連線抖動導致關閉失敗。
  - **完善鐵門防呆**：鐵門開啟期間強制維持亮燈，待鐵門關閉後始開始 5 分鐘無人倒數關燈。
  - **保留手動關燈冷卻機制**：手動關燈後 30 秒內不被再次感應點亮（`timer.garage_light_manual_off_cooldown`）。
- **00-2BLINE推播AI 升級至 `V3.4`**：
  - 依據需求將配額完全用盡之計算門檻調整為低於 5 則（因單次推播可能包含多則訊息或需預留安全緩衝，低於 5 即視為完全用盡）。
  - 新增狀態鎖檢查（`already_notified`）：當所有 Bot 配額低於 5 則或 Bot 0 歸零時，僅推播 1 次最終告警通知，避免頻繁發送訊息時持續重複洗版。
  - 新增每月 1 日零點自動復位狀態鎖（`input_boolean.line_bot_quota_exhausted_notified`）。
- **packages/linebot.yaml 升級至 `V1.10`**：
  - `switch_limit` 門檻由 196 調整為 195。
  - `sensor.line_bot_rotation_target`：自動輪播判斷門檻統一要求 `r >= 5`，若剩餘額度低於 5 則自動切換至下一個可用 Bot。
  - `sensor.line_bot_in_use`：當所有 Bot 剩餘額度皆小於 5 則時，明確標示為「無可用 Bot」。
  - `script.send_line_to_user`：在無可用 Token（配額皆已不足 5 則）之 fallback 分支導入 `input_boolean.line_bot_quota_exhausted_notified` 檢查，僅在首次耗盡時發送 1 次緊急警告並上鎖，後續請求僅記錄 log，不再重複推送 LINE 告警。
- **packages/helper.yaml 升級至 `V3.23.0`**：
  - 新增 `input_boolean.line_bot_quota_exhausted_notified`（LINE_Bot額度耗盡已通知狀態）。
- **107Tesla充電器狀態與通知AI 升級至 `V3.4.0`**：
  - **狀態分類修正**：將 `charging_finished` / `charging finished` 自「斷開連接（`disconnected_states`）」移出，建立獨立之 `finished_states`。解決先前狀態由 `charging_finished` 轉入 `waiting_car` 時，被誤判為剛插槍而提早將 `tesla_charger_session_charged` 旗標歸零的 bug。
  - **杜絕重複發送與保護**：在完成通知發送序列最前段加入 `input_boolean.turn_off` 立即重置 `input_boolean.tesla_charger_session_charged`，杜絕充電完成後車輛預熱（Preconditioning）微幅充電或拔槍時引發的二次/重複完成通知。
  - **車輛名稱精準識別**：完成時優先依據充電中（`charging` $
ightarrow$ Tesla、`charging_reduced` $
ightarrow$ Luxgen）之歷史狀態精確識別車輛名稱。

## 本次調整（V3.6.7 Patch (a) - 2026-08-16 Terncy 2026.8+ 底層事件重構、三擊全域統一、樓梯燈優化、晚安情境防誤判修復與設定檔升級）
- **Terncy 開關觸發條件轉換**：將 `automations.yaml` 中 25 支 Terncy 開關自動化及 `08-8B廁所感應燈AI.yaml` 之觸發器從舊版 `platform: device / trigger: device` 遷移為底層 `trigger: event`（`event_type: terncy_pressed` / `event_type: terncy_long_press`），完整保留原始 `device_id`。
- **單擊長按防呆條件**：針對所有單擊自動化導入 500ms 長按防呆模板，避免開關長按放開瞬間誤觸單擊。
- **雙網關消抖與執行模式規範**：所有 Terncy 自動化統一設定 `mode: single` / `mode: restart`、`max_exceeded: silent`，並於單擊動作末端加入 `delay: '00:00:00.5'`，徹底杜絕雙網關 50~100ms 連續重複觸發。
- **三擊緊急模式全域統一**：
  - 全家所有 35 個小燕開關 + 1 個小米無線開關三擊 100% 統一綁定為 `05E緊急實體按鈕`（觸發緊急模式）。
  - 刪除衝突之舊版三擊功能：`800-開關系列-7`（客廳燈部分關）、`800-開關系列-3`（廚房三擊風扇）。
  - 樓梯燈手勢全面優化：
    - **`800-開關系列-9B`（單擊定時全開）**：1F~4F 樓梯開關單擊點亮全棟樓梯燈 3 分鐘，導入 `mode: restart` 解決 3 分鐘內手動關閉後再次單擊無反應問題。
    - **`800-開關系列-9A`（雙擊常開）**：1F~4F 樓梯開關雙擊點亮全棟樓梯燈並維持常開（不計時關閉）。
    - **`800-開關系列-9C`（長按全關）**：各樓層樓梯開關長按立即全關全棟樓梯燈。
    - **`800-開關系列-12C`（頂樓四樓樓梯燈校正）**：將實體開關按鍵校正移出，改由虛擬實體按鈕（`input_button.ding_lou_si_lou_lou_ti_deng_xiao_zheng`）觸發。
- **實體清理**：移除全系統自動化中已停用之舊四樓樓梯燈開關實體 `switch.si_lou_lou_ti_deng`（已由 Yeelight 彩光燈泡 `light.yeelink_color5_0fb7_light` 接管），消除實體遺失/不可用警告。
- **Helper 套件升級至 `V3.22.0`**：新增 `input_button.ding_lou_si_lou_lou_ti_deng_xiao_zheng`（頂樓四樓樓梯燈校正虛擬按鈕）。
- **YAML 語法淨化**：全面清理 `metadata: {}`、空的 `data: {}` 及殘留之 `enabled: false` 動作區塊。
- **08-8B 廁所感應燈AI 升級至 `V3.0.3`**：長按觸發同步升級為 `terncy_long_press` 底層事件。
- **08-5C 頂樓樓梯感應燈AI 升級至 `V3.4.6`**：為自動關閉流程（`ai_08_5c_topfloor_stairs_motion_light_auto_off`）加入 `max_exceeded: silent`，抑制 22 秒動態監聽期間重複感應觸發時產生之 Already running 警告日誌。
- **configuration.yaml 升級至 `V3.5`（HA 2026.8+ HTTP 整合 UI 遷移與日誌淨化）**：
  - 頂部加入標準化更新紀錄區塊（比照 `helper.yaml` 格式規範）。
  - 已自 `configuration.yaml` 移除已棄用的 `http:` 區塊（消除 2027.2.0 失效警告）。
  - 新增 logger 過濾規則屏蔽 Hisense TV 待機連線日誌與 HACS 自訂整合過渡期棄用警告。
- **新增開關指令總表與標準作業程序**：
  - 建立 **`SwitchCommand.md`**：記錄全戶開關分類對照總表、HA 2026.8+ 標準程式碼架構與 YAML 範本；客廳主開關下1（`e35da296`）歸類客廳區域（單擊自訂保留，雙擊 9B 樓梯燈 3 分鐘）。
  - 新增 **`SOP-12：開關類自動化更新與維護規範`**：明定開關手勢排查、三擊專用、防呆消抖與雙表同步。
  - 新增 **`SOP-13：Configuration 主設定檔更新與相容性規範`**：明定頂部更新紀錄格式（比照 helper.yaml）、版本進位、相容性檢測、Include 保護與三方同步。

- **08-7A 自動晚安情境AI 升級至 `V3.4.0 (Patch a)`**：新增「三樓臥室 10 分鐘觀察期」機制，並修復取消判斷範圍（解決同行家人已在「離家」時被誤當作取消條件之 bug）。離家/離家確認中之取消條件精準限縮於被觀察之三樓最後變動者（latest_member）；全域即時取消僅限活動區（客廳/廚房/廁所/車庫），其他家人保持離家狀態正常放行。

## 本次調整（2026-08-09 充電通知修復、晩安防護、廣播音量、車庫與廚房燈控、耗材擴充）
- `107Tesla充電器狀態與通知AI` 功能版升級至 `V3.3.0`：修復 Luxgen→Tesla（或 Tesla→Luxgen）換車充電時無開始通知與用時計算錯誤問題。charge_start 條件新增放行不同車型互轉情境，換車後自動更新起始時間並發送新車開始通知。
- `08-7A自動晩安情境AI` 功能版升級至 `V3.3.0`：Conditions 改用白名單機制（指定安全位置清單），排除車庫/客廣/廚房/廁所/離家確認中等活動狀態後才放行；Actions 安全門改為遙歷全體成員（Kenny/Elay/Jerry/Iris），任一人在活動區即取消晩安。
- `105大門門鈴自動化AI` 功能版升級至 `V3.1.0`：廣播前儲存 HomePod 原始音量，TTS 播音後以 `wait_template`（timeout 12s + `continue_on_timeout: true`）確認播畢後恢復，遵循新增 SOP-11 廣播音量恢復規範。
- `00-2C耗材更換AI通知` 修補版升級至 `V3.1.4`：將廚房無線開關（`sensor.0x00158d00023cd3dc_battery`）電量納入監控，新增至 battery_change 觸發、device_name 對照、lowest_helper 對照與一鍵測試報告。
- `packages/helper.yaml` 修補版升級至 `V3.21.1`：更新 `supply_batt_lowest_23cd3dc` 的 friendly_name 為「耗材電量最低値_廚房無線開關」。
- 新增 **SOP-11 廣播系統音量恢復規範**：明定所有涉及 TTS 廣播的自動化必須帶備播前儲存音量、播完監聽及恢復密封模式。
- LINE 通知檢查：本次未新增任何直接 `notify.line_*` 呼叫，符合 SOP-10。

- `104-1車庫鐵門感應燈AI` 功能版升級至 `V3.3`：手動關閉冷卻時間改為讀取 `input_number.garage_light_cooldown_sec`（預設 30 秒，可自行調整 0～600 秒），取代原固定 5 分鐘冷卻。
- `08-8A廚房感應燈AI` 修補版升級至 `V3.2`：移除手動按鍵後 60 秒防誤觸冷卻判斷，感應燈偵測到動作時直接開燈。
- `packages/helper.yaml` 功能版升級至 `V3.21.0`：新增 `input_number.garage_light_cooldown_sec`（車庫燈手動關閉冷卻秒數），提供 UI 可調整冷卻時間；並將 `timer.garage_light_manual_off_cooldown` 預設 duration 同步更新為 30 秒。
- LINE 通知檢查：本次未新增或修改任何 LINE 發送路徑，未出現直接 `notify.line_*` 呼叫，符合 SOP-10。

## 本次調整（2026-08-02 修復系統與網路警告與門鈴耗材擴充）
- `configuration.yaml`：新增 `logger` 區塊屏蔽 `homeassistant.loader`（第三方整合警告）、`py.warnings` 與 `urllib3.connectionpool`（SSL/InsecureRequest 警告）。
- `packages/helper.yaml` 修補版升級至 `V3.20.0`：新增 `binary_sensor.da_men_men_ling` 門鈴橋接實體與 `input_number.supply_batt_lowest_doorbell_2f` 門鈴電量 Lowest Helper；新增大門門鈴分級 LINE 開關（`input_boolean.notify_line_doorbell_enable`）與自訂通知標題（`input_text.notif_title_doorbell`），並修復 5 處 `| list | first` 在追蹤器清單為空時引發的 TemplateVariableWarning 警告。
- `00-2C耗材更換AI通知` 修補版升級至 `V3.1.3`：納入二樓門口電鈴（`sensor.0x00158d0002419b84_battery`）電量監控與 Lowest Helper 機制，避免 Unknown/抖動問題。
- `00-01系統回應穩定自動化AI` 修補版升級至 `V3.0.3`：UnifiProtect 看門狗 `mode` 由 `single` 改為 `restart`。
- `106網關系統AI` 修補版升級至 `V3.3.1`：`mode` 由 `single` 改為 `restart`，避免 input_boolean 快速切換時丟棄觸發。
- `100B自動離家AI` 修補版升級至 `V3.4.1`：替換 3 處 4-byte Emoji（🪧、🏠）為 ASCII 文字符號，解決 LINE 推送時 JSON 序列化失敗（surrogates not allowed）警告。
- 新增 `105大門門鈴自動化AI (V3.0)`：整合小米門鈴按壓單擊觸發與 HomeKit 橋接感應，連動 HomePod 音量調整廣播與 TTS 音效，並遵循 SOP-10 可靠性規範發送 LINE 智能推播。
- `configuration/automations.yaml`：`07-4空氣清淨機-自動關閉` 改為 `mode: restart` 並加入 5 秒防抖；`102離家情境` 對含有已離線樓梯燈實體的 turn_off action 加上 `continue_on_error: true`。

## 本次調整（2026-08-01 情境防衝突與多項修補）
- `08-8B廁所感應燈AI` 修補版升級至 `V3.0.2`：長按改為 Terncy device trigger。
- `08-7A自動晚安情境AI` 功能版升級至 `V3.2.0`：加入 Kenny/Elay/Jerry/Iris 位置聯合判斷。
- `107Tesla充電器狀態與通知AI` 修補版升級至 `V3.2.4`：移除不存在的功率實體，改以 `sensor.tesla_wall_connector_total_power` 上升判斷本次插槍已有充電，拔槍時重置旗標，支援同日多車連續通知。
- `00-2C耗材更換AI通知` 修補版升級至 `V3.1.2`：客廳魔方電量改接 `sensor.living_room_cube_battery`，0/unknown/unavailable 不覆寫上次有效值。
- Helper 套件功能版升級至 `V3.18.0`：新增 HomeKit 情境輔助開關與離家/晚安 3 分鐘防衝突時間戳。
- `automation.yaml` 修正客廳魔方 shock 動作（同時讀取 sensor/binary_sensor 與 action/action_type 屬性）、100A 3 分鐘冷卻、100/101/102/103 情境 8 秒自我檢查（狀態不符才重送）與 HomeKit 按鈕自動復位。
- LINE 通知檢查：本次既有 Tesla/耗材 LINE 路徑仍使用 `script.send_line_to_user`，含分級開關、額外開關與 user_id 防呆；新增 HomeKit/情境防衝突未新增 LINE 路徑，符合 SOP-10。

## 本次調整（2026-06-14 夏季風扇、Location 與耗材/燈控 AI 擴充、Kenny iPad AtHome 修補）
- `00-2C耗材更換AI通知` 修補版升級至 `V3.1.1`：耗材電量 state trigger 加入 10 秒防抖；客廳 Aqara 魔方與其他裝置測試報告遇 `unknown/unavailable` 時沿用對應最低電量 helper 的上次有效值，避免偶發 Unknown 造成誤判。
- Helper 套件修補版升級至 `V3.17.2`：修正耗材電量 helper 顯示名稱，`08b95f06b466` 改為「廚房小米人體傳感器」、`28d1273d78cf` 改為「廁所夜燈」、廁所人體感應器改為「二樓廁所人體感應器」。
- LINE 通知檢查：耗材濾芯、耗材電量與一鍵測試 LINE 路徑均使用 `script.send_line_to_user`，並檢查一般分級開關、耗材額外開關與 `user_id` 有效性；任一檢查不通過會建立 persistent notification 記錄未發送原因，符合 SOP-10。

- Helper 套件版本維持 `V3.17.1` 不升版：新增/確認 `input_text.at_home_kenny_ipad_trackers` 與 `binary_sensor.at_home_kenny_ipad`，讓 Kenny iPad 與 `binary_sensor.at_home_kenny` 使用不同追蹤清單並完全獨立。
- `sensor.at_home_kenny_ipad_ap_mac` 與 `sensor.at_home_kenny_ipad_location` 僅讀取 Kenny iPad 獨立追蹤清單，預設回退 `device_tracker.ipad_pro_2024_kenny`；不讀取 `input_text.at_home_kenny_trackers` 或 `binary_sensor.at_home_kenny`。
- 確認 iPad helper 僅供額外 double check 使用，未納入 `binary_sensor.at_home_nobody_home`、`binary_sensor.at_home_anyone_home`、`binary_sensor.er_lou_ping_mu_gan_ying_zong_he_pan_duan`、`binary_sensor.che_ku_wa_fi_gan_ying_zong_he_pan_duan` 等在家/占用判斷。
- LINE 通知檢查：本次只新增 helper 與調整 template 來源，未新增或修改 persistent notification / LINE 發送路徑；未出現新的 `notify.line_*` 或直接 LINE 呼叫，符合 SOP-10。

- Helper 套件修補版升級至 `V3.17.1`：移除 `input_select.lpr_last_plate` 重複 `EBH8030` 選項，避免 Home Assistant input_select 驗證失敗；同時移除 Kenny iPad AP template 未使用變數。
- `08-7A自動晚安情境AI` 修補版升級至 `V3.1.1`：修正離家安全重檢條件，重檢後 Kenny 仍為 `離家` 時不再取消晚安情境，僅回到 `客廳` / `廚房` / `廁所` / `車庫` 才停止。
- `08-8B廁所感應燈AI` 修補版升級至 `V3.0.1`：長按切換與閃爍次數判斷統一使用 `manual_override_entity` 變數，移除硬編碼分散。
- LINE 通知檢查：本次只修正 helper options、template 死碼與自動化條件/變數引用，未新增或修改 persistent notification / LINE 發送路徑；未出現新的 `notify.line_*` 或直接 LINE 呼叫，符合 SOP-10。

- `21A_客廳電風扇整合控制AI` 修補版升級至 `V3.2.1`：確認並補強動態兒童鎖低溫解鎖遲滯；Kenny 在二樓主控制區（客廳/廚房/廁所）一律解鎖，Kenny 不在主控制區時 `t_eff > 30.5°C` 才上鎖，並在 `t_eff < 30.0°C` 主動解鎖，30.0～30.5°C 保持現狀避免抖動。
- LINE 通知檢查：本次只調整 21A 兒童鎖控制 service，未新增或修改 persistent notification / LINE 發送路徑，未出現 `notify.line_*` 或直接 LINE 呼叫；既有耗材一鍵測試 LINE 路徑仍符合 SOP-10。

- `21A_客廳電風扇整合控制AI` 功能版升級至 `V3.2.0`：移除開燈連動、加入 Kenny 主控制區動態兒童鎖、夏季曲線上移 2.3°C，非夏季減成改 -10% 並放開最低限制。
- `22頂樓電風扇自動化AI` 功能版升級至 `V3.3.0`：日間曲線門檻全數上調 0.2°C，睡眠降速改用 `input_boolean.sleep_silent_active`，睡眠/非夏季減成擴大為 -10%。
- 新增 `08-8B廁所感應燈AI (V3.0.0)`：廁所感應燈 AI 化，支援 1 分鐘無人關燈、長按事件切換手動關閉模式與 4/2 次閃爍回饋；舊 `automations.yaml` 廁所感應燈已移除。
- `00-2C耗材更換AI通知` 功能版升級至 `V3.1.0`：電量監控清單移除舊 Aqara 魔方，加入廁所人體感應器與新客廳 Aqara 魔方，並新增耗材電量一鍵測試報告。
- `08-7A自動晚安情境AI` 功能版升級至 `V3.1.0`：晚安時段延長至 05:00，二樓無人防抖提高至 90 秒，並加入 Location Helper 安全重檢取消機制。
- `100B自動離家AI` 功能版升級至 `V3.4.0`：離家判斷全面改用 `sensor.at_home_XXX_location` 中文狀態，所有家庭成員「離家」滿 4 分 10 秒才觸發。
- `104-2車牌辨識AI` 修補版升級至 `V3.1.1`：車牌/設備代號 `舊家用車牌` 全域更名為 `EBH8030`，Webhook ID 與通知文字同步。
- Helper 套件功能版升級至 `V3.17`：新增廁所手動關閉模式、耗材測試按鈕、兩個最低電量記錄 helper、Kenny iPad 中文 Location helper，並記錄車牌更名。
- Location 架構字典：`sensor.at_home_XXX_location` 使用中文位置狀態（`客廳`、`廚房`、`廁所`、`車庫`、`離家`、`離家確認中` 等），`binary_sensor.at_home_XXX` 維持在家布林狀態，供未來 AI 情境防抖與安全閘使用。
- LINE 通知檢查：本次新增的耗材一鍵測試 LINE 路徑使用 `script.send_line_to_user`、一般分級開關、耗材額外開關與 user_id 有效性檢查；檢查不通過時建立 persistent notification 記錄未發送原因，符合 SOP-10。

## 本次調整（2026-06-03 Debug 通知開關與車牌開門通知）
- `106網關系統AI` 功能版升級至 `V3.3.0`：新增 `input_boolean.gateway_debug_notify`，將解除歸位、唯一情境同步與無情境歸位等清理型永久通知改為 Debug 開啟時才發送；異常攔截緊急 LINE 維持原有 `script.send_line_to_user`、緊急分級開關與 user_id 防呆，Debug 不新增 LINE 路徑。
- `104-2車牌辨識AI` 功能版升級至 `V3.1.1`：沿用 `input_boolean.lpr_debug_notify` 控管預備/取消類永久通知，將「🙂（預備）條件式關門：不關」改為 Debug 開啟才通知；新增 `input_boolean.lpr_open_notify_enable` 控管實際 LPR 自動開門永久通知，實際自動關門仍保留永久通知。
- Helper 套件功能版升級至 `V3.16`：新增網關 Debug 通知開關與 LPR 車牌開門通知開關。
- SOP 更新：新增 Debug Helper / 清理型永久通知規範，並補充 Debug 不得把原本未送 LINE 的通知升級成 LINE；LINE 通知檢查確認本次未新增任何 `notify.line_*` 或 LPR LINE 路徑，106 既有 LINE 仍符合 SOP-10。

## 本次調整（2026-06-01 網關防抖與頂樓熟睡手動鎖）
- `106網關系統AI` 功能版升級至 `V3.2.0`：Actions 最前方新增 1 秒 Debounce，並將 Aqara 情境數量、情境標籤與唯一情境名稱移至 delay 後的 action variables 即時求值，避免離家/在家開關互搶時使用觸發 0 秒舊狀態。
- `08-5F頂樓自動上下樓情境AI` 功能版升級至 `V3.4.0`：新增 `input_boolean.sleep_silent_active` 熟睡手動鎖；Webhook、AP、攝影機與尾隨寬限的所有上樓成立路徑均需 `not sleep_silent_active`，自動下樓與 AI 離家複檢成立時會自動復歸該 helper。
- Helper 套件升級至 `V3.15`：新增 `input_boolean.sleep_silent_active`，供手機/情境手動維持熟睡狀態。
- LINE 通知檢查：本次未新增或修改 LINE 發送流程；`106網關系統AI` 既有緊急 LINE 仍維持 `script.send_line_to_user`、緊急分級開關、user_id 防呆與未發送 fallback，未新增直接 `notify.line_*` 呼叫，符合 SOP-10。

## 本次調整（2026-05-31 頂樓 Webhook 靜默與樓梯燈救援）
- `08-5F頂樓自動上下樓情境AI` 修補版升級至 `V3.3.2`：將睡眠靜默窗納入 Webhook 跨線判定前置條件，深夜熟睡時間完全忽略三條跨線 Webhook 訊號；原本 AP/攝影機流程與離家事件判斷維持不變。
- `08-5C頂樓樓梯感應燈AI` 功能版升級至 `V3.4.5`：主流程 Webhook 補燈同步納入睡眠靜默窗並避免 Webhook 觸發落入原本攝影機分支；自動關閉 AI 改為 Conditions 僅保留「綜合/原本模式 + 主流程 180 秒內點亮」安全閥，Actions 分流為 A 軌跡完好秒關與 B 預設 22 秒攝影機動態清除救援流，並保留坎燈防誤關複檢。
- LINE 通知檢查：本次未新增或修改 LINE 發送流程，未出現直接 `notify.line_*` 呼叫；SOP-10 無需新增 payload，且既有 `script.send_line_to_user` 規範未受影響。

## 本次調整（2026-05-30 頂樓 Webhook、保全系統、晚安情境、Tesla 充電與樓梯燈綜合優化）
- `08-7A自動晚安情境AI` 修補版升級至 `V3.1.0`：恢復 21:00 `night_check` 觸發，避免二樓在 21:00 前已無人時，因沒有狀態轉換而漏跑晚安情境；保留 30 秒無人等待與取消執行訊息通知。
- `08-5C頂樓樓梯感應燈AI` 修補版升級至 `V3.4.1`：精簡輔助關燈條件，移除被 `elapsed >= 2.5` 覆蓋的 `elapsed > 10` 冗餘判斷，邏輯行為不變。
- LINE 通知檢查：本次只調整 08-7A 觸發補洞與 08-5C 條件可讀性，未新增或修改 LINE 發送流程，未出現直接 `notify.line_*` 或繞過 `script.send_line_to_user` 的呼叫；SOP-10 無需新增 payload。

- `107Tesla充電器狀態與通知AI` 修補版升級至 `V3.2.2`：充電完成通知於用電量上方新增「充電用時 X時X分鐘」；一般 LINE 仍使用 `script.send_line_to_user`，並保留一般分級開關、Tesla 額外 LINE 開關與 user_id 有效性檢查，不通過時留下 `persistent_notification` 未發送原因，符合 SOP-10。
- `106網關系統AI` 修補版升級至 `V3.1.1`：HA 重開機觸發時只執行情境/網關同步，不發送 persistent notification 或 LINE；非 HA 重啟的異常攔截 LINE 仍走 `script.send_line_to_user` 並保留緊急分級開關、user_id 防呆與未發送 fallback，符合 SOP-10。

- `08-5C頂樓樓梯感應燈AI` 功能版升級至 `V3.4.0`：輔助關燈改依主流程最近來源分流；書房線/樓梯線直接放行，臥室線/攝影機 2.5 秒內攔截、2.5～10 秒放行，超過 10 秒一律放行。
- `08-7A自動晚安情境AI` 修補版升級至 `V3.0.2`：移除 night_check 定時觸發，二樓無人等待改為 30 秒，並取消執行訊息通知。
- LINE 通知檢查：本次兩份自動化皆未新增或修改 LINE 發送；08-7A 反而移除執行訊息通知，因此 SOP-10 無需新增 payload，且不會出現繞過 `script.send_line_to_user` 的 LINE 呼叫。

- `107Tesla充電器狀態與通知AI` 升級至 `V3.2.1`：修補版。插槍後若直接進入 `charging` / `charging_reduced`，`charge_done` 的當次已充電記憶重設流程會排除充電中狀態，避免 `input_boolean.tesla_charger_session_charged` 先開啟又瞬間關閉；LINE 發送維持 `script.send_line_to_user`，補齊 user_id 有效性檢查、一般/重要分級開關與 Tesla 額外開關判斷，以及未發送原因 `persistent_notification` fallback，符合 SOP-10。

- `08-5C頂樓樓梯感應燈AI` 升級至 `V3.3.4`：修正輔助關燈 8～180 秒防呆取值方式，改從主流程與備援舊 ID 的 `last_triggered` 中取最新時間，避免 `or` 只取第一個非空時間而忽略近期備援點燈紀錄；本次未新增或修改 LINE 發送流程，SOP-10 不適用但已確認 08-5C 無直接 `notify.line_*` 呼叫。

- `08-5C頂樓樓梯感應燈AI` 升級至 `V3.3.3`：重新啟用輔助關燈時間差防呆，主流程點燈後 8 秒內禁止書房左側感應器觸發輔助關燈，避免剛出房間關門或路過造成樓梯燈誤關；本次未新增或修改 LINE 發送流程，SOP-10 不適用但已確認無直接 `notify.line_*` 呼叫。

- Helper 套件修補版升級至 `V3.14.1`：新增 `binary_sensor.che_ku_wa_fi_gan_ying_zong_he_pan_duan` 與 `binary_sensor.er_lou_ping_mu_gan_ying_zong_he_pan_duan`，沿用 AtHome AP MAC 區域判斷邏輯，補齊 104-3 與 08-7A 依賴實體。
- `104-3鐵門判斷未關提醒及作動AI` 升級至 `V3.3.1`：同步 Helper 相容版本，LINE 標題補版本字串，並明確記錄分級開關關閉或 user_id 無效時的未發送原因，符合 SOP-10。
- `08-7A自動晚安情境AI` 升級至 `V3.0.1`：同步 Helper 相容版本，確認二樓無人判斷 helper 已由 Helper 套件建立。

- `106網關系統AI` 升級至 `V3.1`：正式改名並接管舊版 106 網關同步邏輯，移除舊自動化 ID `1690898378439`，以異常攔截 / 常規同步 / 解除歸位 / 無情境歸位分流避免 Race Condition，LINE 緊急通知依 SOP-10 走 `script.send_line_to_user` 並保留未發送 fallback。
- 新增 `08-7A自動晚安情境AI (V3.0)`：於 21:00 後或 03:00 前，二樓 AP/人員綜合判定無人且晚安情境尚未啟用時自動執行晚安情境。
- `104-3鐵門判斷未關提醒及作動AI` 升級至 `V3.3`：自動關門前新增車庫 AP 人員綜合判定，偵測有人時取消關門且不影響逾時未關提醒；車庫主燈變化排除 unknown/unavailable 抖動，AP 攔截補 LINE 結果通知。
- `08-5C頂樓樓梯感應燈AI` 升級至 `V3.3.2`：攝影機防呆冷卻由 15 秒縮短至 10 秒，燈具實體狀態防呆由 5 秒縮短至 2 秒。

- `08-5A` / `08-5C` / `08-5F` / `08-5G` 修補版升級至 `V3.3.1`：補強手動執行時 `trigger` 未定義防呆，修正 08-5F 下樓 3 分鐘保護窗後 AP 複檢改用即時狀態，並修復 08-5A LINE user_id 為 unknown 時 fallback 失效。

- `08-5A五樓保全系統AI` 升級至 `V3.3`：威脅判斷改為只使用 `5fbedroomline` / `5fstudyroomline` / `5fstairsline` 的 Webhook 時間鏈，避免原感應器造成保全誤報。
- `08-5C` / `08-5F` / `08-5G` 升級至 `V3.3`：新增 `input_select.topfloor_webhook_mode` 統一模式選擇，可切換「綜合模式」（Webhook + 原本）、「Webhook模式」（只用 Webhook）、「原本模式」（回到原本判斷）。
- Helper 套件功能版升級至 `V3.14`：新增 `input_select.topfloor_webhook_mode` 供頂樓 Webhook 判斷模式統一切換。

- `08-5C頂樓樓梯感應燈AI` 升級至 `V3.2`：新增三條跨線 Webhook 補燈與樓梯提前亮燈，房門/書房門補燈直接繞過冷卻防呆並以 `mode: restart` 刷新 2 分 30 秒倒數。
- `08-5F頂樓自動上下樓情境AI` 升級至 `V3.2`：完整保留原攝影機、AP、光源、保護窗與 Debug 判定流程，額外新增跨線時間鏈作為上/下樓秒級加速選項。
- `08-5G書房燈感應AI` 升級至 `V3.2`：完整保留原實體動態感應、AP 與攝影機延長判定，額外新增進書房秒開燈、靜坐防熄滅攔截、離開書房回房秒關與下樓 3 分鐘守候模式。
- 新增 `08-5A五樓保全系統AI (V3.2)`：將 `configuration/automations.yaml` 內原兩個 `08-5A 五樓保全系統`（含 Auto Beta）與 Webhook 加速補強獨立拆分至 AI 管理檔案，原手動/自動保全邏輯保留。
- Helper 套件功能版升級至 `V3.13`：新增五樓跨線最後觸發時間、書房進出推理時間與五樓保全手動解除開關；LINE 重要通知沿用 `input_boolean.notify_line_important_enable`，Kenny 在家判斷沿用既有 `binary_sensor.at_home_kenny`。

## 本次調整（2026-05-29）
- `107Tesla充電器狀態與通知AI` 升級至 `V3.2.0`：充電完成改以 charging/charging_reduced 離開至未連接或等待/準備狀態判斷，並結合當次插槍已充電記憶避免午夜與 6 小時未充電誤報。
- Helper 套件升級至 `V3.12.2`：新增 `input_boolean.tesla_charger_session_charged`，記錄當次插槍期間是否已開始充電。

## 本次調整（2026-05-28）
- `00-2C耗材更換AI通知` 升級至 `V3.1.0`：修復濾芯壽命重複通知問題（避免 unknown/unavailable 抖動），並在推播中明確標示為「空氣清淨機濾芯壽命」。
- `107Tesla充電器狀態與通知AI` 升級至 `V3.1.4`：修復充電狀態因為 unknown 而導致的多次重複開始通知與完成時間錯誤；移除冗餘的額外系統通知，使 HA 通知與 LINE 通知數量與資訊保持一致。
- `00-01系統回應穩定自動化AI` 維持 `V3.0.2`：確認週期重啟維持 `hassio.host_reboot` 全機重啟，而非單純重載。
- Helper 套件：新增 `input_datetime.tesla_charger_start_time` 供 107Tesla 精準記錄開始時間。

## 本次調整（2026-05-23）
- `107Tesla充電器狀態與通知AI` 升級至 `V3.1.3`：開始通知調整為非充電狀態進入 charging/charging_reduced 即通知，移除對來源狀態過度限制；6 小時未充電維持待充狀態判斷；重要 LINE 通知標題統一含版本並新增測試通知按鈕。
- Helper 套件升級至 `V3.12.1`：新增 `input_button.tesla_charger_notify_test` 供 Tesla 充電通知測試。
- `107Tesla充電器狀態與通知AI` 升級至 `V3.1.2`：開始通知改為僅在 idle/未連接→charging(Tesla) 或 charging_reduced(Luxgen) 觸發；完成通知僅在 charging*→未連接/完成 觸發；移除車種互轉觸發並修正 6 小時未充電誤報。
- `107Tesla充電器狀態與通知AI` 升級至 `V3.1.1`：修正 Tesla/Luxgen 互轉時開始/完成通知邏輯，並將「連接 6 小時未充電」限制在待充且無充電能量時才通知，避免誤報。
- `00-01系統回應穩定自動化AI` 升級至 `V3.0.2`：固定主機重啟改為獨立時刻觸發，避免受小燕/攝影機看門狗重載影響重新計時。
- `107Tesla充電器狀態與通知AI` 升級至 `V3.1.0`：通知格式統一為分段多訊息（含版本、emoji、換行），並補上 `kWh（度）` 單位。
- `00-2C耗材更換AI通知` 升級至 `V3.0.2`：修復 unknown/浮動造成重複電量提醒，LINE 發送方式統一為 `script.send_line_to_user`。
- Helper 套件升級至 `V3.12.0`：AtHome location 新增 unknown 2 分鐘緩衝，先顯示「離家確認中」再切換「離家」。
- 同次更新增補（版本號不變）：`00-01` 固定重啟時刻改為可調整兩個 helper 時間；`00-2C` 改為各裝置最低電量記錄（需 >=90% 才重設）；AtHome unknown 超過 10 分鐘顯示「異常」。
- 同次更新增補（版本號不變）：新增 SOP-10「LINE 發送可靠性防呆」，明確規範 `script.send_line_to_user`、payload 格式與未發送 fallback 記錄。
- 同次更新增補（版本號不變）：修正 `00-2C` 電池更換判斷，新增「較最低值回升 30% 以上視為更換」重設條件，並改為 `automation_version` 動態帶入標題。

## 本次調整（2026-05-18）
- `107Tesla充電器狀態與通知AI` 升級至 `V3.0.5`：00:02 僅在「準備充電/等待汽車」通知；充電完成狀態不通知。
- `107Tesla充電器狀態與通知AI` 升級至 `V3.0.4`：修正 `session_energy` 不會即時歸零問題，00:02 改以「今日 00:00 後是否有充電能量更新」判斷。
- `107Tesla充電器狀態與通知AI` 升級至 `V3.0.3`：恢復 00:02 未充電提醒，但僅在尚無充電完成紀錄（session_energy=0）時通知，避免充電完成後誤報。
- `107Tesla充電器狀態與通知AI` 升級至 `V3.0.2`：移除 00:02 未充電提醒避免充電完成後誤報，並新增 booting/ready/negotiating/error 未充電狀態（error 立即重要通知）。

## 本次調整（2026-05-17）
- `107Tesla充電器狀態與通知AI` 升級至 `V3.0.1`：充電完成但用電量為 0 不通知，LINE 改走 `script.send_line_to_user` 以避免 notify_line DNS 錯誤中斷。
- 新增 `00-2C耗材更換AI通知 (V3.0.1)`：整合空氣清淨機濾芯與多裝置電量分級通知，含定期摘要。
- `00-2A更新紀錄推播AI` 升級至 `V3.3`：新增手動輸入更新說明欄位並附加於推播。
- `00-2BLINE推播AI` 升級至 `V3.3`：低額度預警改為僅 Bot0，例行摘要改每月 1 日與 15 日。
- Helper 套件修補版升級至 `V3.11.1`：新增 `input_datetime.supply_battery_last_report_time` 供 00-2C 定期摘要獨立計時。

- 新增 `107Tesla充電器狀態與通知AI (V3.0)`：加入 Tesla/Luxgen 充電開始與完成通知、00:02 與連接 6 小時未充電的重要提醒，並整合系統通知與 LINE 分級推播。
- Helper 套件功能版升級至 `V3.10`：新增 Tesla 充電器 HomeKit helper（充電樁狀態 / Luxgen充電 / Tesla充電）與 Tesla 充電通知額外開關。

- Helper 套件修補版升級至 `V3.9.5`：AtHome AP MAC 感測器在離家時由 `unknown` 改為 `離家`，並同步讓位置感測器顯示 `離家`。
- `00-01系統回應穩定自動化AI` 修補版升級至 `V3.0.1`：補上完整 logbook（含主機重啟/小燕重載/Unifi Protect 監測結果）、恢復小燕網關看門狗，並移除依賴 initial 的 helper 設計。
- AtHome helpers 已整合至 `packages/helper.yaml`，不再需要獨立 `packages/AtHome.yaml`。
- 新增 `00-01系統回應穩定自動化AI (V3.0.1)`：合併原 `00-1` 與 `00-1B`，並加入 AtHome/鐵門觸發後 1 小時無相機狀態更新即重載 Unifi Protect integration 的看門狗。
- 原 `configuration/automations.yaml` 中 `00-1`、`00-1B` 已移除，改由 AI managed 檔案接管。

## 本次調整（2026-04-18）
- Helper 套件修補版升級至 `V3.9.4`：修復 `sensor.ai_li_jia_ban_ben_template` 被 `homeassistant.update_entity` 強制更新時觸發 `NotImplementedError`；`AI離家版本同步器` 升級為 `v3.2` 並移除該強制更新動作，改由 trigger-based template 自然更新。
- Helper 套件修補版升級至 `V3.9.3`：補上遺失的 `sensor.ai_li_jia_ban_ben_template` template 宣告，修復 `AI離家版本同步器` 強制更新時的 `Entity ... not found` 警告；同步將 `AI離家版本同步器` 升級為 `v3.1` 並新增 `variables.automation_version` 以符合 SOP。

## 本次調整（2026-04-10）
- Helper 套件修補版升級至 `V3.9.2`：優化版本快照基準模板 `current_versions` 的初始化，改為直接使用 `registry_versions` mapping，移除迴圈逐筆複製以降低模板計算成本。
- `22頂樓電風扇自動化AI` 修補版升級至 `V3.3.0`：修復 `t_eff` 在感測器暫時失效時（`none/unavailable`）造成 `float` 轉型錯誤，補強 `t_eff_valid` 判斷並加入安全預設值，避免自動化中斷。
- Helper 套件修補版升級至 `V3.9.1`：將版本比對模板中的 `dict.update()` 全數改為安全的 `dict(...)` 重新指派寫法，修復新版 Jinja2 的 `SecurityError` 限制。
- `08-5C頂樓樓梯感應燈AI` 修補版升級至 `V3.0.1`：主流程防呆由 8 秒調整為 15 秒，降低關燈後感測延遲造成誤重開。
- `08-5H頂樓深夜熟睡情境AI` 修補版升級至 `V3.0.1`：改為下樓情境執行後 1 分鐘檢查床頭燈（`light.yeelink_bslamp2_4329_light`）是否關閉；若失敗自動重跑一次下樓流程，僅在確認成功後才恢復風扇狀態。
- `100B自動離家AI` 修補版升級至 `V3.4.0`：LINE 通知標題統一移除「100B」編號顯示，並改以 `automation_version` 動態帶入版本，避免版本號未同步更新。
- 新增 SOP-8：後續每個獨立 `*AI.yaml` 檔案頂部更新紀錄格式需參照 `100B自動離家AI.yaml`。
- 新增 SOP-9：依「功能版 / 修補版」判斷版本進位，明確區分 `V3.4` 與 `V3.3.1` 類型升版。

## 本次調整（2026-03）
- 05 系列中 `05B/05C/05D` 已拆分為 AI 管理檔案（`configuration/Automations/*AI.yaml`），`05A` 保留於 `configuration/automations.yaml` 手動流程。
- 地震遠端腳本 `script.99999999999999` 已拆分至 `configuration/Scripts/地震預警系統遠端AI.yaml`，並由 `configuration/configuration.yaml` 新增 AI script include 載入。

- 版本總表更名為 `configuration/AI_VERSION_REGISTRY.md`，改為 Automation/Script 共用維護。
- 05B/05C/05D 緊急模式 AI 自動化統一升級為 `V3.0`，並同步更新 ID：`ai_05b_emergency_mode_notify_v3` / `ai_05c_emergency_button_auto_reset_v3` / `ai_05d_emergency_virtual_button_bridge_v3`。
- 地震遠端 Script AI（`script.99999999999999`）版本升級為 `V3.3`：震度解析改為正則擷取數字，`5- / 5+ / 6- / 6+ / 7` 均可正確判定分級。
- 已全域檢查 05B-05D 與地震 Script 的 ID/實體引用，未發現殘留舊 ID 參照。
- Helper 相容性檢查完成：本次流程依賴的 `notify_line_*` 與 `input_text.line_eew_remote_*` 已於 `packages/helper.yaml` 定義，維持 `Helpers V3.5`。

- 00-2A更新紀錄推播AI 版本演進：`V1.0`（建立每日 18:00 更新推播）→ `V3.0`（變更才推播）→ `V3.1`（改為 key-based 版本快照比對，避免元件順序異動造成誤判）→ `V3.2`（改為動態掃描版本 + trigger-based template snapshot，並修正 event JSON 型別保存）。

- 08-5C 頂樓樓梯感應燈（含自動關閉）已由 `configuration/automations.yaml` 拆分為 `configuration/Automations/08-5C頂樓樓梯感應燈AI.yaml`，並改用標準 ID：`ai_08_5c_topfloor_stairs_motion_light` / `ai_08_5c_topfloor_stairs_motion_light_auto_off`；已同步修正 `1747324079989` 的跨檔 automation 參照。
- 104-2 車牌辨識AI 由 `V3.0 (RC2)` 轉為正式 `V3.0`，車輛駛出安全緩衝由 90 秒調整為 45 秒。



- 08-5C頂樓樓梯感應燈AI 維持 `V3.0`：同次改版內完成左側感應關燈邏輯優化（精簡流程並避免分支衝突造成漏關燈），並在主流程新增 8 秒防呆避免關燈後攝影機延遲訊號立刻重開。

- 22頂樓電風扇自動化AI 升級至 `V3.2`：
  - 修正「手動開啟」會強制清除 `input_boolean.ding_lou_fan_cold_off_memory`，避免後續誤觸回溫再開。
  - 修正「手動關機」改為不受溫度限制；HomeKit 手動操作亦視為手動，但可透過系統保護窗排除情境腳本造成的關機。
  - 新增手動調速防護罩（頂樓/客廳），人為調速後跳過 AI 自動調速，並於風扇下次開機時自動解除。
- 新增 `08-5H頂樓深夜熟睡情境AI (V3.0)`：平日 `03:00`、假日 `05:00` 自動執行下樓情境，並在 HomeKit 外部關閉風扇時做風扇救援，維持 AI 溫控軌道。
- `configuration/automations.yaml` 已移除過時 UI 自動化 `12客廳電視自動化` 與 `13遙控器轉台`，並備份至 `deprecated_automations_backup/12_13_legacy_tv_remote_automations.yaml`。
- Helper 相容性檢查完成：本次新增頂樓/客廳手動調速防護罩 helper，`packages/helper.yaml` 版本同步升級至 `V3.6`。
- 100B自動離家AI 升級至 `V3.3`：維持切換成功後續行完整通知，並在完整通知中新增「本次已自動切換為離家情境（切換成功）」提示（僅原先非離家且切換成功時顯示）。
- 新增 `100C3客廳門鎖電量下降時間紀錄AI (V3.0)`：僅在門鎖電量有效下降時寫入 `input_datetime.doorlock_batt_last_drop_time`。
- 100C2客廳門鎖電量分級通知AI 升級至 `V3.1`：換電池校正時同步重設 `input_datetime.doorlock_batt_last_drop_time`，避免跨循環舊時間戳導致剩餘天數短暫顯示 0。
- Helper 升級至 `V3.7`：新增 `input_datetime.doorlock_batt_last_drop_time`，並修正剩餘天數估算改採 helper 時間戳，避免 HA 重啟重置 `last_changed` 造成天數反彈。

- 21A_客廳電風扇整合控制AI 升級至 `V3.2.0`：導入手動調速防護罩（下次開機解除）、manual actor 判斷與 null-safe 條件，避免 AI 與手動調速互搶。
- 廣播設備清理（2026-04）：已移除 `media_player.sony_bravia_tv` 相關音量/切源/狀態判斷流程，避免已下線設備造成自動化錯誤。
- 廣播設備清理延伸修正（2026-04-08）：05B / 08-6 / 21B 與地震遠端 Script 移除已下線 TV remote 實體引用（`61eaa5fb8386221ba077bcb884e74573`），避免 `Unknown entity` 導致自動化與腳本設定失敗；版本升級為 05B V3.1、08-6 V3.1、21B V3.1、EQ Script V3.4。
- 後續廣播更新約定：原 Sony TV 控制位置已統一改以 `# TVSPEAKERTODO:` 註記；未來導入新設備時，優先搜尋 `TVSPEAKERTODO` 後補上新設備音量與播放指令即可。

- Google Home 情境觸發橋接（2026-04）：新增 `100C_GoogleHome情境虛擬按鈕橋接AI`，以 `input_boolean.google_scene_*` 觸發 `100/101/102/103` 情境自動化，並在觸發後自動復位。
- Helper 升級至 `V3.9`：新增 Google Home 情境虛擬按鈕 helpers（早安/晚安/到家/出門）。

## 離家通知漏發修正（100B自動離家AI V4.2.3，2026-11-03）
- 11-03 08:00 離家情境由 HomeKit 先開啟，08:08 最後一人才離家，08:12 觸發時被 V4.2.0「離家情境已開超過 3 分鐘不重發」擋掉，離家通知與門鎖／鐵門檢查都沒發。
- 改成以 `input_boolean.leave_notice_sent`（這一輪是否已發過）判斷；有人回家滿 1 分鐘清除（`packages/v44_leave_notice.yaml`、100B 內新增清除自動化）。

## LINE 小標題卡片 400 修正與兩則資訊通知停發（2026-11-03）
- `custom_templates/notify_body.jinja`：小標題（【系統版本】等）文字元件帶了 LINE 不支援的 `paddingStart`，LINE 回 400，含小標題的卡片（11-03 18:00 更新紀錄推播）整則送不出去；已移除。
- 100A自動啟動到家早安情境AI V4.3.6：自動啟動情境不再發 HA 資訊通知。
- 情境檢查AI V4.1.7：首次未到位、補救成功不再發 HA 資訊通知（補救失敗仍發重要級）。

## 電視無回應通知改只發 HA（09C電視待機喚醒AI V4.2.5，2026-11-04）
- 喚醒後仍連不上的「電視無回應」通知不再發 LINE，只留 HA 通知（line: false）。

## 「電視無回應」通知改卡片（notify_body.jinja，2026-11-04）
- LINE 與 HA 通知都改成橘色「請注意」卡片：已執行、目前狀態、後續、請確認的事。其他通知卡片尚未改。
- 09C電視待機喚醒AI V4.2.6（2026-11-04）：紅外線喚醒後等電視連線的時間 100 秒 → 5 分鐘
- 車庫自動關門 garage_close_confirmed V1.0.1（packages/v42_garage_cars.yaml V4.3.13，2026-11-05）：開啟不到 90 秒改為等滿 90 秒再判斷（原本直接放棄，鐵門多開約 11 分鐘）
- 104-3鐵門判斷未關提醒及作動AI V4.3.2＋104-3B車庫主燈人為開關記錄AI V4.3.2（2026-11-05）：觀察期的主燈變化只算人為開關；自動化／腳本開燈不取消自動關門
- notify_body.jinja V4.3.12（2026-11-06）：新增 LINE 專屬現代化卡片：自動離家（綠／紅）、鐵門未關（紅）、鐵門自動關門結果（提前關閉／已自動關閉／已取消）；104-3 提醒備註改為「手動開關車庫主燈」
- 104-2車輛動態辨識系統AI V4.3.0-beta 7（2026-11-06）：自動關門不再要求離家情境（Arm Away），車已駛出、車庫無人車動靜且淨空確認通過就關
- notify_body.jinja V4.3.13（2026-11-06）：LINE 專屬卡片第二批：五樓保全、離家保全、疑似入侵、門鎖電量分級／換電池、網關情境衝突、充電器異常、大門門鈴、電風扇連線異常、LINE Bot 額度、濾芯／耗材電量、空氣品質、一氧化碳、環境異常讀數、情境檢查、鐵門重試未關、地震詳情；自動離家補網關失敗與狀態中文化；修正「仍未開始充電」誤用開始充電卡片；修正氣象提醒列空字串 text
- notify_body.jinja V4.3.14（2026-11-06）：LINE 卡片版面不換行：充電完成（用電量／用時／車輛／開始／結束分格）、自動離家標題與膠囊、門鎖款式獨立一行、戶外狀況拆成五格
- 情境檢查AI V4.1.8（2026-11-06）：離家情境補救後仍未到位只發 HA 通知、不發 LINE
- 107Tesla充電器狀態與通知AI V4.3.1（2026-11-06）：開始充電通知的車名等車輛鎖定確認（最多 90 秒）再取，修正 Tesla 被通知成 Luxgen
- 08-5J頂樓動線推理AI V4.3.4-beta 4／08-5C頂樓樓梯感應燈AI V4.1.6／08-5G書房燈感應AI V4.1.6（2026-11-06）：書房走回臥室不再被判成下樓開始；樓梯燈攝影機防呆改看動線事件；新增書房燈離開佐證關燈、感應器失聯檢查（左側 PIR 11-02 起故障）
- v42_garage_cars.yaml V4.3.15／garage_car_watch.py V4.2.6（2026-11-06）：快照檔超過 90 秒沒更新就不分析；曝光劇變時空位不立刻變成有車
- moenv_fetch.py V4.1.7（2026-11-06）：環境部 aqf_p_01 於 2026-11-10 新增 timeperiod 欄位（全日／上午／下午）、預報改 4 天，預報固定挑「全日」，上午／下午另存 am／pm
- 104-1車庫鐵門感應燈AI V4.3.5（2026-11-06）：104-1B 手動關燈冷卻忽略 unavailable／unknown→off（小燕網關每 2 小時重載造成的假手動關燈）
- notify_body.jinja V4.3.15（2026-11-06）：LINE 專屬卡片第三批：二樓門鎖虛掩、鐵門連線不穩、05A 緊急模式（舊版）、伺服器維護預告、通知測試、手動通知
- 22頂樓電風扇自動化AI V4.1.6（2026-11-07）：晚安情境開著也套用睡眠降速（-10%）
- v42_garage_cars.yaml V4.3.16／garage_turn_signal.py（2026-11-07）：方向燈自動開門加「等人上車」：短片裡車外還有人（模型信心 ≥ 0.6，排除隔著車窗看到、坐在車裡的人）或 4 秒內剛看到人就先不開，等人都上車、下一段短片仍偵測到方向燈才開；新增 script.garage_board_check、input_boolean.garage_turn_wait_board_enable、input_datetime.garage_board_seen_last
- 08-5C頂樓樓梯感應燈AI V4.1.7／v43_topfloor_cam_ai.yaml V4.3.10／topfloor_track.py --presence（2026-11-07）：自動關樓梯燈前用攝影機畫面模型確認，畫面還有人就等人消失才關（最多 5 分鐘）；新增 script.topfloor_stairs_wait_clear、input_boolean.topfloor_stairs_off_cam_hold_enable
- garage_car_watch.py V4.2.7（2026-11-07）：車牌依位置重新判定屬於哪個車位（車身框下半部、不在左右最邊緣），不再用 add-on 的歸屬；只有一邊讀到車牌而兩邊認成同一輛時，另一邊改成另一輛家用車。修正前位 Luxgen／後位 Tesla 時，Luxgen 車牌被算給後位、兩台對調
- 104-1車庫鐵門感應燈AI V4.3.6（2026-11-07）：樓梯感應器提早關燈等待 30→60 秒，3 分鐘內有人按過樓梯燈／車庫主燈按鈕就不提早關（11-07 14:31 下樓時人還在樓梯上燈被關）
- Garage Vision 車位模型 occ_model v3（2026-11-07）：加入 10/31～11/07 車庫影片 3,868 張重新訓練（依日期留一：後位困難樣本 11→14/14、很有把握比例 94.8→98.4%，前位判錯 2→1），已換上 add-on /data；頂樓去向模型用新影片 173 段評估後維持現行；訓練紀錄 scripts/dev_tools/TRAINING_LOG.md
- 22頂樓電風扇自動化AI V4.1.7（2026-11-07）：HomePod 溫濕度「多久沒更新」改看 last_reported（濕度數值 2 小時沒變被當成失效、溫控凍結，19:50 上樓沒自動開風扇）；情境（上樓／下樓、離家、晚安）開關後 20 秒內經 HomeKit 的風扇開關不算人為（下樓情境關風扇被當成手動關機、啟用 3 小時防護）
- topfloor_track.py V4.3.11（2026-11-07）：去向學習式分類採用門檻 0.70／0.30 → 0.60／0.40（261 段重播：判對 217→221、判錯 20→18）
- Garage Vision 身分樣板補學（2026-11-07）：用 10/31～11/07 車牌證實的畫面補學 16 張（前位 Luxgen 開後車廂／昏暗、後位 Luxgen 車頭朝內、前／後位 Tesla），依日期留一判錯 8→1、後位 Luxgen 判對 3→84；樣板庫 57→73（add-on /data，備份 gallery_backup_20261107.json）
- 07空氣清淨機整合AI V4.3.0（2026-11-08）：二樓大門開著不浪費——一般情況不自動開（通知改說關門後會啟動）、運轉中門開 3 分鐘先關（手動開的、PM2.5 嚴重不關）、關門 1 分鐘空氣仍不好自動恢復；嚴重／非常嚴重照樣啟動並提醒關門。新增 input_boolean.air_door_pause_enable
- **AI 4.3.5 發布（2026-11-08）**：自 V4.3.3（2026-11-01）起的更新統整。①車輛動態辨識系統 AI 轉正式版：方向燈開門時畫面還有人先不開、等上車後再開；前後車位身分校正（前位 Luxgen、後位 Tesla 的對調）；車位判斷模型 v3、身分樣板補學（相簿 57→73）。②LINE 現代化卡片（保全、入侵、門鎖虛掩、鐵門、充電器、門鈴、空氣、地震詳情、維護預告、手動通知等）。③頂樓：上樓自動開電風扇修正（濕度資料新鮮度判斷）、晚安情境風扇降速、樓梯燈自動關燈前畫面有人就等人消失、書房／樓梯燈感應改善。④車庫：樓梯口下樓時不再被提早關燈、自動關門流程修正（104-2／104-3）。⑤空氣清淨機整合 AI V4.3.0：二樓大門開著不自動開、運轉中門開 3 分鐘先關、關門後恢復。⑥自動化管理面板分類整理，「其他」分頁清空。Release：https://github.com/kennychiang1105/HomeAssistant_Automation/releases/tag/V4.3.5
- **Kiosk「自動化管理」頁＋面板「返回 3D 介面」按鈕（2026-11-08，`scripts/gen_kiosk_panel_manifest.py`、`scripts/generate_automation_panel.py`、kiosk `server.py`／`panel_page.html`）**：①HA「自動化管理」面板每個分頁最上方新增「返回 3D 介面」快捷按鈕（導向 `/lovelace-smart/home`）。②牆上 Kiosk（family.kteam.tw:8130）新增「自動化管理」頁（`/panel`），分頁、分組與名稱完全來自面板：`generate_automation_panel.py` 產生面板後會呼叫 `gen_kiosk_panel_manifest.py` 輸出 `www/automation-panel.json`，Kiosk 後端從 HA 讀這份清單，所以面板怎麼分 Kiosk 就怎麼分。③內網外網都要輸入面板密碼（`KIOSK_PANEL_PASS_HASHES`，用 `mkpass.py panel` 產生，可多組；沒設定時 `/panel` 一律拒絕）：密碼雜湊、連錯 5 次鎖 15 分鐘、通過後發 12 小時 `psess` cookie（不提供記住裝置）。④操作限制：只有清單內的實體可操作，且只限自動化／輸入開關／數值／選項／文字／日期時間／按鈕；數值依 min／max、選項依 options、文字依最大長度驗證；每次操作都記在 kiosk.log（`PANEL …`）。
- **自動化管理面板與 Kiosk 開關列統一樣式、返回 3D 移到分頁列、Kiosk 開關即時更新（2026-11-08）**：①面板的自動化／輸入開關改用 `custom:button-card` 樣板 `prows`（儀表板層級 `button_card_templates`）：圖示＋名稱＋iOS 綠色開關，按下立即切換，點名稱開詳細資訊；數值、選項、文字等仍用原生列；LINE 額度、全月預測、災害、地震、家人裝置、電池、濾網、車輛等特殊卡片保留。②「返回 3D」改成分頁列最後一個分頁（`back-3d`，進入即導向 `/lovelace-smart/home`），拿掉每頁上方的黃色大按鈕。③Kiosk 自動化管理頁改成和面板同一套樣式（分頁列最前面是 3D、各分頁有圖示、三欄排版），特殊卡片同樣呈現；開關按下立即顯示新狀態（樂觀更新），後端改用 HA 服務呼叫回傳的新狀態直接更新快取，不再等 2 秒輪詢（Kiosk 主畫面的燈光／開關也一併加快）。④Kiosk 主畫面「系統」頁設備狀態小卡改成名稱在上、狀態在下，狀態翻成中文（已連線／錄影中…）。⑤`kiosk/build_mdi.py`：從 HA 的 `/static/mdi` 補齊 Kiosk 圖示。
- **UI4.0（2026-11-08）：自動化管理面板與 Kiosk 介面統一**：①Kiosk「自動化管理」頁的特殊卡片（LINE 額度、全月預測、災害、地震、家人裝置、電池壽命、濾網、手動廣播／通知按鈕）改成直接執行 HA 面板同一份 button-card 樣板程式（`gen_kiosk_panel_manifest.py` 把樣板與樣式原封不動放進 `www/automation-panel.json`），兩邊畫面一致；分組標題沿用面板原文（含數量）；卡片上的按鈕只允許清單 `actions` 列出的腳本。②Kiosk 分頁列改成白底、只放圖示，3D 最前、登出最右；補 HA 主題顏色變數。③UI 版本統一為 UI4.0：`floorplan-v4-3d.js`（含左下角版本字樣）、`alert-popup.js`、`smart-home.yaml` 註解與 Kiosk 對應檔案。
- **警報視窗修正舊地震預警誤跳窗、Kiosk 響應式版面與瀏覽器圖示（UI4.0，2026-11-08）**：①`alert-popup.js`：11/08 15:16 Kiosk 跳出「預估震度 4 級、6 秒後」——實為 10/25 的舊值（HA 13:55 升級重啟後重新載入，last_updated 變新），Kiosk 後端重啟時頁面先拿到不含該實體的狀態、隨後才出現，被當成新預警。新增 `eewIsNew()`：值要在 90 秒內寫入，且 `input_datetime.eew_last_event`（eq99 會在寫震度前先蓋時間）在 3 分鐘內，才算新預警；初次載入與即時變化都套用。修正預設圖示 `mdi:weather-Pouring` 大小寫。沒有觸發任何預警腳本或緊急模式。②Kiosk：補齊警報視窗與頁面用到的圖示（視窗左上角原本空白）；新增 favicon（黃底「智慧家庭」圖示，`kiosk/build_icons.py`）與 iPhone／iPad 主畫面圖示，登入頁也顯示。③Kiosk 自動化管理頁版面改成和 HA 面板同一套規則（每欄至少 340px、最多 4 欄、內容置中）：iPhone 1 欄、iPad mini／iPad 直放 2 欄、iPad 橫放 3 欄、電腦 4 欄；iPhone 分頁列可左右滑。
- **自動化管理面板改版：最多兩欄、開關依平常狀態分區（UI4.0，2026-11-08）**：①版面最多 2 欄、每欄至少 420px（手機／iPad mini／iPad 直放 1 欄，iPad 橫放／電腦 2 欄），HA 面板與 Kiosk 同一套；Kiosk 大螢幕兩欄加寬、左右留白減少；耗材頁改兩欄。②每個分頁的開關（自動化＋輸入開關）集中成「平常開著」「平常關著」兩區（取代原本的自動化開關／開關／各小組裡的開關）；平常狀態＝過去 14 天大部分時間的狀態（`generate_automation_panel.py` 唯讀查紀錄庫），可用 `scripts/panel_defaults.json` 手動指定。目前狀態和平常不同的開關列淡橘底並標「平常開／平常關」，掃一眼就看得到。③其他設定依功能小組分組，標題不再加數量、不再拆成「（續）」；開關名稱去掉結尾版本號；說明卡精簡。
- **面板開關「會自動切換」一區＋狀態卡片重新配色（UI4.0，2026-11-08）**：①14 天內切換 ≥ 8 次、開與關的時間都超過 5% 的開關（例如 Aqara 在家）歸到「會自動切換」，不分常開常關、不標示「平常開／關」；`panel_defaults.json` 也可指定 `auto`。②災害告警、地震報告、LINE Bot 全月預測、輪替狀態、額度卡改成白底卡片＋左側顏色邊條；顏色只用在邊條、圖示、標籤與關鍵數字，並改用深一階的顏色（紅 #E5372C、橙 #D97706、黃 #B88600、綠 #28A745），內層區塊一律中性灰底，不再黃底黃字、橘底橘字；標籤改淡底深字。HA 與 Kiosk 共用同一份樣板，一起生效。
- **四張狀態卡片重新設計、3D 背景暖色科技感、Kiosk 左側欄依螢幕縮放（UI4.0，2026-11-08）**：①LINE Bot 全月預測、空氣清淨機濾網（圓環進度）、氣象與災害告警、最新地震報告（規模大字＋震央／震度／時間）重新設計：白底＋左側顏色邊條、圖示方塊標題列、中性灰底內層，HA 與 Kiosk 共用同一份樣板。②`floorplan-v4-3d.js`：3D 背景夜間＝暖石墨＋琥珀色淡格線＋底部暖光、左上淡藍光；白天＝暖米白＋淡格線＋底部暖光、右上淡藍光。③Kiosk 左側欄（橫放）依螢幕寬高放大（1～1.5 倍，用 zoom），大螢幕填滿高度、按鈕變大；iPad mini 等窄螢幕（≤1150px）維持原尺寸；放大時側欄高度同步除回，不浪費下方空間、不擋 3D 模型。④`panel_defaults.json` 固定「03苗栗天氣告知系統AI」為平常開著。
- **面板分區底色區塊、LINE Bot 額度合成單一卡片、側欄比例與填滿高度（UI4.0，2026-11-08）**：①自動化管理面板每個分區（標題＋卡片）做成淡灰底的圓角區塊，開關、數值參數、特殊卡片都在區塊裡，HA 與 Kiosk 一致。②LINE Bot 額度：4 個 Bot、下一輪替、預估使用狀況合成一張和災害／地震同樣式的卡片（`QUOTA_JS`）。③3D 側欄（`floorplan-v4-sidebar`）有多餘高度時加高天氣、保全列、攝影機／樓層按鈕、成員列（間距維持原樣，不是加大間距）；iPad 橫放（≤1280px）左欄由 190px 加寬到 255px（HA `smart-home.yaml` 與 Kiosk 同步），名稱不再被擠成多行；Kiosk 大螢幕仍依寬高放大 1～1.5 倍。
- **智慧家庭儀表板拿掉「系統」分頁（UI4.0，2026-11-08）**：`smart-home.yaml`、`new-ui.yaml`、`new-ui-portrait.yaml` 移除「系統」分頁（自動化開關、伺服器與網路電源、即時通知、清除通知）。這些開關在「自動化管理」面板的「總覽」都有（常用總開關、網關／伺服器與警報）。Kiosk 的「系統」分頁（攝影機與設備狀態）不受影響。
- **3D 側欄等比例放大、車位標籤加大、面板兩頁版面統一、點自動化管理固定回面板首頁（UI4.0，2026-11-08）**：①`floorplan-v4-sidebar` 不再把按鈕拉高：依側欄寬高算出 `--z`（1～1.6 倍），內容（字、按鈕）等比例放大；HA `smart-home.yaml` 左欄在大螢幕加寬（≥1500px 350／≥1800px 420／≥2200px 470），Kiosk 同步。②3D 車位標籤改大（畫布 1024×256、字加粗、實心白底＋邊框）。③面板每欄寬度手機 340px、≥1000px 460px；耗材頁 grid 兩欄置中限寬 480px，和其他分頁一致。④智慧家庭儀表板的「自動化管理」分頁改成設定圖示並自動跳到面板首頁；Kiosk 進面板固定從第一頁開始（重新整理才記住分頁）。
- **「最近 24 小時觸發」「目前停用的自動化」加入 Kiosk、可滑動（UI4.0，2026-11-08）**：兩張清單由 markdown 範本改成 button-card 樣板（`LISTCARD_RECENT`／`LISTCARD_OFF`），清單區高度 340px、超過可上下滑動，列出全部（不再只有 12 筆），顯示觸發時間與「N 分鐘前」；Kiosk 後端把全部 `automation.*`（含 `last_triggered`）帶給面板頁（唯讀），所以兩邊顯示同一份清單。另：3D 側欄放大時字再大一點（×1.12）、樓層按鈕不再拉高；耗材頁改用和其他分頁相同的排版。
- **面板 Kiosk 與 HA 欄位分配一致、HA 分區底色補齊（UI4.0，2026-11-08）**：清單（`www/automation-panel.json`）每個分區帶 `col`（依 HA 面板 `layout-break` 的欄位分配），Kiosk 照同樣的欄位順序排列（電腦／iPad 橫放 2 欄各 460px 置中、窄螢幕 1 欄依序往下），不再各排各的；HA 的分區底色改用 `:host` 樣式（vertical-stack 沒有 ha-card，原本的 `ha-card` 規則在部分區塊沒生效，例如手動廣播），所有分區都有淡灰底色。
- **UI 4.0 正式版、AI 4.3.5 重新發布（2026-11-08）**：UI 版本由 UI4.0-beta13 升為 **UI4.0（正式版）**（3D 卡片左下角版本字樣、`alert-popup.js`、`smart-home.yaml`、Kiosk 對應檔案）。V4.3.5 重新發布，納入同日所有更新：自動化管理面板改版（分區底色區塊、開關依平常狀態分「平常開著／平常關著／會自動切換」、狀態卡片重新設計、LINE Bot 額度單一卡片、最近 24 小時觸發可滑動）、Kiosk 自動化管理頁（密碼保護、內外網都要輸入，清單與卡片由面板產生）、3D 背景暖色科技感（白天／夜間）、側欄等比例放大、警報視窗舊預警誤跳修正、favicon、iPhone Duo 右上角留白。Release：https://github.com/kennychiang1105/HomeAssistant_Automation/releases/tag/V4.3.5
- **樓梯燈全開定時關燈先確認沒人（V4.3.11，2026-11-08）**：`800-開關系列-9B 樓梯間燈全開一段時間 (單擊)` 的 3 分鐘倒數到時，先呼叫 `script.topfloor_stairs_wait_clear` 用頂樓攝影機確認畫面沒人（最多再等 2 分鐘）才關燈，修正下樓走到一半樓梯燈被關掉的問題。
- **LINE 卡片按鈕網址修正（2026-11-08）**：`send_line_to_user`、`統一通知AI` 抓內文網址改為只接受英數與網址符號，修正更新說明裡網址後面緊接中文時，整段中文被當成按鈕網址、LINE 拒收（2026-11-08 18:00 每日更新紀錄未送達）的問題。
- **四樓樓梯燈被頂樓感應開啟時交給頂樓感應關（2026-11-08）**：`800-14` 單擊定時關燈與 `漸進情境AI`（stairs_off，9B 倒數結束）改為：四樓樓梯燈若是頂樓感應開的（`topfloor_0fb7_auto` 為 on）就不在這裡關，只關其他樓梯燈，由頂樓感應依動線關四樓樓梯燈。
- **充電完成卡片 kWh 被截斷（2026-11-09）**：`notify_body.jinja` 用電量四捨五入到小數 1 位、字級 xxl 改 xl，避免「35.19…」把 kWh 單位擠掉。
- **車庫自動關門等待縮短（2026-11-09）**：`garage_close_confirmed` 鐵門全開後的等待由 90 秒縮短為 45 秒（V1.0.2），廣播與二次淨空確認不變。
- **面板與開關整理（2026-11-09）**：①「網關、伺服器與警報」移除 Asus／UDM-SE／TBC／小燕網關插座與 106C／106網關／小燕看門狗，新增客廳、頂樓 HomePod 插座開關；②取消 `input_select.topfloor_webhook_mode`，08-5F／08-5J 固定綜合模式；頂樓常用新增五樓保全手動復位；③機台氣氛燈「停用通知閃爍／停用情境色」改為 `mood_alert_ap_enable`／`ambient_scene_enable`（預設啟用）；④面板「樓梯燈常開（9A）」改為「樓梯燈保持常亮（雙擊牆壁開關開啟、長按關閉）」；⑤自動化管理面板同步重新產生。
- **樓梯燈常開改內部旗標、五樓保全改名（2026-11-09）**：①面板「頂樓常用」不再顯示 `topfloor_stairs_keep_on`（歸內部狀態），新增 `08-5Q` 每天 04:00 清除旗標；②`wu_lou_bao_quan_xi_tong_kai_guan` 由「五樓保全系統開關」改名「五樓保全系統手動開啟」（輔助項目、面板、對外名稱）。
- **HA 自動化管理面板開關按不動／清單不能滑（2026-11-09）**：button-card 對沒有點擊動作的卡片加 `.disabled`（`pointer-events: none`），開關列與「最近 24 小時觸發」捲動區的觸控、滾輪被整張卡吃掉（Kiosk 不受影響）。`generate_automation_panel.py` 產生面板時統一給 button-card 的 `styles.card` 補 `pointer-events: auto`，並重新產生面板；Kiosk 面板頁補上警戒狀態中文（在家警戒、離家警戒、夜間警戒…）。
- **面板「最近 24 小時觸發」展開其餘／捲動位置被重繪洗掉（2026-11-09）**：清單卡設 `triggers_update: all`，任何狀態變動都重繪，「展開其餘 N 筆」的 details 被外層取消預設展開動作且重繪後收回、捲動位置歸零。改為 summary 自己切換（`onclick` 手動切 `open`），並用 `window.__lc` 記住展開狀態與捲動位置，重繪後還原（「最近 24 小時觸發」「目前停用的自動化」兩張清單卡共用）。
- **面板開關列加觸控放開處理（2026-11-09）**：iPad 觸控點開關沒反應時不再只靠 `click`：按鈕加 `onpointerup`（`pointerType==='touch'` 時直接切換並記時間），`onclick` 在 800ms 內跳過避免重複切換；切換邏輯收進 `window.__tg`。
- **AI 4.4.0＆UI 4.1 發布（2026-11-09）**：V4.3.5 的 Release 與標籤刪除，內容併入 **V4.4.0**（V4.3.5 原內容＋11/08 之後所有更新）。UI 版本由 UI4.0（正式版）升為 **UI4.1**（3D 卡片左下角版本字樣、`alert-popup.js`、`smart-home.yaml`、Kiosk 對應檔案）。V4.3.5 之後新增：LINE 更新紀錄卡片網址與說明修正、充電完成卡片用電量截斷修正、9B 樓梯燈倒數先確認頂樓沒人、四樓樓梯燈由頂樓感應管理時不被定時關燈、樓梯燈常開旗標改內部狀態並每日 04:00 清除（08-5Q）、車庫自動關門等待 90→45 秒、頂樓 Webhook 固定綜合模式（取消 `topfloor_webhook_mode`）、機台氣氛燈改「啟用通知閃爍／啟用情境色」預設啟用、自動化管理面板整理（網關區改 HomePod 插座、頂樓常用調整）與觸控修正（開關按不動、清單不能滑／展開）、Kiosk 面板警戒狀態中文。Release：https://github.com/kennychiang1105/HomeAssistant_Automation/releases/tag/V4.4.0
- **車庫方向燈即時分析（V4.4.1，2026-11-10，第一階段只記錄）**：新增 `scripts/garage_turn_rt.py`＋`script.garage_turn_rt`，直接讀攝影機串流（HA 內建 go2rtc 轉送 `unifiprotect_847848288CA2_0`）逐幀分析方向燈／雙黃燈，車身框跟著車子走（不依賴車位標籤），連續兩次評估成立才回報。起因：11-10 09:14 車從後位開到前位途中，短片檢查只看標示有車的後位、每輪約 8 秒，雙黃燈打了約 30 秒才開門。新增 `input_boolean.garage_turn_rt_enable`（開）、`input_boolean.garage_turn_rt_open_enable`（關＝只記錄，打開才由即時分析開門）、`input_text.garage_turn_rt_last`；104-5 同時啟動；原短片檢查保留當備援。
- **車庫方向燈即時分析：拿掉「整台車一起變色不算」（V4.4.2，2026-11-11）**：11-11 09:28 Luxgen 從後位開到前位、方向燈閃了約 11 秒，即時分析沒偵測到（鐵門最後由車牌辨識在 09:28:55 開）。原因：白色車身被自己的方向燈照成橘色、整台車跟著燈一亮一暗，被這道防護當成曝光變化擋掉（尾燈本身訊號滿格、規律閃 4 次）。這道防護在 13 段回放裡沒有擋下任何誤判，故移除（車身參考區只記錄）。回放驗證：今天這段改為第 4.5 秒（09:28:45）偵測到；先前 13 段結果不變（真實出門 2 段照樣抓到、11-08 15:19 曝光變化仍不回報）。
- **車牌開門等待縮短（V4.4.2，2026-11-11）**：`104-2車輛動態辨識系統AI` 車牌 webhook 觸發開門前的固定等待由 3 秒縮短為 1 秒（等待後仍再確認鐵門關著才開）。11-11 09:28 時間線：車停好 09:28:44、讀到車牌 09:28:48（攝影機端約 4 秒）、開門指令 09:28:51、鐵門開啟中 09:28:55（硬體約 4 秒）。
- **客廳電風扇自動調速曲線與室內蓄熱優化（V4.4.3，2026-11-11）**：`21A_客廳電風扇整合控制AI` ① 當室內溫度 ≥ 26.0°C（屋內蓄熱）時取消非夏季 -10% 降檔（`season_cut=0`），避免室外夜間 20°C 但室內仍有 26.4°C／體感 27.9°C 時被降回 20%；② 30% 起跳門檻由 27.8°C 下調至 27.2°C（含遲滯 0.3°C 時體感 > 27.5°C 即升至 30%，≤ 26.9°C 才退回 20%）；③ 切換自動風速模式或手動觸發自動化時立即重新評估並調整風速。
- **車庫自動關門：人車在鐵門口就中止並等離開（2026-11-11）**：11-11 21:46:49 攝影機看到車輛，2 秒後鐵門被下達關門（淨空確認到送出指令之間有空檔）。`garage_close_confirmed`：①送出關門前最後一刻再看攝影機人員／車輛偵測，有就不關；②關門後 25 秒內持續監看，有人或車就改回開門並啟動 `garage_gate_close_retry`；③廣播後再確認等待 8 秒→5 秒。`garage_gate_close_retry`：重判間隔 3 分鐘→1 分鐘（次數 40→120，仍約 2 小時）、人車偵測需關閉超過 60 秒（原 180 秒）才進淨空確認。
- **車庫出門開門加速：後位移前位提早開門＋方向燈即時分析加速（V4.4.4，2026-11-12）**：11-12 11:16:54 Luxgen 從後位開到前位並讀到車牌，11:17:01 方向燈即時分析才觸發開門（鐵門全開約 23.5 秒）。①新增 `104-5D`（`ai_104_5d_garage_early_open_on_move`）：已確認是 Luxgen／Tesla 從後位移到空的前位、鐵門關著且攝影機有動作，立即交由 `garage_turn_act` 提早開門（比方向燈早約 7 秒，沿用自動開門開關、5 分鐘冷卻、車外有人先不開、車頭朝內不開與 3 分鐘未離開自動關門）。②`garage_turn_rt.py`：最短評估視窗 `MIN_LEN` 由 20（2.0 秒）縮短為 15（1.5 秒，維持 `EVAL_EVERY=5`、`CONFIRM=3`，回放驗證 `n_1109_2122` 與 `n_1108_1518` 皆 0 誤判）；即時模式首次等待 Garage Vision 回傳車身框期間先暫存畫面並於框回來時回填，不丟失前 1.5～2.5 秒畫面。③`garage_turn_fast`：當即時分析與其自動開門開關皆啟用時不重複執行，避免同時搶用 Garage Vision add-on 拖慢車身框更新。
- **11-14 更新檢查後的補強（V4.4.5，2026-11-14）**：①方向燈即時分析加備援：`garage_turn_rt` 這一輪沒有正常結果（串流讀不到、程式出錯、Garage Vision add-on 連不上）時打開 `input_boolean.garage_turn_rt_fault` 並發 HA 通知，`garage_turn_fast`（短片檢查）在旗標開著時恢復執行，恢復正常自動切回（V4.4.4 起即時分析開著時短片檢查完全停用、沒有備援）。②`08-5C`、`104-5D` 執行紀錄保留數拉高（40／20 筆），用來確認 V4.1.8 放寬後進房樓梯燈短暫開關的觸發來源，以及 104-5D 會不會在車庫內挪車時誤開門（邏輯未改）。③`garage_gate_close_retry` 最終通知文字 40 次改 120 次。④自動化管理面板重新產生（補上 104-5D）。
- **方向燈觸發時車外有人 → 上車後自動補開鐵門（V4.4.5，2026-11-14）**：解決「打方向燈或雙黃燈時車外還有人（尚未全數上車），等所有人都上車後方向燈已熄滅而未自動開鐵門」的情境。①`scripts/garage_turn_signal.py` 新增 `analyse_snap` 與 `--snap` 參數，支援直接對單張即時快照做車位與車外人員偵測。②`packages/v42_garage_cars.yaml` 新增 `shell_command.garage_board_snap` 與 `script.garage_board_wait_open`（`mode: restart`，每 3 秒取快照並以 `--snap` 檢查，最長 90 秒）；當 `garage_car_watch_run` 或 `garage_turn_act` 遇 `garage_board_check` 回傳 `hold: true` 時自動啟動背景等待，一旦連續 ≥ 4 秒無人站在車外且未走上樓梯（`up（走進樓梯口`），即使方向燈已結束仍自動呼叫 `script.garage_turn_act`（`people: 0`）補開鐵門。
- **AI 4.4.5 發布（2026-11-14）**：自 V4.4.0（2026-11-09）起的更新統整。①車庫方向燈即時分析與雙重備援：新增讀串流即時分析（最短 1.5 秒、等待車身框期間先暫存畫面、移除白色車身曝光誤擋），串流或辨識服務異常時自動開啟旗標切回短片檢查備援，恢復正常自動切回。②方向燈觸發時車外有人 → 上車後自動補開鐵門（script.garage_board_wait_open）：每 3 秒取快照確認（最長 90 秒），一旦連續 ≥ 4 秒車外無人且未走上樓梯，即使方向燈已熄滅仍自動補開鐵門。③車庫出門與關門加速：新增 104-5D 後位移前位提早開門（比方向燈早約 7 秒）、車牌開門等待 3→1 秒、車輛駛出後略過車庫 AP 斷線殘留延遲與重複淨空檢查。④車庫自動關門安全強化：關門前最後一刻與關門後 25 秒內持續監看人車偵測，重試間隔 3→1 分鐘（120 次）、廣播後確認 8→5 秒，並修正淨空確認與身分校正模板 to_json/from_json 型別錯誤。⑤頂樓樓梯燈開燈改善（08-5C V4.1.8）：新增「攝影機人員偵測持續滿 3 秒」觸發（原本攝影機一看到人就觸發，但會被剛進房防呆擋掉），滿 3 秒確認有人停留就忽略剛進房防呆開燈；模型確認有人時同樣直接忽略防呆立即開燈。⑥客廳電風扇自動調速優化（21A V4.4.3）：室內 ≥ 26.0°C 取消非夏季 -10% 降檔、30% 起跳門檻 27.8→27.2°C，切自動或手動觸發立即重算。Release：https://github.com/kennychiang1105/HomeAssistant_Automation/releases/tag/V4.4.5
- **Mushroom v5.3.0、Xiaomi Miot 1.1.6 更新（2026-11-14）**：①Mushroom v5.2.3→v5.3.0（只有修正與翻譯；專案目前沒有儀表板用到 Mushroom 卡片）。②Xiaomi Miot 1.1.5→1.1.6（含 HA 2026.9／2026.11 相容、登入流程加固等）。③**xiaomi_miot 有本地修改**：`core/miio2miot_specs.py`（`lumi.gateway.mitw01`→`lumi.gateway.v3` 對應＋arming／alarming_volume）與 `core/miot_specs_extend.json`（`lumi.gateway.mitw01` 型號）是 2026-10-09 自行加入的網關支援，官方 1.1.5／1.1.6 都沒有；直接更新會蓋掉，網關夜燈／警報開關／音量變「無法使用」（本機讀取 -4007，影響 106C 解除網關警報與機台氣氛燈）。已把補丁合併進 1.1.6 並確認網關恢復；補丁與說明存於主機 `/homeassistant/custom_patches/xiaomi_miot_mitw01/`（不納入版控）。④兩者都由 HA 內建 marketplace 整合管理（`update.mushroom_update`、`update.xiaomi_miot_auto_update`），它以自己的紀錄判斷已裝版本，更新要用 `update.install`（可帶 `version`），手動換檔會一直顯示有更新。原版備份：`/homeassistant/backup_custom_updates_20261114/`。
- **車庫燈：手機在車庫時不自動關燈；Luxgen 原停前位雙黃燈防解鎖誤開（V4.4.6，2026-11-15）**：①`104-1車庫鐵門感應燈AI` 的關燈流程原本只看攝影機人／車／動態、樓梯感應器與畫面模型，沒有考慮手機位置；11-15 17:05～17:39 人在車庫（手機連車庫 AP）被關燈 6 次。新增：樓梯感應器提早關燈（含 60 秒延遲前後）及 1 分鐘快速路徑在手機於車庫（`che_ku_wa_fi_gan_ying_zong_he_pan_duan` / AP）時不提早關；最終檢核前先等手機離開車庫 AP 且樓梯無人（最多 3 小時），手機留在車庫時攝影機連續 20 分鐘無人員與動作偵測仍會照常關；`garage_stair_up_off`（模型判到上樓提早關）在手機仍在車庫 AP 時不啟動也不關燈。②11-15 17:30:50 Luxgen N7 原停前位（非後位移至前位）因解鎖車門閃雙黃燈觸發開門；`garage_turn_rt.py` 新增 `--front-hazard-strict`（4.5 秒視窗 ≥ 4 次且連續 4 輪才成立，且不退回誤判單邊），`garage_turn_signal.py` 新增 `--min-hazard-flashes 4`，`packages/v42_garage_cars.yaml` 於 Luxgen 原停前位（3 分鐘內非後位移入前位）自動套用，左／右方向燈與剛從後位移前位維持快速偵測。
- **3D 介面車模提早載入、不再先出現替代車模（UI4.1.5，floorplan-v4-3d.js V4.1.1，2026-11-15）**：原本 5 個真車模（Tesla 8.2MB、Luxgen、房車、休旅車、機車）要等 3D 卡片建好場景後才開始下載與解析（約頁面開始後 7 秒），期間先顯示程式畫的替代車模，載好才換。改為模組載入時就預載函式庫與 5 個車模；車模準備好前不顯示替代車模（`_carHold`，載入失敗或超過 6 秒放行）；各卡取預載場景的副本。實測車模排入後 0.3～0.4 秒套用完成。UI 版本字樣升為 UI4.1.5（3D 卡片、`alert-popup.js`、`smart-home.yaml`、Kiosk 同步）。
- **環境異常通知語音參數修正（06 V4.1.7，2026-11-15）**：`06環境異常通知AI` 不需要語音廣播時原本傳 `voice: none`，`script.notify_dispatch` 的語音步驟出錯（11-08 09:34：NoneType has no len()）。改傳空字串，`統一通知AI` 同步把 None 視為沒有語音內容。
- **磁碟清理：學習資料搬到 /share、備份排除（2026-11-15）**：`learn_collect`（約 17.5GB、11.7 萬檔）原在 /config，被每日備份整包帶進去，每份備份約 18GB，5 份本機備份就會塞滿磁碟。搬到 `/share/learn_collect/`（`garage_car_watch.py`、`garage_stair_track.py`、`topfloor_track.py` 的 COLLECT_DIR 同步改路徑），Google Drive Backup 附加元件設 `exclude_folders: share`（備份不含學習資料），並刪除 `tfclips` 暫存影片。磁碟使用率 76%→60%。注意：搬走後學習資料不在備份裡。
- **AI 4.4.7 發布（2026-11-15）**：V4.4.6 之後：3D 車模預載（UI4.1.5）、環境異常通知語音修正、學習資料搬到 /share 與備份排除、磁碟清理。
- **離家情境有人在家時不碰車庫燈（漸進情境AI V4.0.2／情境檢查AI V4.1.9，2026-11-16）**：11-16 11:04 餐廳泰恩開關長按觸發離家情境，車庫主燈被關約 33 秒（車庫攝影機看到人才又開）。離家情境在 `binary_sensor.at_home_anyone_home` 為 on（有人在家）時，不再關車庫主燈與車庫樓梯燈；情境檢查與補救也不再要求車庫主燈關閉。沒人在家時行為不變。
- **修復 garage_turn_last 永遠停在 2000-01-01（V4.5，2026-11-16）**：`input_datetime.garage_turn_last` 原本只由短片備援路徑更新，V4.4.1 起即時分析（`script.garage_turn_rt`）接手、短片路徑不再執行，所以一直是初始值。現在即時分析每一輪分析前都會寫入目前時間；名稱改為「車庫方向燈偵測｜上次檢查」。短片備援的 3 秒間隔判斷不受影響。預計隨 V4.5 發布。
- **書房燈關了又立刻重開的防呆（08-5G V4.1.8，V4.5，2026-11-16）**：11-16 22:51～22:52 回房間時，房間側 PIR（左）與書房側 PIR（右）先後觸發，書房燈在關燈後 2～4 秒內被重開兩次。`08-5G 書房燈感應AI` 新增防呆：書房燈剛關 5 秒內，PIR 右單獨觸發不立刻重開；08-5J 的 enter_study 事件不受限，PIR 右單獨觸發的開燈能力維持（回臥室後可能馬上回書房）。預計隨 V4.5 發布。另搭配頂樓攝影機模型加強即時判斷：①`書房燈關閉AI` 新增 `enter_bedroom`（模型離開去向或房門線判定進臥室）觸發，感應開的書房燈立刻關（11-16 22:52:03 判定進臥室、22:52:31 才由房間側 PIR 關，晚 28 秒）；頂樓 2 位以上家人、剛進書房 10 秒內、燈非感應開時略過。②`書房回房間關燈AI` 新增防呆：進書房 300 秒內且之後沒有判定進臥室／下樓時，房間側 PIR 不關燈（22:51:44 人還在書房就被關）。用 22:45～22:54 的頂樓影片重播確認模型偵測軌跡與判定時間。
- **頂樓去向判斷訓練分析與學習資料加關鍵點（topfloor_track V4.3.13，V4.5，2026-11-16）**：用 11-02～11-16 的學習資料（395 段動靜、2.3 萬幀）與 08-5J 感應器事件（房門線／書房線／樓梯線，排除攝影機自己判的）當標註，重新評估去向（臥室／書房／樓梯）判斷：現行規則＋學習式分類在 110 段有標註的離開中對 68 段（62%），乾淨樣本（標註不矛盾）91 段對 57 段（63%）；調整門檻（exit_stairs_x、exit_stairs_y、exit_min_det、dest_lr_hi／lo）沒有明顯進步（最好 69／110），關掉學習式分類退到 59，所以門檻維持。另試三類邏輯迴歸（19 個軌跡特徵、留一天驗證）正確率 68～70%，只比現行多約 5 個百分點，且書房 16 段、樓梯 7 段樣本太少，不上線。結論：瓶頸在資料量與標註品質。改為①學習資料每個人物多存人體關鍵點（`k`，約 +0.3KB／幀），之後可用肩膀／臀部判斷面向；②新增 `scripts/dev_tools/topfloor_exit_build.py`（建資料）與 `topfloor_exit_eval.py`（評估與訓練）。另發現感應器標註比模型離開判斷晚約 10 秒（中位數），所以模型去向（`cam_exit`）本身能提早約 7 秒給出判斷。
- **頂樓去向判斷提早 0.5 秒（topfloor_track V4.3.13，V4.5，2026-11-17）**：`exit_gap_s`（人消失多久才判斷去向）2.5→2.0 秒。11-02～11-16 學習資料重播：去向正確 68／110→70／117，1.5 與 1.0 秒多出的偵測多是短暫消失、正確率沒有提升，所以取 2.0。
- **車庫自動關門不被門外路人／路過的車拖慢（garage_close_safety_check V4.5，garage_car_watch，V4.5，2026-11-17）**：11-17 09:11 出門，車 09:12:32 開走，但 09:13:19～09:14:07 鐵門開口外馬路上的路人與機車讓攝影機的人員／車輛偵測亮起，`garage_close_safety_check` 判不安全、每 30 秒重判，09:15:38 才關門（原本約 09:13:40 可關，晚約 2 分鐘）。調出影片確認車庫內部是空的、模型 persons 為空。修正：①`garage_close_safety_check`：車位 15 分鐘內變空（車已駛出）且模型正常回應、室內沒人、沒有車在動／亮燈／車位以外的車、車位沒有剛挪動時，不採用攝影機的人員／車輛／動作偵測（回傳新增 `cam_ignored`）；手機在車庫 AP、車位 30 秒內變動等其他條件照舊擋。②`garage_car_watch.py`：鐵門口外馬路上的車（框左緣 ≥ 0.80、框底 ≤ 0.50、面積 < 0.012）不算 `stray_vehicles`（另記在 `street_vehicles`）。用當時影片 3 張畫面重測，原本會有 1 筆 stray，現在為 0。selftest PASS。
- **房門線往書房走不再判回臥室（08-5J V4.3.7，V4.5，2026-11-18）**：11-18 00:27:33 從臥室走去書房（PIR 左 00:27:33→PIR 右 00:27:34→房門線），坐下後攝影機與走道安靜 15 秒，被動線分支 7 判成回臥室（00:27:51），08-5G 立刻把書房燈關掉。分支 7 新增：房門線觸發時 PIR 右在 3 秒內、PIR 左在 10 秒內且 PIR 左比 PIR 右早至少 1 秒＝臥室側往書房走，直接發 enter_study（上一個動線已是進書房就不重發），不再等 15 秒判回臥室。用 11-04～11-18 共 82 次房門線判回臥室回放（只用自動化實際讀得到的秒級時間）：符合條件 19 次，17 次之後 2 分鐘內書房有動靜（PIR 右或進書房）或使用者確認在書房；2 次之後沒有書房動靜，書房燈會改由無人檢查關。其他 63 次行為不變。
- **UniFi 斷線不再誤判全家離家（100B V4.2.4，V4.5，2026-11-18）**：11-18 00:45:35 更新 UniFi Network，所有 UniFi 裝置追蹤變成 unavailable，at_home 推算全員「離家」，00:49:45 100B 把保全由晚安切成離家、離家情境把頂樓空調關掉（人在家）。100B 的觸發與條件新增「UniFi 路由器追蹤 device_tracker.udmse_kenny 不是 unavailable／unknown」；整合恢復後若真的全員離家，計時重新開始照常切換。當下已手動恢復保全晚安、頂樓空調冷氣 27°C。
- **模型判往樓梯＝離開書房下樓（08-5J V4.3.8，V4.5，2026-11-18）**：11-18 01:51 從書房出來下樓，模型判往樓梯（34 幀、位移 −0.40），但樓梯跨線沒觸發、模型的「樓梯」去向原本只記錄，沒有任何下樓判定，書房燈亮到 01:53:52 上樓回臥室才關。新增：模型明確往樓梯（位移 ≤ −0.25、至少 10 幀）＋書房燈是感應開的＋上一個動線是進書房或頂樓清空 → 發 leave_study_down（08-5G 保留 3 分鐘後關，回書房取消）。11-04～11-18 回放：模型明確判往樓梯 60 次，樓梯跨線只觸發 1 次；符合新條件 36 次，原本書房燈 17～329 秒（中位約 145 秒）才關，最長的會縮短到 3 分鐘。
- **走道 PIR 觸發也開始跑頂樓攝影機模型（08-5M／topfloor_cam_ai_loop V4.3.14，V4.5，2026-11-18）**：11-18 00:27:33 從臥室快步進書房，錄影顯示 00:27:33～34 人在畫面、00:27:35 離開；UniFi 動作／人員偵測 00:27:35 才亮，模型第一張畫面 00:27:35.6，58 張都沒人、去向判斷落空。08-5M 新增走道 PIR 左／右觸發，分析迴圈的持續條件也納入 PIR（亮著或 6 秒內剛變化）。過去 7 天 PIR 比攝影機早觸發 128 次（平均 2.0 秒、88 次早 1 秒以上）；攝影機沒動只有 PIR 的情況每天約 11 次，每次多分析約 6 秒。
- **剛離開書房時不再被模型補發進書房（08-5J V4.3.9，V4.5，2026-11-18）**：11-18 10:04:28、10:05:22 走出書房都判到 leave_study_down，但模型在房門口區 x≈0.70 判去向「書房」，6 秒後補發 enter_study 取消了 3 分鐘關燈，人不在書房燈一直亮。修正：離開書房 60 秒內，模型去向「書房」只有消失在右邊緣（right_edge）才補發。過去 21 天同樣情況 12 次，全部是房門口區，11 次之後燈都因為沒人自動關掉。
- **自動關門途中不再送開門（garage_close_confirmed V4.5，V4.5，2026-11-18）**：鐵門硬體一開始關就會關到底，途中送開門無效，關門途中的安全由鐵門本身的防撞負責。11-18 11:08:21 門外機車觸發車輛偵測，腳本送開門並通知「已取消自動關門」，實際上門照樣關好（11:09:22）。改成等門關好（最多 70 秒）再回報，途中看到人車只附註在通知裡；70 秒內沒關到底（例如防撞打開）才交給重試關門。104-2 未關成的通知標題改為「自動關門未完成」。
- **通知閃燈後白光燈不再被還原成橘色（mood_alert V4.2.3，V4.5，2026-11-18）**：xiaomi_miot 回報給 HA 的 color_mode 一律是 rgb，scene 快照還原把白光燈寫成彩色（255,176,96）。11-18 21:38「有人即將到家」通知後，客廳燈1／燈3／客廳小燈從色溫白光變成橘色。現在另外記下原本亮著、色溫模式的燈的色溫與亮度，快照還原後用色溫＋亮度寫回，3 秒後沒回到色溫模式的補送一次。
- **從書房回臥室時，房門線判斷優先於攝影機的「進書房」（topfloor_publish_path V4.1.1，V4.5，2026-11-18）**：11-18 23:30 從書房走回臥室，攝影機模型把去向判成書房，3 秒後房門線判出的回臥室被動線仲裁略過，書房燈到 23:34 才由保底關掉。現在上一筆是攝影機判的進書房、而且跨過房門線後 15 秒攝影機與走道 PIR 都安靜時，改採回臥室。
- **只有四樓開關上2與頂樓樓梯燈按鍵的雙擊上樓情境才開樓梯燈（800-開關系列-12E，V4.5，2026-11-19）**：頂樓開關下2／四樓樓梯開關上2雙擊上樓情境時，原本最後一步都會把樓梯燈打開；11-19 01:10 使用者在頂樓開關下2雙擊後四樓樓梯燈亮起，確認只有四樓開關上2與頂樓樓梯燈按鍵的雙擊才要開樓梯燈。現在該步驟加上條件，只在這兩個來源觸發時執行。
- **充電樁離線再回來不再重發「開始充電」通知（107 V4.3.2，V4.5，2026-11-19）**：11-19 04:58 Tesla 充電樁斷線約 2.5 分鐘（狀態 unavailable），05:00:49 回來時變 charging_reduced，被當成新的開始充電，和 11-18 23:59 的那則重複。現在從 unknown／unavailable 開始充電這條路徑，必須是這次插槍後還沒充過電才通知；拔槍重插仍會通知。
- **下樓疑慮保護窗結束後補判上樓（08-5F V4.1.7，V4.5，2026-11-20）**：11-20 23:35 下樓後又上樓，iPhone 連上頂樓 AP 時下樓疑慮保護窗還剩 3 秒被擋、結束後沒有觸發再判斷，上樓情境沒成立。新增保護窗結束（timer.finished）觸發，僅在 iPhone 120 秒內剛連上頂樓 AP 時補判一次，其餘條件沿用。
- **車庫開關3 按鈕關門等廣播播完才關（104鐵門開關V2 V4.0.1，V4.5，2026-11-23）**：按鈕關門原本啟動廣播後立刻下達關門，廣播還沒講完門就開始關（且同一句廣播寫了兩次）。改成直接等 script.announce 播完、再多等 1 秒才關門，廣播只播一次。
- **車庫按鈕關門可取消（104鐵門開關V2 V4.0.2、鐵門下方有人檢查AI V1.0.0，V4.5，2026-11-23）**：關門＝先廣播、播完再多等 1 秒才關（直接等 script.announce）；廣播期間與那 1 秒內再按一下開關＝取消關門（自動化改 mode: restart＋input_boolean.garage_btn_closing 旗標）；模型看到鐵門下方有人（廣播期間重複拍快照問 Garage Vision，人物框中心 x≥0.78 且腳底 y≥0.55）也取消，取消時廣播「已取消關門」或「鐵門下方有人，已取消關門」。新增 input_boolean.garage_btn_closing、garage_btn_person_seen 與 script.garage_gate_person_check。
- **更正：#211（12E 雙擊上樓情境只有四樓上2／頂樓樓梯燈按鍵才開樓梯燈）與 #215（按鈕關門等廣播）原本改在 configuration/automations.yaml，那是沒被載入的舊副本；HA 實際載入的是根目錄 automations.yaml（configuration.yaml 的 `automation: !include automations.yaml`）。2026-11-23 起這兩項改到根目錄 automations.yaml 才真正生效。**
- **刪除 configuration/automations.yaml（2026-11-23）**：這是沒被載入的舊副本（HA 載入的是根目錄 automations.yaml），#211／#215 因為改錯到它而沒生效；刪除避免再被誤改。自動化一律改根目錄 automations.yaml 或 configuration/Automations/ 內的檔案。
- **車庫自動關門等廣播播完才關（garage_close_confirmed，V4.5，2026-11-23）**：原本用 script.turn_on 啟動廣播後固定等 5 秒，語音合成與播放比 5 秒久，廣播還沒講完鐵門就開始關。改成直接呼叫 script.announce 等它播完，再多等 1 秒做第二次淨空確認，確認通過才關門。
- **05B 緊急模式通知 去重判斷改查 script.eq99（2026-11-24）**：地震腳本早已改名 eq99，05B 仍查舊名 script.99999999999999（實體引用檢查 00-2M 報不存在），導致「地震已由預警腳本通知就略過 05B 補充通知」的去重一直失效；改成 script.eq99。
- **車庫後位移前位馬上開門（104-5D V4.5、車庫方向燈即時分析／偵測後開門 V4.5，2026-11-26）**：①104-5D 原本只在「後位變空那一刻前位已是同一輛車」才開，實際前位晚幾秒才認出或先認成 SUV，幾乎不觸發；改成後位變空或前位變有車都檢查（60 秒內兩車位都剛變動、鐵門關超過 60 秒、3 分鐘內有動作）。②即時分析在車移動中（畫面在前位、標籤還在後位）看到方向燈時，不再因後位車頭朝向誤跳「朝內」而判條件不符（11-25 11:18、11-26 11:02 各晚 20 幾秒）；garage_turn_act 新增 transit 參數。③即時分析啟動條件加「前位空、後位有車」。
- **第 4 批模型學習（2026-11-26，V4.5）**：①頂樓 topfloor_track.py V4.3.14：11/07～11/26 共 976 段影片重播評估，上樓起點門檻 up_start_max 0.66→0.63（誤判少約三成、漏判多約 2%），去向模型 DEST_LR 重訓 v4＋門檻 0.55／0.45（留一日驗證判對 321→332、判錯 80→73）；下樓維持只記錄。②車庫 garage_car_watch.py：車頭朝向投票穩定化（7 票中 5 票才改、剛到位取多數；後位 Luxgen 朝向跳動 78→10 次）。細節見 scripts/dev_tools/TRAINING_LOG.md。
- **地震預警 LINE 截圖／詳情門檻 3→2 級（packages/v42_eew_detail.yaml V4.2.4，2026-12-02）**：12-02 20:03 預估 2 級有感地震，LINE 只收到預警卡、沒有截圖卡；input_number.eew_line_min_level 預設改 2（YAML 有 initial，重啟會被設回，所以改檔案）。小地震也會用掉 LINE 額度。
- **HA 2026.12.0 相容修正：移除 lovelace `mode: storage`（configuration.yaml，2026-12-03）**：2026.12 起 lovelace 的 mode 選項已移除（啟動時報 `The 'mode' option near configuration.yaml:567 has been removed`），預設本來就是 storage，直接刪除，儀表板行為不變。另：aqara_gateway 自訂整合 __init__.py 的 sw_version 改成 str()（本機補丁、不在 repo，HACS 更新會被蓋掉；備份 __init__.py.bak_20261203）。
- **車庫影像辨識排隊逾時修正（Garage Vision add-on 0.6.0、garage_turn_rt.py／garage_turn_signal.py，V4.5，2026-12-05）**：add-on 原本整個分析包在一把鎖裡、一次只做一件事；方向燈即時分析每 0.7 秒送一次完整分析、最長連續 45 秒，車輛畫面分析（約 2 秒）、樓梯口人流、上車確認排隊超過用戶端 20 秒逾時（12-05 15:56～16:04 每 45 秒一次 BrokenPipe，12-01 起就有），用戶端放棄後 add-on 仍照樣算完，越排越久。①add-on 同時最多 2 件分析（`INFER_SLOTS`），人物結果改直接回傳（原本放全域變數，同時處理會互蓋）、車牌 OCR 單獨上鎖；②`prio=low`（方向燈即時分析的車身框）同時只做 1 件、有一般請求在等時先讓位；③`wait=秒數`（預設 15）排不到回 503 busy；④排到時用戶端已斷線就不算；⑤`boxes=1` 只回偵測框（不跑 CLIP 身分／車型，方向燈分析與上車確認改用）；⑥回傳斷線只計數、每 10 分鐘有異常才印一行摘要；⑦`GET /stats` 看處理量、等待與耗時。壓力測試（方向燈低優先連續送＋姿態每 0.3 秒＋完整分析每秒）：全部成功、最長等待 1.9 秒（原本會超過 20 秒）。方向燈即時分析另加：串流卡住時最晚 `--max`＋5 秒強制結束 ffmpeg（12-05 一次超過 HA 60 秒上限被中止）、偵測到後補看人數的逾時 20→8 秒。
- **車庫攝影機跨線 webhook 接收（104-7車庫攝影機跨線記錄AI V1.0.0，V4.5，2026-12-05）**：UniFi Protect 警報管理員的車庫跨線規則會打 `garageinline`／`garageoutline`，HA 沒有對應 webhook，日誌一直出現「unregistered webhook」。新增 104-7 接收（只限區網）：寫活動紀錄、送出事件 `garage_line_cross`（direction: in／out）供之後當佐證；不控制設備、不發通知。
- **LINE 內容 emoji 變成無效字元（21B V4.0.2、100C1 V4.0.1、100C2 V4.0.1、104-3 V4.3.3、106 V4.1.6、107 V4.3.3、08-6 V4.0.1、統一通知AI V4.0.1，V4.5，2026-12-05）**：Jinja 的 `tojson` 會把 🛜🚪🚗🟥 這類 emoji 跳脫成 `🛜` 代理對，HA 再把結果解析成清單時變成兩個無效字元，紀錄器存不了這則事件（12-05 13:12「str is not valid UTF-8: surrogates not allowed」）。LINE payload（與 notify_dispatch 的 body_lines）改用 HA 的 `to_json`（不跳脫），訊息內容不變。
- **21B 客廳電風扇異常告警（V4.0.2，V4.5，2026-12-05）**：①維護模式（網路設備剛重開機）期間不告警、不廣播（12-05 13:12 AP 重開，風扇離線 1 分鐘就廣播「電源連線異常」）；②移除重複的 HA 通知（同一事件原本發兩則）與永遠成立的 if；③廣播音量改用 announce 的 `volume: 0.8`（播完自動還原），不再固定把客廳 HomePod 設回 0.5；④LINE 文字拿掉 🛜。
- **22 頂樓電風扇有效溫度範圍檢查（V4.1.8，V4.5，2026-12-05）**：12-05 13:10 網路設備重開，HomePod 判失效、頂樓冷氣整合連不上（目前溫度 0），t_eff 退回 0°C，寫入 `input_number.rooftop_effective_apparent_temperature`（10～50）失敗，自動化中斷報錯 6 次。t_eff 要在 10～50°C 才算有效，否則維持現況。
- **自訂整合 HA 2027 棄用項目本機補丁（2026-12-05，`custom_patches/ha2027_deprecations_apply.py`）**：HA 2027.5 移除 `CONN_CLASS_*`、2027.11 移除氣候實體的 `temperature_unit／current_temperature／target_temperature`、2027.12 移除 `UNDEFINED／UndefinedType`。補丁：opencwb、tapo、line_bot、terncy 的 config_flow 拿掉 `CONNECTION_CLASS`；terncy 改用 `Undefined`、`_attr_native_temperature_unit`；tapo TRV 改用 `native_*`。custom_components 不在 git，HACS 更新會蓋掉——更新後在主機執行 `python3 /homeassistant/custom_patches/ha2027_deprecations_apply.py`（可重複執行，已改過的會略過；差異檔在 `custom_patches/ha2027_deprecations/`）再重啟。
- **UniFi Network 舊實體清理（2026-12-05）**：UniFi Network 11 更新後，舊的 26 個實體（6 個 WiFi、18 個流量規則、2 個 BC WiFi）變成孤兒（unavailable），新實體多了 `_2`。已刪除孤兒，17 個流量規則與 BC WiFi 的 `_2` 改回原本 entity_id（`switch.unifi_network_*`、`sensor.chiangwifi_bc_clients`、`switch.chiangwifi_bc_enabled`）；一般 WiFi 維持新名稱（`sensor.chiangwifi_clients`、`switch.chiangwifi_enabled`…）。自動化與儀表板都沒有引用。SurfacePro4_Remote 規則已不存在，未保留。
- **3D 平面圖全部家具模型精緻化、UI 版號 UI4.5（floorplan-v4-3d.js V4.2.0，V4.5，2026-12-05）**：①新增圓角方塊（水平／垂直圓角分開，配合高度方向被壓扁的比例），床墊、被子、枕頭、沙發座墊／靠墊、扶手、洗衣機、浴缸、空氣清淨機、印表機、冷氣、鞋子等改成柔和圓角。②各類家具補細節：床（踢腳陰影、床墊、垂到兩側的被子、反折床單、床尾巾、軟包床頭板）；桌子（倒角桌面、桌下牙板、咖啡桌下層、長書桌抽屜櫃、大理石紋）；椅子（辦公椅五爪腳輪、氣壓棒、扶手、腰靠；餐椅橫撐與座墊）；沙發（分段座墊與靠墊、矮腳、抱枕，L 型相接處不畫扶手）；衣櫃／櫃子／檯面（踢腳內縮、對開門與門縫、抽屜列、把手、頂飾板、檯面圓邊）；書櫃（書本、收納盒；車庫層改成收納箱與罐子）；馬桶（水箱蓋與沖水鈕、往下收的馬桶座、座圈、免治機身與側控）；洗手台（門片把手、檯面、面盆、龍頭）；淋浴間（鉻框、頂桿、雨淋花灑、置物架與瓶子）；盆栽（盆緣、土、多團葉叢與枝幹）；花槽（花朵）、方格書櫃（書與布收納盒）、抽屜櫃、綠色鐵櫃（抽屜、標籤）、白板（鋁框、筆槽）、腳踏車（輪圈、齒盤、曲柄踏板、把手套）、水桶（加強筋、提把）、電扇（扇葉）、廚房（門縫、抽屜線、上櫃把手、鵝頸龍頭、爐圈）、冰箱（製冰口）、畫框（襯紙）等。③家具正面判斷改良：外牆圈不再被忽略、細長家具只在兩條長邊選正面（原本 3F 長衣櫃的門會跑到短邊）；5F 書房圓形水槽改放在實際檯面高度（原本被檯面蓋住）。④效能：靜態家具建好後依材質合併成少數網格（描邊線合成一條），2F 繪製呼叫 579→384、三角形約 1.5 萬→3.8 萬（iPad 可負荷）；車子不合併（會換車種、亮燈）；單件家具出錯只略過那件。⑤UI 版號 UI4.1.5→**UI4.5**：3D 卡片左下角、`alert-popup.js`、`smart-home.yaml` 註解、Kiosk 對應檔案（`web/local/floorplan/v4/*.js`、`panel_page.html`，舊檔備份 `.bak_ui415`）。
- **客廳電風扇誤報修正、新增「維修廣播關閉功能」（21B V4.0.3、21A V4.4.4、統一廣播AI V4.3.7、頂樓情境廣播 V4.3.4、00-2N V4.0.0，V4.5，2026-12-05）**：①原因：12-05 21:49～22:35 客廳電風扇（zhimi.fan.sa1，192.168.68.60，xiaomi_miio_fan 本機連線）Wi-Fi 不穩，HA 主機 ping 風扇 95～100% 掉封包（路由器、NAS 都是 0%），本機連線斷 93 秒、191 秒就超過 21B 的 1 分鐘門檻，所以風扇明明在轉卻廣播「電源連線異常」兩次。②21B：離線改為持續 5 分鐘才告警、離線告警 30 分鐘內只發一次、訊息依原因區分（連線中斷超過 5 分鐘／防關閉模式下被關閉）。③21A：兒童鎖只在風扇目前的 child_lock 跟目標不同時才送指令（原本每次溫濕度變動都送，每小時約 240 次 miio 指令，風扇離線時每次都逾時、塞滿排隊）。④新增 `input_boolean.maintenance_broadcast_mute`（維修廣播關閉功能，packages/v45_broadcast_mute.yaml）：開啟時統一廣播（script.announce）與頂樓情境廣播一律不播（含緊急、地震、保全、手動廣播；不閃氣氛燈、不調音量，只寫日誌），HA 與 LINE 通知照常；網關警報器（alarm_control_panel）不受影響。開啟期間由 00-2N維修廣播關閉提醒AI 在 HA 通知欄放常駐提醒，HA 重開機後會重新放上（SOP-20）。自動化管理面板「手動廣播 → 廣播音效」與「系統 → 維護模式」可切換。
- **3D 平面圖 1F 卡頓修正（floorplan-v4-3d.js V4.2.1，V4.5，2026-12-05）**：①主因：Tesla 車模玻璃是折射玻璃（KHR_materials_transmission），three.js 只要畫面上有它，每一幀都要先把整個場景多畫一次當折射背景，第一次切到 1F 還要多編譯 17 個著色器；改成一般半透明玻璃（外觀幾乎相同）。②車內內裝與煞車卡鉗不投影（影子被車身擋住）。③背景預熱：樓層與車模都載入後，閒置時先編譯著色器，再一層一層把幾何上傳到 GPU（拖曳中延後）。④全棟／單層共用同一個解析度（1.5），切換時不再重新配置畫布。實測（CPU 降速 4 倍模擬平板）：第一次點 1F 214 ms→12 ms、1F 每幀三角形 73 萬→37 萬、繪製呼叫 482→255、旋轉時每幀 20～27 ms→4～8 ms、全棟↔1F 切換 95～100 ms→12～16 ms。HA 與 Kiosk（`web/local/floorplan/v4/floorplan-v4-3d.js`，舊檔備份 `.bak_v420`）已同步。
- **總維修模式（00-2O總維修模式AI V4.0.0、00-2N V4.0.1、自動化管理面板「維修模式」區，V4.5，2026-12-05）**：新增 `input_boolean.maintenance_master`（總維修模式，packages/v45_maintenance_master.yaml）。打開時先把各維修相關狀態原本的值記在 `input_text.maintenance_master_snapshot`（JSON），再全部打開：①LINE 測試模式 `input_boolean.line_bot_test_mode`（LINE 只送測試 ID，不送家人群組）；②維修廣播關閉 `input_boolean.maintenance_broadcast_mute`（所有廣播不播）；③緊急三擊維修暫停 `input_boolean.emergency_triple_press_pause`（05G 照樣 2 小時自動恢復）；④維護模式 `input_datetime.maintenance_until` 延到 30 天後（`binary_sensor.maintenance_active` 開，略過連線／斷線類通知）。關閉時全部恢復成打開前的狀態（含維護模式原本的結束時間），記憶清空。開啟期間 HA 通知欄放常駐提醒（00-2N 的廣播提醒此時不重複顯示），HA 重開機後開關、記憶與提醒都保留（SOP-20）。自動化管理面板總覽新增「維修模式」區（總開關＋上述各開關＋維護模式狀態與結束時間），系統分頁「維修與維護模式」小組也列出；原本放在「廣播音效」的維修廣播開關移到這一區。實測開→關各一輪，四項都正確開啟並恢復原狀。
- **3D 平面圖手機也預設顯示名稱（floorplan-v4-3d.js V4.2.2，V4.5，2026-12-05）**：原本畫面寬度 < 768（手機）預設只顯示圓形圖示、要按「名稱」才出現文字（只有全棟會自動顯示）；改成所有裝置（含手機）一律預設顯示名稱，切樓層、旋轉畫面、改變視窗大小都不再依寬度自動關掉。手動按「名稱」切換過，同一個瀏覽工作階段內照使用者的選擇。放不下的名稱仍會自動縮成圓形圖示，不會互相重疊。手機尺寸（390×844）實測 1F／2F／3F 名稱都正常顯示。HA 與 Kiosk（舊檔備份 `.bak_v421`）已同步。
- **3D 平面圖 V4.2.3：Luxgen N7 輪子精緻化＋側欄偶發淡色殘影（floorplan-v4-3d.js V4.2.3、luxgen_n7.glb V2，V4.5，2026-12-05）**：①車模（`C:\ai_lab\n7\make_n7.py` V2，舊版留 `make_n7_v1.py`／`luxgen_n7_v1.glb`）：原本檔案沒有法線，three.js 只能平面著色，輪胎、玻璃、車身一格一格；現在依 35° 折角輸出平滑法線。輪胎改旋轉體（圓弧胎肩、外鼓胎壁、兩條胎紋溝）；輪圈改雙五輻（輻條由輪轂往外加寬、內凹造型、輪圈唇邊），輻條間看得到煞車碟盤與卡鉗；輪拱開口改沿圓弧切齊（原本鋸齒），內側加黑色內襯（原本露出白色車身，近看像一塊灰色方塊）；黑色輪拱飾條改封閉實體並貼合車身曲面（左側原本法線朝內被剔除，只剩細線）；側裙不再穿過輪拱（原本被拉成尖刺）；尾燈等燈條改連續條帶（原本一格一格像虛線）。三角形 7.9 萬→8.6 萬。車模快取版號 v438b→v45a（換新網址，各裝置不會拿到舊快取）。②側欄（時間／天氣／空品／保全／攝影機按鈕／成員）原本 HA 任何狀態變動都整塊重建（實測 50 次無關更新造成 204 次 DOM 重建），偶爾在 Safari／HA App 留下重畫一半的殘影（攝影機 1F／5F 按鈕字和圖示變很淡，重新整理才正常）；改成內容真的有變才重畫（同樣 50 次只剩時鐘 1～2 次），攝影機按鈕按下效果改用底色、不用濾鏡／縮放。HA 與 Kiosk（舊檔 `.bak_v422`、`models/luxgen_n7.glb.bak_v1`）已同步。
- **1F 車庫移除腳踏車（floorplan_src/furniture.yaml → map3d_landscape／portrait.yaml，V4.5，2026-12-05）**：依使用者要求移除車庫南側兩台腳踏車（藍、紅）。改來源 `floorplan_src/furniture.yaml`（不是手改產生檔），`generate_floorplan_v4.py build3d` 重新產生，比對只少了兩台腳踏車；已 touch smart-home.yaml。Kiosk `web/cfg/map3d_*.json` 同步（舊檔 `.bak_v45bike`）。2F 飛輪健身車（spin_bike）不受影響。
- **notify_body.jinja V4.3.16：LINE 兩欄資訊格斷字修正＋電風扇卡片配合 21B V4.0.3（V4.5，2026-12-05）**：兩欄資訊格（cd_grid）原本固定兩兩並排，值太長時在半寬格子裡斷字（例如「電源連線異／常」）。新增 `tw()` 估字寬（中文／全形 1、英數 0.55），任一格放不進半寬（md 5 字、sm 6 字、xs 7 字、xxs 8 字）就各自獨佔一行，其餘照舊並排。客廳電風扇卡片配合 21B V4.0.3 新訊息：「連線中斷超過 N 分鐘」→ 標題「客廳電風扇連線中斷」、狀態「連線中斷」＋持續時間；新增「防關閉模式下被關閉」卡片（狀態「被關閉」、模式「防關閉模式」）。舊訊息「電源連線異常」仍相容。只用樣板渲染測試，沒有實際發送 LINE。
- **08-5N書房感應器右側當機偵測AI V4.0.0（新增）＋ packages/v45_study_pir_watch.yaml（V4.5，2026-12-05）**：書房感應開關（TERNCY-PP01）右側（書房側）PIR 偶爾「當機」：裝置沒有離線、左側與照度正常，只有右側不再回報（40 天紀錄：11-10 23:54～11-12 23:18 約 47 小時、12-04 20:23～12-05 23:23 約 27 小時，期間左側各觸發 102、38 次）。新增偵測：攝影機書房門口跨線時，右側在跨線前 30 秒到後 2 分鐘都沒有感應、且左側 PIR 或攝影機同時看到人 → 發 HA 通知「頂樓書房感應器右側沒反應」（一般級、不發 LINE），同一次當機只通知一次；右側恢復感應 → 自動移除通知並發資訊級「已恢復」（含沒反應多久）。回測 354 次有效跨線只有 2 次右側沒感應，正好是這兩次當機（沒有誤報）。排除 HA 重開機／自動化重載 3 分鐘內、重開機還原的跨線時間、整合剛重載、維護模式期間。新 helper：`input_boolean.topfloor_study_pir_right_fault`（已通知旗標，可手動關閉重置）、`input_datetime.topfloor_study_pir_right_fault_at`（右側最後正常時間）；不設 initial（SOP-20），HomeKit 橋接器採明確清單不會加入。原有 08-5J 失聯檢查（左側 72 小時）不變。只用樣板渲染驗證，沒有實際觸發通知。
- **防下樓「手動開啟（直到關閉）」（V4.5，2026-12-06）：packages/v43_anti_down.yaml V4.3.10、08-7B二樓夜間防下樓AI V4.3.11、08-8A廚房感應燈AI V3.4.2、100A自動啟動到家早安情境AI V4.3.7、800-14 V4.2.5、800-開關系列-9B（UI）V4.3.11**：新增 `input_boolean.anti_down_manual`「二樓夜間防下樓｜手動開啟（直到關閉）」。開啟後不看時間窗（時間、晚安情境、熟睡鎖、二樓人員、今晚解除、家人寬限期、總開關），08-7B 一律執行防下樓：二樓客廳／餐廳／廚房燈、二三樓與三樓樓梯燈、電視、客廳電風扇一打開就關掉並廣播，開啟當下先掃一次殘留的燈，直到手動關閉為止。緊急狀況（緊急模式快照、eq99、緊急判斷開關、30 分鐘內地震預警、煙霧／CO 警報）、氣氛燈提醒、噪音警告進行中仍不擋；手動模式的廣播不念「睡覺時間到早上幾點」。其他配合防下樓的判斷一起改成「時間窗 on 或手動開啟」：08-8A 感應不開廚房燈（兩支開燈自動化）、100A 不自動啟動到家／早安情境、800-14 客廳主開關下1 雙擊不開二三樓樓梯燈、9B 四個按鈕單擊不開全部樓梯燈。`binary_sensor.anti_down_window` 樣板不變（樣板改了要重啟才生效），只重載 input_boolean 與自動化；不設 initial（重開機後維持開／關，SOP-20）。只用樣板渲染驗證條件，沒有實際觸發防下樓廣播。
- **08-7E噪音警告AI V4.3.6（V4.5，2026-12-06）**：噪音警告開關開著期間，廚房燈（switch.chu_fang_deng）不斷開關閃爍（亮 1 秒、滅 1 秒），直到開關關閉才停，停止後廚房燈回到警告前的開／關。開關不再於廣播播完後自動關回（要手動關閉，Apple 家庭或面板都可以）；廣播與二樓紅燈閃爍（script.noise_warn_flash）仍只在打開時做一次，廚房燈在紅燈閃完後才開始閃（避免兩邊搶同一顆燈）。保險：「08-7E噪音警告｜開太久自動關閉」由 3 分鐘改 10 分鐘，迴圈本身最多 400 輪（約 13 分鐘）；HA 重啟時開關若是 on 直接關回（不重新廣播、不閃燈）。噪音警告進行中 08-7B 防下樓不處理（原本就有），不會和閃爍互搶。沒有實際按噪音警告測試（不做真的警報廣播）。
- **topfloor_track.py V4.3.15：第 5 批影片學習（V4.5，2026-12-06）**：用 11/26 10:20～12/05 頂樓攝影機錄影 379 段（YOLO11m-pose 每秒 2 張）重新評估。上樓起點 `up_start_max` 0.63→0.60：新影片 293 段（去重）誤判上樓 18→16、抓到 79→79；第 4 批 745 段誤判 34→32、抓到 185→183（0.56 誤判更少但第 4 批漏判多 5 段，取折衷）。去向模型 DEST_LR 用第 1～5 批重訓沒有比較好（追蹤器重播 117→116），維持 v4 與門檻 0.55／0.45；下樓判斷在新影片上召回 0.41／精確 0.39，仍只記錄不動作。12-04 20:23～12-05 23:24 書房感應器右側當機期間的書房／書桌標籤不可靠，已排除。追蹤器每張快照由 shell_command 呼叫，替換檔案即生效、不用重啟。訓練紀錄 scripts/dev_tools/TRAINING_LOG.md。
- **Garage Vision 車位模型 occ_model v4（V4.5，2026-12-06）**：加入 11/07 18:00～12/05 車庫影片 14,940 張（每 4 秒一張、29 天）重新訓練，依日期留一和 v3 比較：困難正樣本（有人擋在車前等）很有把握判有車 前位 18→20/38、後位 8→12/13；很有把握比例 前位 97.8→98.0%、後位 99.5→99.8%；很有把握卻判錯 前位 1→2（兩張都是機率 0.19～0.21 的邊緣困難樣本，v3 也是 0.15～0.21）、後位 0→0。已換上 add-on `/data/occ_model.json`（依檔案修改時間自動重新載入，不用重啟 add-on；v3 備份 `/data/occ_model_v3_backup.json`），repo `addons_src/garage_vision/occ_model.json` 同步。部署後 metrics 前位 Luxgen、後位 Tesla 仍判有車，沒有跳動。測試沒有開鐵門。
- **AI 4.5 發布（2026-12-06）**：V4.4.7 之後：頂樓上下樓／去向判斷多項修正與第 4、5 批影片學習；車庫自動關門與按鈕關門安全改善（等廣播播完、可取消、路人不拖慢、關門途中不送開門）、後位移前位馬上開門、影像辨識排隊逾時修正、攝影機跨線 webhook、車位模型 v4；LINE emoji 與兩欄斷字修正；客廳電風扇告警與誤報修正、維修廣播關閉與總維修模式；書房感應器右側當機偵測；防下樓「手動開啟（直到關閉）」；噪音警告廚房燈持續閃爍；3D 平面圖家具精緻化（UI4.5）；HA 2026.12 相容與 2027 棄用補丁。
- **噪音警告閃燈後餐廳燈留在紅色（氣氛燈AI：mood_alert_restore_off V4.2.4，V4.5，2026-12-06）**：噪音警告閃燈（script.noise_warn_flash）結束時，要把二樓 10 顆原本關著的燈泡顏色寫回再關（mood_alert_restore_off，每顆一個執行），但這支腳本同時執行上限是 8，第 9、10 顆直接被丟掉（Maximum number of runs exceeded）。12-06 08:24～08:50 家人連按 4 次噪音警告後，餐廳燈 2（f618）、餐廳燈 3（c8d3）停在紅色模式（light.mode=1），下次開燈會亮紅色。上限改成 16，並已用同一支腳本把這兩顆寫回色溫 4784K（短暫亮約 3 秒後關回）；其他 8 顆本來就正常。
- **車庫車輛畫面分析AI V4.5.1（packages/v42_garage_cars.yaml，2026-12-06）**：攝影機無法使用（UniFi 更新／重開）時直接略過這一輪。原本照樣截圖、等 10 秒逾時後留下「Unable to get snapshot」錯誤日誌（12-03 15 次、12-04 5 次、12-05 2 次）；分析程式本來就會略過過期快照，所以只影響日誌。攝影機恢復後下一輪（每分鐘）照常分析，重載後已確認正常執行。
- **3D 平面圖 V4.2.4：未知車輛車模補上法線（floorplan-v4-3d.js V4.2.4、sedan／suv／motorcycle.glb V2，UI4.5，2026-12-06）**：房車、休旅車、機車三個程式建的車模原本沒有法線，three.js 只能平面著色而一格一格；建模程式（`C:\ai_lab\n7\make_generic_cars.py`、`make_moto.py` V2）匯出時加上平滑法線（35° 以上折角保留銳利），外形與材質名稱不變。車模快取版號 v45a → v45b，HA 與 Kiosk 已同步（Kiosk 舊檔 `.bak_v423`、`*.glb.bak_v1`），HA App／Kiosk 重新整理即生效。
- **噪音警告廣播完自動關回、防下樓廣播時廚房燈閃爍（08-7E V4.3.7、08-7B V4.3.12、packages/v43_anti_down.yaml V4.3.11，V4.5，2026-12-06）**：①08-7E：廚房燈只在廣播期間閃爍——二樓紅燈閃完後廚房燈亮 1 秒、滅 1 秒，廣播流程結束（含排隊、播放、音量還原）就停，廚房燈回到警告前的開／關，噪音警告開關自動關回（V4.3.6 要手動關，12-06 09:27 廣播完一直開著、廚房燈閃了 10 分鐘才被保險關掉）；保險自動關閉 10 分鐘 → 3 分鐘。②08-7B：執行防下樓警告廣播時，廚房燈持續閃爍直到廣播流程結束，之後廚房燈關閉；仍是非阻塞呼叫（新 script.anti_down_announce_blink），不拖慢下一次關燈。閃爍期間廚房燈被閃爍腳本打開不算有人開燈（自動化條件在觸發當下就排除，不排隊），同時有人開其他燈照常關，但不去關正在閃的廚房燈。③新增共用 script.anti_down_kitchen_blink（廚房燈持續閃爍，呼叫端 script.turn_off 停止，保險最多 3 分鐘）。只用樣板驗證條件並重載，沒有實際觸發噪音警告或防下樓廣播。
- **AI 4.5 重新發布（2026-12-06）**：V4.5 發布後再併入：噪音警告廚房燈只在廣播期間閃爍、廣播完自動關回；防下樓警告廣播時廚房燈持續閃爍到廣播結束；噪音警告閃燈後餐廳燈留紅色修正（mood_alert_restore_off 上限 8→16）；車庫攝影機無法使用時略過車輛分析（不再截圖逾時）；未知車輛車模補上平滑法線。Release V4.5 改指向新的提交並更新說明。
- **防下樓「家人 WiFi 晚到補開」（08-7B V4.3.13、packages/v43_anti_down.yaml V4.3.12，V4.5，2026-12-06）**：家人寬限期的兩個來源（二樓人員辨識 `matched_people`、家人位置 `sensor.at_home_*_location`）都是看手機連到哪台 UniFi AP，人下到二樓後手機還連著樓上的 AP，這段期間家人開的燈會被關掉。10/22～12/06 紀錄 103 次「二樓第一個動作 → 手機換到客廳 AP」：中位數 32 秒、75% ≤ 60 秒、85% ≤ 2 分、93% ≤ 3 分、最慢 6.5 分（Jerry 中位數 12 秒但最慢 6.5 分、Kenny 40 秒、Iris 61 秒）；夜間被擋的 Jerry 案例延遲 9～225 秒。家裡沒有三樓臥室門或樓梯人體感應器可更早分辨是不是 Iris，所以不延遲關燈（Iris 開燈仍立刻關），改成事後補開：08-7B 在時間窗內（非手動模式）有人開燈被關掉後，用 script.turn_on 把關掉的燈／開關／電風扇交給新 `script.anti_down_family_restore`（mode restart，等待項目存在 `input_text.anti_down_restore_pending`，每次合併、計時從最後一次關燈算起）；`input_number.anti_down_family_restore_min`（預設 7 分鐘，0＝停用）內 `input_datetime.anti_down_family_seen` 更新（家人在二樓／車庫出現）或 Kenny 頂樓下樓，且時間窗已變 off、沒有手動開啟，就把仍關著的項目打開（電視不補開；防下樓廣播閃爍中先等閃完），記到 `input_text.anti_down_last` 與日誌。只重載 input_number／input_text／script／自動化；用一盞本來就亮著的燈走完整流程（等待 → 家人出現觸發 → 時間窗檢查 → 沒有要補開的項目而停止），沒有開關任何設備，也沒有觸發防下樓廣播。
- **防下樓「先確認是誰再執行」（08-7B V4.3.14、packages/v43_anti_down.yaml V4.3.13，V4.5，2026-12-06）**：使用者決定延遲 45～60 秒確認是誰。時間窗內有人開燈（非手動模式）先不關，08-7B 用 script.turn_on 啟動新 `script.anti_down_identify`（mode single，確認期間再開燈不重複計時），最多等 `input_number.anti_down_identify_delay_sec`（預設 60 秒，0＝不等、立刻關）：①家人（Iris 以外）被認出、時間窗變 off → 不關燈，記到 `anti_down_last`／日誌；②Iris 手機已連到二樓 AP（`matched_people` 有 Iris）→ 馬上當作 Iris；③時間到都沒認出 → 當作 Iris。②③ 記下 `input_datetime.anti_down_iris_judged_at` 並發 `anti_down_identify_done` 事件，08-7B（新觸發 judged）才關燈、廣播、登記家人 WiFi 晚到補開。當作 Iris 之後 `input_number.anti_down_iris_hold_min`（預設 10 分鐘）內再開燈直接關不再等，每關一次重新計時；之後家人出現仍由 anti_down_family_restore 補開。時間窗開始、手動開啟、HA 重啟的掃除照舊立刻關。依據：夜間家人延遲 45 秒認出 93%、60 秒 96%；Iris 夜間手機換到客廳 AP 的 11 次都有實際二樓活動（沒有誤跳），可當作「確認是 Iris」。取捨：確認期間（最多 60 秒）Iris 開的燈會亮著。等待結束後先等 1 秒讓時間窗樣板更新再判斷，避免「Jerry, Iris」同時出現時誤判。重載 input_number／input_datetime／script／自動化；白天時間窗關閉下執行確認腳本，走「認出家人、不關燈」路徑（測試寫入的 anti_down_last 已改回原值），並用樣板驗證五種情境分流；judged 事件沒有實際送出測試（主機 API 送事件未獲權限），已確認 HA 載入的設定含此觸發。沒有開關任何設備、沒有觸發廣播。
- **AI 4.5 重新發布（第 2 次，2026-12-06）**：再併入防下樓「先確認是誰再執行」（有人開燈先等最多 60 秒，認出家人就不關；Iris 手機在二樓或沒認出才當作 Iris 關燈＋廣播，之後 10 分鐘內直接關）與「家人 WiFi 晚到補開」（關燈後 7 分鐘內家人出現就補開）。Release V4.5 改指向新的提交並更新說明。
