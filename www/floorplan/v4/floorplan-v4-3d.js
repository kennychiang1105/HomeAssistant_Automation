/* Floorplan V4.2.9 (UI4.6.0) - real 3D view
 * V4.2.9（2026-12-29，AI 4.6）：3D 畫面建立失敗時自動重試：①一般設定 ②釋放不在畫面上的舊卡片後再試 ③省資源設定（關反鋸齒與陰影、降解析度、
 *   改用省電顯示卡）。都失敗才顯示簡短說明＋「重試」按鈕（詳細錯誤寫在瀏覽器主控台）；失敗的卡片離開再回到畫面也會自己重試。
 * UI4.6.0（2026-12-27）：UI 版本與 AI 版本統一為 4.6.0，畫面與功能不變。
 * UI4.5.11（2026-12-26）：UI 版本與 AI 版本統一為 4.5.11，畫面與功能不變。
 * UI4.5.10（2026-12-25）：UI 版本與 AI 版本統一為 4.5.10，畫面與功能不變。
 * UI4.5.9（2026-12-17）：UI 版本與 AI 版本統一為 4.5.9（3D 左下角、警報視窗、smart-home.yaml、Kiosk）。
 * V4.2.8（2026-12-17，AI 4.5）：側欄「保全狀態」圖示顏色統一：綠＝正常（警戒中、上鎖、關閉）、藍＝打開／解除（未上鎖、鐵門開啟、
 *   保全解除、五樓警戒解除／豁免）、紅＝異常（警報、倒數、故障、離線；五樓保全警報中／嚴重故障時紅色閃爍）。3D 房門燈光顏色不變。
 * V4.2.7（2026-12-17，AI 4.5）：修正「Error creating WebGL context」。卡片移除後沒釋放 WebGL，HA 重新排版／儀表板重新載入／直橫切換
 *   累積到瀏覽器上限（iPad／iPhone Safari 很少）。現在離開畫面 20 秒就 dispose＋forceContextLoss，回到畫面再重建；
 *   同一張卡片重新設定先釋放舊的；建立失敗時先釋放已不在畫面上的舊卡片再重試一次，仍失敗才提示重新整理。
 * V4.2.6（2026-12-12，AI 4.5）：①5F 房間門口（平面圖折門 x 606.5、y 312～387）加一條保全燈光（地面燈條＋向上淡出的光幕＋地面光暈），
 *   顏色照 sensor.wu_lou_bao_quan_status（五樓保全）的 color／color2：豁免綠、嚴格警戒紫紅、警戒中紅、警戒解除綠、
 *   緊急警報紫紅＋洋紅閃、一般警報紅＋藍閃、故障黃、嚴重故障黃＋白閃（color2 有值就兩色交替）。位置可用樓層設定 security_beams 覆寫。
 *   ②側欄保全狀態在「保全系統」下面加「五樓保全」（點一下開實體資訊，圖示顏色同燈光，警報／嚴重故障時圖示閃爍）。
 * V4.2.5（2026-12-06，AI 4.5）：修正車燈光暈位置跑掉——原本光暈放在「整台車最後端（車牌／保險桿）再往後」、高度取燈材質整個範圍的中間，
 *   Tesla 的紅燈材質還包含保險桿下方的反光片，結果尾燈光暈比車身後緣再往後約 25 公分、偏低約 22 公分，浮在車外（頭燈同樣浮在車頭前方）。
 *   改成照燈材質的頂點算：車尾（或車頭）那一半、左右各取重心的高度與側向位置，前後方向貼在燈面外側；Tesla 另外排除高度分開的低群
 *   （保險桿反光片、前保險桿燈，lampGap）。左側方向燈光暈改放在方向燈（沒有後方向燈材質就放左尾燈）。第三煞車燈位置不變（Model 3 裝在後擋玻璃下緣的置物板上）。
 * V4.2.4（2026-12-06，AI 4.5）：未知車輛車模（房車 sedan.glb、休旅車 suv.glb、機車 motorcycle.glb）補上平滑法線（make_generic_cars.py／make_moto.py V2），
 *   原本沒有法線、three.js 只能平面著色而一格一格；車模快取版號 v45a → v45b，各裝置重新整理就會讀到新檔。
 * V4.2.3（2026-12-05，AI 4.5）：①Luxgen N7 車模輪子與輪拱精緻化（make_n7.py V2：補上法線、圓弧胎肩輪胎、雙五輻輪圈＋煞車碟盤、
 *   輪拱開口沿圓弧切齊＋黑色內襯、燈條改連續條帶），車模快取版號 v45a。②側欄（時間／天氣／保全／攝影機按鈕／成員）
 *   原本每次 HA 任何狀態變動都整塊重畫（一秒好幾次），偶爾在 Safari／HA App 留下重畫一半的殘影（攝影機按鈕字和圖示變很淡，
 *   重新整理才正常）；改成內容真的有變才重畫。攝影機按鈕按下效果改用底色（不用濾鏡／縮放，避免殘留合成圖層）。
 * V4.2.2（2026-12-05，AI 4.5）：手機也預設顯示名稱（原本寬度 < 768 預設只顯示圖示）；手動按「名稱」切換過就照使用者的選擇（同一個瀏覽工作階段內）。
 *   放不下的名稱仍會自動縮成圓形圖示，不會互相重疊。
 * V4.2.1（2026-12-05，AI 4.5）：修正點 1F 卡頓——Tesla 車模玻璃原本是「折射玻璃」（KHR_materials_transmission），three.js 只要畫面上有它，
 *   每一幀都要先把整個場景多畫一次當折射背景，第一次切到 1F 還要多編譯十幾個著色器；改成一般半透明玻璃。車內內裝不投影（被車身擋住，看不出差別）。
 *   樓層與車模都載入後，閒置時在背景先編譯著色器、把各樓層與車模幾何上傳到 GPU（一次一層，使用者正在拖曳就延後）；全棟／單層切換不再改變解析度（避免整個畫布重新配置）。
 * V4.2.0（2026-12-05，AI 4.5）：全部家具模型精緻化（圓角、門縫把手、軟墊枕頭、書本、葉叢等），靜態家具依材質合併網格以維持 iPad／Kiosk 效能；UI 版號 UI4.5
 * custom:floorplan-v4-3d       three.js scene extruded from the 2D plan SVGs (walls/furniture),
 *                              orbit/pinch/pan, per-light glow that follows the light colour,
 *                              stairs / windows / doors / furniture heights, roller door that follows the cover,
 *                              HTML hotspots with names (tap = toggle, hold = more-info, ✎ = drag to fix position;
 *                              positions are saved per HA user under frontend user data "floorplan_v4_positions")
 * custom:floorplan-v4-sidebar  clock + floor navigation + people at home (landscape layout)
 *
 * The selected floor is shared with floorplan-v4-controls through localStorage + a window event.
 */
const KEY = "floorplan_v4_floor";
const EVT = "floorplan-v4-floor";
const LIB = new URL("./lib/", import.meta.url).href;
// V4.3.7 車燈：程式車模是單一 MeshBasicMaterial（直接換顏色）；glTF 真車模是一組 PBR 材質（用自發光點亮，關燈時回到原本顏色）
const carLamp = (m, on, onHex, offHex) => {
  if (!m) return;
  if (Array.isArray(m)) { for (const x of m) { if (x.emissive) { x.emissive.setHex(on ? onHex : 0x000000); x.emissiveIntensity = on ? 2.2 : 1; } } return; }
  m.color.setHex(on ? onHex : offHex);
};
// V4.2.6 五樓保全燈光：預設放在 5F 房間門口（平面圖折門），樓層設定 security_beams: [{entity, x1, y1, x2, y2}] 可覆寫
const SEC_ENTITY = "sensor.wu_lou_bao_quan_status";
const SEC_BEAMS = { "5F": [{ entity: SEC_ENTITY, x1: 606.5, y1: 313, x2: 606.5, y2: 386 }] };
// 狀態實體沒給顏色時的備用色（code → [主色, 閃爍第二色]）
const SEC_COLORS = { disabled: ["#2ecc40"], manual: ["#c71585"], auto: ["#ff1a1a"], idle: ["#2ecc40"],
  alarm_emergency: ["#c71585", "#ff00ff"], alarm_important: ["#ff1a1a", "#1e6bff"], fault: ["#ffcc00"], critical: ["#ffcc00", "#ffffff"] };
const secPalette = (s) => {
  const a = s?.attributes || {};
  const fb = SEC_COLORS[a.code] || SEC_COLORS.fault;
  const c1 = /^#[0-9a-f]{6}$/i.test(a.color || "") ? a.color : fb[0];
  const c2 = /^#[0-9a-f]{6}$/i.test(a.color2 || "") ? a.color2 : (a.color ? "" : fb[1] || "");
  return c2 ? [c1, c2] : [c1];
};
let threePromise = null;
const loadThree = () => {
  threePromise = threePromise || Promise.all([
    import(LIB + "three.module.js"),
    import(LIB + "OrbitControls.js"),
    import(LIB + "SVGLoader.js"),
  ]).then(([THREE, oc, sl]) => ({ THREE, OrbitControls: oc.OrbitControls, SVGLoader: sl.SVGLoader }))
    .catch((e) => { threePromise = null; throw e; });      // V4.2.9：載入失敗不留著，按重試才會重新下載
  return threePromise;
};
// V4.1.1（2026-11-15）真車模提早載入：原本車模要等 3D 卡片建好場景（打開儀表板後約 6～7 秒）才開始下載與解析，
//   期間畫面先顯示程式畫的替代車模（不是 Tesla／Luxgen），載好才換。現在模組一載入就同步預載（與 HA 自己載入並行），
//   場景建好時通常已經準備好；準備好之前不顯示替代車模（_carHold），避免「先出現不對的車再變成真車」。
const CAR_VER = "v45b";
const CAR_FILES = { tesla: "tesla_model3.glb", luxgen: "luxgen_n7.glb", sedan: "sedan.glb", suv: "suv.glb", moto: "motorcycle.glb" };
let carGltfPromise = null;
const preloadCarGltf = () => {
  carGltfPromise = carGltfPromise || (async () => {
    const [{ GLTFLoader }] = await Promise.all([import(LIB + "GLTFLoader.js"), loadThree()]);
    const loader = new GLTFLoader();
    const base = new URL("./models/", import.meta.url).href;
    const list = await Promise.all(Object.entries(CAR_FILES).map(([kind, f]) => new Promise((ok) => {
      loader.load(base + f + "?" + CAR_VER, (gl) => ok([kind, gl.scene]), undefined, (e) => { console.warn("floorplan-v4-3d: car model load failed", f, e); ok([kind, null]); });
    })));
    return Object.fromEntries(list);
  })();
  return carGltfPromise;
};
preloadCarGltf().catch((e) => console.warn("floorplan-v4-3d: car preload failed", e));
const getFloor = (cfg) => {
  let f = null;
  try { f = sessionStorage.getItem(KEY); } catch (e) { /* ignore */ }
  return f && (cfg.floors[f] || f === "全棟") ? f : cfg.default || Object.keys(cfg.floors)[0];
};
const setFloor = (f) => {
  try { sessionStorage.setItem(KEY, f); localStorage.removeItem(KEY); } catch (e) { /* ignore */ }
  window.dispatchEvent(new CustomEvent(EVT, { detail: f }));
};

const FLOOR_GAP = 150;
const DEFAULT_PEOPLE = [
  { id: "kenny", name: "Kenny", color: "#4fc3f7" },
  { id: "elay", name: "Elay", color: "#f48fb1" },
  { id: "jerry", name: "Jerry", color: "#a5d6a7" },
  { id: "iris", name: "Iris", color: "#ffcc80" },
];
const PEOPLE_CSS = `
  .row { display:flex; align-items:center; gap:10px; padding:6px 4px; }
  .av { flex:none; width:34px; height:34px; border-radius:50%; display:flex; align-items:center; justify-content:center;
        color:#111; font:700 14px sans-serif; border:2px solid transparent; }
  .av.off { filter:grayscale(1); opacity:.45; }
  .av.on { border-color:#43a047; }
  .nm { font:600 14px sans-serif; color:var(--primary-text-color); }
  .lc { font:12px sans-serif; color:var(--secondary-text-color); }`;
const peopleHtml = (h, people) => people.map((p) => {
  const home = h.states[`binary_sensor.at_home_${p.id}`]?.state === "on";
  let loc = h.states[`sensor.at_home_${p.id}_location`]?.state;
  if (!home) loc = "離家";
  else if (!loc || ["unknown", "unavailable"].includes(loc)) loc = "在家";
  return `<div class="row"><div class="av ${home ? "on" : "off"}" style="background:${p.color}">${p.name.slice(0, 1)}</div>
    <div><div class="nm">${p.name}</div><div class="lc">${loc}</div></div></div>`;
}).join("");

class FloorplanV4People extends HTMLElement {
  constructor() { super(); this.attachShadow({ mode: "open" }); }
  setConfig(cfg) {
    this._cfg = cfg;
    this.shadowRoot.innerHTML = `<style>:host{display:block} .box{background:var(--card-background-color,#1c1c1e);
      border-radius:16px;padding:10px 12px;display:grid;grid-template-columns:repeat(2,1fr);gap:0 8px} ${PEOPLE_CSS}</style>
      <div class="box"></div>`;
  }
  set hass(h) {
    this.shadowRoot.querySelector(".box").innerHTML = peopleHtml(h, this._cfg.people || DEFAULT_PEOPLE);
  }
  getCardSize() { return 3; }
}

// friendly name -> icon (keywords from the Chinese entity names), then fallback by kind
const NAME_ICONS = [
  [/崁燈/, "mdi:light-recessed"], [/壁燈/, "mdi:wall-sconce-flat"], [/檯燈/, "mdi:desk-lamp"],
  [/床頭燈/, "mdi:lamp"], [/樓梯燈/, "mdi:stairs"], [/燈組/, "mdi:ceiling-light"], [/路燈|陽台燈/, "mdi:outdoor-lamp"],
  [/門口燈/, "mdi:coach-lamp"], [/環繞燈/, "mdi:led-strip-variant"], [/小燈/, "mdi:lamp"], [/捕蚊/, "mdi:bug"],
  [/印表機/, "mdi:printer"], [/Workstation|工作站/i, "mdi:desktop-tower"], [/網關/, "mdi:router-wireless"],
  [/homepod/i, "mdi:speaker"], [/電視/, "mdi:television"], [/空氣清淨/, "mdi:air-purifier"], [/電風扇|風扇/, "mdi:fan"],
  [/空調|冷氣/, "mdi:air-conditioner"], [/Garage|鐵門/i, "mdi:garage-variant"], [/攝影機.*人員/, "mdi:account-search"],
  [/一氧化碳/, "mdi:molecule-co"], [/甲醛/, "mdi:flask-outline"], [/空氣品質/, "mdi:air-filter"],
  [/燈/, "mdi:lightbulb"], [/插座|Plug/i, "mdi:power-socket-eu"],
];
const KIND_ICONS = {
  light: "mdi:lightbulb", switch: "mdi:lightbulb", plug: "mdi:power-socket-eu", fan: "mdi:fan",
  cover: "mdi:garage-variant", lock: "mdi:lock", climate: "mdi:air-conditioner", camera: "mdi:cctv",
  media_player: "mdi:speaker", motion: "mdi:motion-sensor", person: "mdi:account-search",
  safety: "mdi:alert-circle-outline", doorlock: "mdi:door", ap: "mdi:wifi", printer: "mdi:printer",
};
const VALUE_KINDS = ["temp", "hum", "value"];
const TOGGLE_KINDS = ["light", "switch", "plug", "fan", "cover"];
// Taiwan comfort bands (CWA-style, shifted +2 °C for indoor sensors): temperature °C and relative humidity %
const tempColor = (t) => (t < 16 ? "#4f8fff" : t < 20 ? "#4fc3f7" : t < 24 ? "#4dd0b4" : t < 28 ? "#66bb6a"
  : t < 30 ? "#ffd54f" : t < 32 ? "#ffa726" : t < 35 ? "#ff7043" : "#e53935");
const humColor = (h) => (h < 40 ? "#ffb74d" : h < 60 ? "#66bb6a" : h < 70 ? "#4fc3f7" : h < 80 ? "#5c8dff" : "#7e57c2");
// V4.1.6: living / dining lights get the opening animation (script.light_group_on) when switched ON from the panel
// V4.1.6: Apple Home "air quality" glyph – a dot matrix disc (centre dot + rings of smaller dots)
const aqiSvg = (cls, px) => {
  let d = `<circle cx="12" cy="12" r="2.1"/>`;
  for (const [n, rad, r] of [[6, 4.9, 1.45], [12, 8.2, 1.1], [18, 11.0, 0.8]]) {
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + (rad > 8 ? Math.PI / n : 0);
      d += `<circle cx="${(12 + rad * Math.cos(a)).toFixed(2)}" cy="${(12 + rad * Math.sin(a)).toFixed(2)}" r="${r}"/>`;
    }
  }
  return `<svg class="aqi-ic ${cls}" viewBox="0 0 24 24" width="${px}" height="${px}" fill="currentColor">${d}</svg>`;
};
const ANIM_RE = /^light\.(ke_ting_deng_zu_(quan|1_ha|2|3)|can_ting_deng_zu_1_ha|yeelink_color5_(4181|106d|fab7|8e3f|5007|2024|f21d|53ed|f618|c8d3)_light)$/;
const switchLights = (hass, ids, wantOn) => {
  const anim = wantOn ? ids.filter((e) => ANIM_RE.test(e)) : [];
  const rest = ids.filter((e) => !anim.includes(e));
  if (anim.length) hass.callService("script", "light_group_on", { entities: anim });
  if (rest.length) hass.callService("homeassistant", wantOn ? "turn_on" : "turn_off", { entity_id: rest });
};
const NAME_OVERRIDE = {
  // V4.1.6: kitchen / toilet sensors must always say which room they are in
  "binary_sensor.kitchen_motion": "廚房人體感應",
  "binary_sensor.e406bf25caa1_motion": "廁所人體感應",
  "sensor.kitchenm_wen_du": "廚房溫濕計",
  "sensor.kitchenm_shi_du": "廚房溫濕計",
  "binary_sensor.unknown_zhan_kong": "廚房空品儀 佔用",
  "sensor.tesla_charger_homekit_status": "Tesla充電樁",
  "input_boolean.er_lou_men_suo_tong_bu_kai_guan": "二樓門鎖",
  "cover.garage": "車庫鐵門",
  "switch.tp_link_power_strip_028a": "小燕網關",
  "switch.xiao_yan_wang_guan_cha_zuo": "小燕網關",
  "switch.ding_lou_homepodcha_zuo": "頂樓HomePod插座",
  "sensor.udmse_kenny_state": "UDM SE 主機",
  "sensor.switch_lite_8_poe_state": "Switch Lite",
  "sensor.ricoh_sp_c261sfnw": "RICOH 印表機",
  "sensor.u6_pro_2f_state": "U6-Pro",
  "sensor.u6_mesh_1f_state": "U6 Mesh",
  "sensor.u6_lite_3f_state": "U6-Lite",
  "sensor.u6_extender_4f_elay_state": "U6 Extender",
  "sensor.u6_iw_4f_jerry_state": "U6-IW",
  "sensor.u6_iw_5f_kenny_state": "U6-IW",
};
const cleanName = (s, d) => {
  if (NAME_OVERRIDE[d.entity]) return NAME_OVERRIDE[d.entity];
  let n = s?.attributes?.friendly_name || d.entity.split(".")[1];
  n = n.replace(/iSmartgate Garage door|Garage door/i, "車庫鐵門").replace(/\s*(High|Medium) resolution channel/i, "").replace(/\s*(灯|Plug|狀態)$/i, "")
    .replace(/^TP-LINK_Power Strip_\w+\s*/i, "").replace(/^TP-LINK_\S+\s*/, "").replace(/\s*小米智能變頻電風扇.*$/, "").replace(/小米|傳感器|感測器|環境/g, "")
    .replace(/\(Homepod\)/i, " HomePod").replace(/AsusWorkstation/i, "ASUS").replace(/Tesla Wall Connector/i, "Tesla")
    .replace(/\s*偵測到人員$/, " 人體").replace(/\s*Motion Left$/i, " 左").replace(/\s*Motion Right$/i, " 右")
    .replace(/\s*(Motion|動作)$/i, " 動作").replace(/危險$/, "");
  if (VALUE_KINDS.includes(d.kind)) n = n.replace(/溫度|濕度|有效/g, "");
  n = n.replace(/^(\S+)\s+\1/, "$1").replace(/\s+/g, " ").trim();
  return n || (s?.attributes?.friendly_name || d.entity);
};
// the floor is already selected, so "頂樓 / 五樓 …" prefixes are dropped when that keeps names unique.
// V4.1.6: room names (廚房 / 客廳 / 餐廳 …) are NOT stripped – one floor view shows several rooms, and "人體 動作" alone
// could be the kitchen or the toilet sensor.
const stripFloor = (n) => {
  const m = n.replace(/^(頂樓|一樓|二樓|三樓|四樓|五樓|車庫)\s*(?=\S{2,})/, "");
  return m.length >= 2 ? m : n;
};
const clip = (n, max = 8) => ([...n].length > max ? [...n].slice(0, max).join("") + "…" : n);
const iconFor = (s, d) => {
  const n = s?.attributes?.friendly_name || "";
  if (d.kind === "motion") return "mdi:motion-sensor";
  if (d.kind === "camera") return "mdi:cctv";
  if (d.kind === "person") return "mdi:account-search";
  for (const [re, ic] of NAME_ICONS) if (re.test(n)) return ic;
  return KIND_ICONS[d.kind] || "mdi:circle-small";
};
const POS_KEY = "floorplan_v4_positions";
const CATS = [["light", "燈光"], ["device", "設備"], ["sensor", "感測"], ["camera", "攝影機"], ["env", "環境"],
  ["stair", "樓梯"], ["people", "成員"]];
const PRESET_ICONS = { all: "mdi:view-grid-outline", light: "mdi:lightbulb-outline", device: "mdi:power-plug-outline", detect: "mdi:motion-sensor", custom: "mdi:tune-variant" };
const CAT_ICONS = { light: "mdi:lightbulb-outline", device: "mdi:power-plug-outline", sensor: "mdi:motion-sensor", camera: "mdi:cctv", env: "mdi:thermometer", stair: "mdi:stairs", people: "mdi:account-multiple-outline" };
const DETECT_FLOORS = ["2F", "5F"];                          // floors that open in 偵測; all others show everything
const PRESET_TTL = 10 * 60 * 1000;                           // a reload within 10 min keeps the chosen filter, later ones go back to the defaults
const PRESETS = [["all", "全部"], ["light", "燈光"], ["device", "設備"], ["detect", "偵測"], ["custom", "自訂"]];
const PRESET_CATS = { all: CATS.map((c) => c[0]), light: ["light", "stair"], device: ["device", "stair"],
  detect: ["sensor", "camera", "env", "stair", "people"] };
const BUSY_FLOOR = 14;                       // floors with more lights/devices than this start in 偵測顯示
const catOf = (d) => (d.kind === "light" || d.kind === "switch" ? "light"
  : ["motion", "person", "safety", "ap"].includes(d.kind) ? "sensor"
  : d.kind === "camera" ? "camera" : VALUE_KINDS.includes(d.kind) ? "env" : d.kind === "stair" ? "stair" : "device");
// one charger = sensor.tesla_charger_homekit_status (text) + sensor.tesla_wall_connector_total_power (kW)
const chargerInfo = (st) => {
  const t = String(st["sensor.tesla_charger_homekit_status"]?.state || "");
  const raw = String(st["sensor.tesla_wall_connector_status"]?.state || "");
  const plugged = st["binary_sensor.tesla_wall_connector_vehicle_connected"]?.state === "on";
  const pw = st["sensor.tesla_wall_connector_total_power"];
  let kw = parseFloat(pw?.state);
  if (!isNaN(kw) && /^w$/i.test(pw?.attributes?.unit_of_measurement || "")) kw /= 1000;
  let key = "unplugged", label = t.replace(/^無充電$/, "未插線") || "未知";
  if (/error|fault/i.test(raw)) { key = "error"; label = "異常"; }
  else if (/充電中/.test(t)) { key = "charging"; label = t.replace("充電中", " 充電中").trim(); }   // "Tesla 充電中" / "Luxgen 充電中"
  else if (/充電完成/.test(t)) { key = "done"; label = "充電完成"; }
  else if (/已連接|準備/.test(t)) { key = "plugged"; label = "已插線 · 待充電"; }
  else if (/無充電/.test(t)) { key = "unplugged"; label = "未插線"; }
  const power = key === "charging" && !isNaN(kw) ? ` · ${kw.toFixed(1)} kW` : "";
  return { key, label, power, plugged: plugged && key !== "unplugged", kw };
};
const CHARGER_TXT = { charging: "充電中", charging_reduced: "降功率充電", charging_finished: "充電完成", ready: "就緒",
  connected: "已插線", negotiating: "協商中", waiting_car: "等待車輛", not_connected: "未插線", booting: "開機中", error: "異常" };
const typeText = (s, d) => {
  const st = s.state, on = st === "on";
  const pct = s.attributes.brightness != null && on ? ` ${Math.round(s.attributes.brightness / 2.55)}%` : "";
  switch (d.kind) {
    case "light": case "switch": return `燈 · ${on ? "開" + pct : "關"}`;
    case "plug": return `插座 · ${on ? "開" : "關"}`;
    case "fan": return `風扇 · ${on ? "運轉" : "關"}`;
    case "climate": return `空調 · ${st === "off" ? "關" : st}`;
    case "media_player": return `喇叭 · ${({ playing: "播放中", paused: "暫停", idle: "閒置", off: "關" })[st] || st}`;
    case "cover": return `鐵門 · ${({ open: "開", closed: "關", opening: "開啟中", closing: "關閉中" })[st] || st}`;
    case "doorlock": return `門鎖 · ${on ? "已開鎖" : "已上鎖"}`;
    case "lock": return `門鎖 · ${st === "locked" ? "上鎖" : "解鎖"}`;
    case "motion": return `動作感測 · ${on ? "有動作" : "無"}`;
    case "person": return `人體偵測 · ${on ? "偵測到人" : "無"}`;
    case "safety": return `安全 · ${on ? "危險" : "正常"}`;
    case "camera": return `攝影機 · ${({ recording: "錄影中", streaming: "串流中", idle: "待命" })[st] || st}`;
    case "charger": return "";                                       // filled from chargerInfo() in _sync
    default: return "";
  }
};

// V4.2.7：所有建立過 WebGL 的 3D 卡片。瀏覽器同時能開的 WebGL 數量有限（iPad／iPhone Safari 約 8～16 個），
// HA 重新排版、儀表板重新載入、直橫切換都會產生新卡片，舊卡片不釋放就會累積到「Error creating WebGL context」。
const LIVE_3D = new Set();
class FloorplanV43D extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._groups = {};
    this._spots = [];
    this._ready = false;
    this._labels = true;                 // V4.2.2：所有裝置（含手機）預設顯示名稱
    this._edit = false;
    this._ovr = {};
  }
  setConfig(cfg) {
    if (!cfg.floors) throw new Error("floors is required");
    this._cfgRaw = cfg;
    if (this._renderer) this._release();             // V4.2.7：同一張卡片重新設定時，先釋放舊的 WebGL（不然每次都多佔一個）
    this._cfg = JSON.parse(JSON.stringify(cfg));     // own copy: positions can be edited
    this._floor = getFloor(cfg);
    try {
      localStorage.removeItem("floorplan_v4_labels");
      const saved = sessionStorage.getItem("floorplan_v4_labels");
      this._labels = saved !== null ? saved === "1" : true;      // V4.2.2：沒手動切換過＝顯示名稱（手機也是）
    } catch (e) {
      this._labels = true;
    }
    const order = [...Object.keys(cfg.floors), "全棟"];
    const tabs = cfg.tabs
      ? `<div class="tabs">${order.map((k) => `<button data-f="${k}">${k}</button>`).join("")}</div>` : "";
    this.shadowRoot.innerHTML = `
      <style>
        :host { display:block; }
        .tabs { display:grid; grid-template-columns:repeat(${order.length},1fr); gap:6px; margin-bottom:8px; padding-right:var(--ir, 0px); }
        .tabs button { border:0; border-radius:12px; padding:10px 2px; font:600 14px sans-serif;
                       background:rgba(120,120,128,.16); color:var(--primary-text-color); cursor:pointer; }
        .tabs button.on { background:#FFB900; color:#111; }
        .wrap { position:relative; height:${(cfg.height || "70vh").replace(/dvh/g, "vh")}; height:${cfg.height || "70vh"}; border-radius:16px; overflow:hidden;
                /* UI4.0：夜間＝暖石墨底＋琥珀色淡格線（科技感）＋底部暖光、左上淡藍光 */
                background:
                  linear-gradient(rgba(255,184,96,.055) 1px, transparent 1px) 0 0/34px 34px,
                  linear-gradient(90deg, rgba(255,184,96,.055) 1px, transparent 1px) 0 0/34px 34px,
                  radial-gradient(ellipse at 50% 118%, rgba(255,149,0,.24) 0%, rgba(255,149,0,0) 58%),
                  radial-gradient(ellipse at 8% -4%, rgba(100,190,255,.13) 0%, rgba(100,190,255,0) 46%),
                  radial-gradient(ellipse at 50% 32%, #302b26 0%, #1b1712 70%, #120f0b 100%); }
        canvas { width:100%; height:100%; display:block; touch-action:none; outline:none; }
        .spots { position:absolute; inset:0; pointer-events:none; overflow:hidden; }
        .pin { position:absolute; left:0; top:0; width:0; height:0; pointer-events:none; --off:24px;
               -webkit-touch-callout:none; -webkit-user-select:none; user-select:none; }
        .pin.hide, .pin.missing, .pin:not([style*="left"]) { display:none !important; }
        .dot { position:absolute; left:-5px; top:-5px; width:10px; height:10px; border-radius:50%;
               background:#fff; box-shadow:0 0 0 2px rgba(0,0,0,.55); pointer-events:auto; z-index:1;
               -webkit-touch-callout:none; -webkit-user-select:none; user-select:none; }
        .links { position:absolute; inset:0; width:100%; height:100%; pointer-events:none; overflow:visible; }
        .links polyline { fill:none; stroke:rgba(255,255,255,.78); stroke-width:1.5; stroke-linejoin:round; }
        .tag { position:absolute; left:0; top:0; z-index:2; display:flex; align-items:center;
               gap:6px; padding:3px 9px 3px 3px; border-radius:20px; white-space:nowrap; pointer-events:auto; cursor:pointer;
               background:rgba(20,21,25,.88); border:1px solid rgba(255,255,255,.28); color:#fff;
               user-select:none; -webkit-user-select:none; -webkit-touch-callout:none; touch-action:none; box-shadow:0 2px 8px rgba(0,0,0,.4);
               transition:scale 0.18s cubic-bezier(0.2, 0.9, 0.4, 1), filter 0.18s ease, border-color 0.2s ease, box-shadow 0.2s ease, background 0.18s ease;
               -webkit-tap-highlight-color:transparent; }
        .tag:active, .tag.tapping { scale:0.96; filter:brightness(1.18); background:rgba(36,39,47,.95); border-color:rgba(255,255,255,.45); }
        .pin.pending .tag { border-color:#FFB900 !important; animation:pin-pending-glow 1.6s infinite ease-in-out; }
        .pin.pending .ic { animation:pin-pending-breath 1.6s infinite ease-in-out; }
        @keyframes pin-pending-glow {
          0%, 100% { box-shadow: 0 0 0 1px rgba(255,185,0,.35), 0 2px 8px rgba(0,0,0,.4); filter:brightness(1); }
          50% { box-shadow: 0 0 0 2px rgba(255,185,0,.75), 0 4px 16px rgba(255,185,0,.35); filter:brightness(1.15); }
        }
        @keyframes pin-pending-breath {
          0%, 100% { filter:brightness(1); }
          50% { filter:brightness(1.3); }
        }
        .ic { width:30px; height:30px; flex:none; border-radius:50%; display:flex; align-items:center; justify-content:center;
              background:#3a3d45; --mdc-icon-size:18px; transition:background .2s;
              -webkit-touch-callout:none; -webkit-user-select:none; user-select:none; }
        .tx { display:flex; flex-direction:column; line-height:1.15; }
        .nm { font:700 12px sans-serif; }
        .ty { font:500 10.5px sans-serif; color:rgba(255,255,255,.7); }
        .sm .ic { width:26px; height:26px; --mdc-icon-size:16px; } .sm .nm { font-size:11px; } .sm .ty { font-size:9.5px; }
        .sm .tag { gap:5px; padding:2px 7px 2px 2px; } .sm .seg button { padding:7px 8px; font-size:11.5px; }
        .sm .tools button, .sm .zones button { padding:6px 8px; font-size:11px; } .sm .scn button { padding:8px 4px; font-size:12px; }
        .phone .ic { width:26px; height:26px; --mdc-icon-size:16px; } .phone .nm { font-size:11px; } .phone .ty { font-size:9.5px; }
        .phone .tag { gap:5px; padding:2px 7px 2px 2px; }
        .phone .pin.floorbadge .nm { font-size:13px; } .phone .pin.floorbadge .tag { padding:3px 9px 3px 3px; }
        .nolabels .tx, .pin.compact .tx { display:none; }
        .pin.compact .tag { padding:3px; }
        .scn button, .zones button, .tools button, .seg button, .chips button {
          transition:scale 0.18s cubic-bezier(0.2, 0.9, 0.4, 1), filter 0.18s ease, background 0.18s ease, box-shadow 0.18s ease;
          -webkit-tap-highlight-color:transparent; }
        .scn button:active, .zones button:active, .tools button:active, .seg button:active, .chips button:active {
          scale:0.96; filter:brightness(1.15); }
        /* UI4.0：白天＝暖米白底＋淡藍圖格線（科技感）＋底部暖光、右上淡藍光 */
        .wrap.light { background:
          linear-gradient(rgba(150,108,56,.075) 1px, transparent 1px) 0 0/34px 34px,
          linear-gradient(90deg, rgba(150,108,56,.075) 1px, transparent 1px) 0 0/34px 34px,
          radial-gradient(ellipse at 50% 116%, rgba(255,176,59,.26) 0%, rgba(255,176,59,0) 56%),
          radial-gradient(ellipse at 94% -2%, rgba(110,170,235,.20) 0%, rgba(110,170,235,0) 46%),
          radial-gradient(ellipse at 4% 4%, rgba(255,214,170,.35) 0%, rgba(255,214,170,0) 40%),
          linear-gradient(180deg, #fcf9f4 0%, #f3ece1 100%); }
        .wrap.light .tag { background:rgba(255,255,255,.95); border-color:rgba(0,0,0,.16); color:#16181d; box-shadow:0 2px 8px rgba(0,0,0,.16); }
        .wrap.light .tag:active, .wrap.light .tag.tapping { background:rgba(240,243,248,.98); border-color:rgba(0,0,0,.3); }
        .wrap.light .pin:not(.on):not(.trig):not(.alert):not(.env):not(.stair):not(.cam):not(.ap) .ic { background:#e4e8ef; color:#2b303a; box-shadow:inset 0 0 0 1px rgba(0,0,0,.14); }
        .wrap.light .tag { border-color:rgba(0,0,0,.24); }
        .wrap.light .ty { color:rgba(0,0,0,.58); }
        .wrap.light .links polyline { stroke:rgba(30,35,45,.55); }
        .wrap.light .dot { box-shadow:0 0 0 2px rgba(255,255,255,.95), 0 0 0 3px rgba(0,0,0,.25); }
        .wrap.light .hint { color:rgba(0,0,0,.45); } .wrap.light .ver { color:rgba(0,0,0,.4); }
        .wrap.light .tools button:not(.on), .wrap.light .chips button:not(.on), .wrap.light .zones button:not(.on) { background:rgba(255,255,255,.92); color:#16181d; box-shadow:0 1px 4px rgba(0,0,0,.14); }
        .wrap.light .seg { background:rgba(255,255,255,.92); box-shadow:0 1px 6px rgba(0,0,0,.16); }
        .wrap.light .seg button:not(.on) { color:#16181d; }
        .wrap.light .scn button:not(.on) { background:rgba(255,255,255,.94); color:#16181d; box-shadow:0 1px 6px rgba(0,0,0,.16); }
        .scn { position:absolute; left:8px; right:8px; bottom:72px; display:flex; gap:8px; z-index:4; justify-content:center; }
        .scn button { flex:1; max-width:120px; border:0; border-radius:14px; padding:10px 6px; cursor:pointer;
                      display:flex; align-items:center; justify-content:center; gap:6px; --mdc-icon-size:20px;
                      background:rgba(20,21,25,.9); color:#fff; font:700 13px sans-serif; box-shadow:0 2px 8px rgba(0,0,0,.4); }
        .scn button.on { background:#FFB900; color:#111; }
        .zones { position:absolute; left:8px; top:8px; display:flex; gap:6px; z-index:3; flex-wrap:wrap; max-width:60%; }
        .zones button { border:0; border-radius:10px; padding:7px 11px; font:600 12px sans-serif; cursor:pointer;
                        background:rgba(30,30,32,.8); color:#fff; }
        .zones button.on { background:#4fc3f7; color:#0b1a24; }
        .nolabels .tag { padding:3px; }
        .pin.on .ic { background:#FFB900; color:#111; } .pin.on .dot { background:#FFB900; }
        .pin.trig .ic { background:#ff7043; color:#111; } .pin.trig .dot { background:#ff7043; }
        .pin.alert .ic { background:#e53935; } .pin.alert .dot { background:#e53935; }
        .pin.env .ic { background:#2c4a5c; color:#9fdcff; } .pin.env.temp .ic { background:#5a3a32; color:#ffbca8; }
        .pin.floorbadge .nm { font-size:15px; } .pin.floorbadge .tag { padding:4px 12px 4px 4px; }
        .pin.stair .ic { background:#5b4a1d; color:#ffe08a; } .pin.stair .tag { border-color:rgba(255,224,138,.6); }
        .pin.person .ic { color:#111; font:700 13px sans-serif; }
        .pin.cam .ic { background:#1f4f6b; color:#bfe9ff; }
        .editing .tag { outline:2px dashed #FFB900; outline-offset:2px; cursor:move; }
        .tools { position:absolute; right:calc(8px + var(--ir, 0px)); top:8px; display:flex; gap:6px; z-index:3; }
        .tools button, .chips button { border:0; border-radius:10px; padding:7px 10px; font:600 12px sans-serif; cursor:pointer;
                        background:rgba(30,30,32,.78); color:#fff; flex:none; }
        .tools button.on, .chips button.on { background:#FFB900; color:#111; }
        .filter { position:absolute; left:8px; right:8px; bottom:12px; display:flex; gap:6px; align-items:flex-end; z-index:4; }
        .seg { display:flex; gap:2px; padding:3px; border-radius:12px; background:rgba(20,21,25,.88); flex:none;
               box-shadow:0 2px 8px rgba(0,0,0,.4); }
        .seg button { border:0; border-radius:9px; padding:8px 10px; font:700 12.5px sans-serif; cursor:pointer;
                      background:transparent; color:#fff; display:flex; align-items:center; gap:4px; --mdc-icon-size:17px; }
        .seg button[data-p="default"] { padding:8px 7px; opacity:.8; border-right:1px solid rgba(255,255,255,.18); border-radius:9px 4px 4px 9px; margin-right:2px; }
        .wrap.light .seg button[data-p="default"] { border-right-color:rgba(0,0,0,.14); }
        .tools button { display:inline-flex; align-items:center; gap:3px; }
        .phone .seg button .t:not(.keep), .phone .chips button .t, .phone .tools button[data-t="edit"] .t { display:none; }
        .phone .seg button { padding:8px 9px; } .phone .chips button { padding:8px 10px; }
        .chips button { display:flex; align-items:center; gap:4px; --mdc-icon-size:17px; }
        .chips.show { padding:5px 6px; border-radius:14px; background:rgba(20,21,25,.9); border:1px solid rgba(255,185,0,.6);
                      box-shadow:0 2px 10px rgba(0,0,0,.4); animation:chipsIn .24s cubic-bezier(.2,.9,.3,1), chipsGlow 2.6s ease-in-out infinite; }
        .wrap.light .chips.show { background:rgba(255,255,255,.94); box-shadow:0 2px 10px rgba(0,0,0,.18); }
        @keyframes chipsIn { from { opacity:0; transform:translateY(8px) scale(.96); } to { opacity:1; transform:none; } }
        @keyframes chipsGlow { 0%,100% { border-color:rgba(255,185,0,.35); } 50% { border-color:rgba(255,185,0,.95); box-shadow:0 0 0 2px rgba(255,185,0,.22), 0 2px 10px rgba(0,0,0,.35); } }
        .seg button.on { background:#FFB900; color:#111; }
        .chips { display:none; gap:6px; overflow-x:auto; scrollbar-width:none; }
        .chips.show { display:flex; }
        .chips::-webkit-scrollbar { display:none; }
        .hint { position:absolute; left:10px; top:12px; right:200px; font:11px sans-serif; color:rgba(255,255,255,.5);
                pointer-events:none; }
        .airbk { position:absolute; inset:0; z-index:39; background:rgba(0,0,0,.28); } .airbk[hidden], .airinfo[hidden] { display:none; }
        .airinfo { position:absolute; z-index:40; left:50%; top:50%; transform:translate(-50%,-50%); width:min(340px, calc(100% - 24px)); max-height:86%; overflow:auto;
                   box-sizing:border-box; padding:12px 14px 12px; border-radius:18px; background:rgba(28,28,30,.97); color:#f2f2f7; box-shadow:0 8px 30px rgba(0,0,0,.5); font-family:sans-serif; }
        .wrap.light .airinfo { background:rgba(255,255,255,.98); color:#1c1c1e; box-shadow:0 8px 30px rgba(0,0,0,.25); }
        .airinfo .hd { display:flex; align-items:center; gap:8px; margin-bottom:8px; }
        .airinfo .hd .tt { flex:1; font:700 15px sans-serif; } .airinfo .hd .x { border:0; background:rgba(120,120,128,.25); color:inherit; width:26px; height:26px; border-radius:13px; font:700 14px sans-serif; cursor:pointer; }
        .airinfo .vd { display:inline-block; padding:2px 9px; border-radius:10px; font:700 12px sans-serif; color:#fff; }
        .airinfo .rw { display:grid; grid-template-columns:1fr auto auto; align-items:center; gap:2px 10px; padding:6px 0; border-top:1px solid rgba(120,120,128,.25); font:13px sans-serif; }
        .airinfo .rw .v { font-weight:700; text-align:right; } .airinfo .rw .v small { font-weight:400; opacity:.65; margin-left:2px; }
        .airinfo .rw .g { min-width:42px; text-align:center; padding:1px 8px; border-radius:9px; font:700 11px sans-serif; color:#fff; }
        .airinfo .sm { font:12px sans-serif; opacity:.75; margin-top:8px; line-height:1.5; }
        .airinfo .ad { margin-top:8px; padding:8px 10px; border-radius:10px; font:600 12.5px sans-serif; line-height:1.5; background:rgba(120,120,128,.18); }
        .ver { position:absolute; right:10px; bottom:5px; font:600 10.5px sans-serif; letter-spacing:.3px;
               color:rgba(255,255,255,.45); pointer-events:none; z-index:3; }
        .msg { position:absolute; inset:0; display:flex; flex-direction:column; gap:10px; align-items:center; justify-content:center;
               font:14px/1.6 sans-serif; color:#aaa; text-align:center; padding:20px; z-index:2; pointer-events:none; }
        .msg b { font-size:17px; color:#f2f2f7; } .msg span { max-width:440px; color:#c7c7cc; }
        .wrap.light .msg b { color:#1c1c1e; } .wrap.light .msg span { color:#55555b; }
        .msg button { border:0; border-radius:14px; padding:12px 30px; margin-top:4px; font:700 15px sans-serif; cursor:pointer;
                      background:#FFB900; color:#111; pointer-events:auto; box-shadow:0 2px 8px rgba(0,0,0,.25); }
      </style>
      ${tabs}
      <div class="wrap"><canvas></canvas><div class="spots"></div>
        <div class="tools"><button data-t="view" title="預設視角" style="display:flex;align-items:center;justify-content:center;padding:7px 9px;"><ha-icon icon="mdi:cube-scan" style="--mdc-icon-size:18px;"></ha-icon></button><button data-t="labels">名稱</button><button data-t="edit" title="調整位置" style="display:none"><ha-icon icon="mdi:pencil" style="--mdc-icon-size:16px;"></ha-icon><span class="t"> 調整位置</span></button>
          <button data-t="reset" style="display:none">重設</button></div>
        <div class="filter"><div class="seg"><button data-p="default" title="恢復此樓層預設顯示"><ha-icon icon="mdi:restore"></ha-icon></button>${PRESETS.map(([k, n]) => `<button data-p="${k}" title="${n}"><ha-icon icon="${PRESET_ICONS[k]}"></ha-icon><span class="t${k === "custom" ? " keep" : ""}">${n}</span></button>`).join("")}</div>
          <div class="chips">${CATS.map(([k, n]) => `<button data-c="${k}" title="${n}"><ha-icon icon="${CAT_ICONS[k]}"></ha-icon><span class="t">${n}</span></button>`).join("")}</div></div>
        <div class="hint"></div><div class="zones"></div><div class="scn"></div>
        <div class="airbk" hidden></div><div class="airinfo" hidden></div>
        <div class="ver">UI4.6.0</div>
        <div class="msg" style="display:none"></div></div>`;
    this._onTabs();
    this._onTools();
    this._renderScenes();
    this._renderZones();
    this._init();
  }
  set hass(h) {
    const first = !this._hass;
    this._hass = h;
    const light = h.themes?.darkMode === false;               // follows the HA theme (light by day / dark by night)
    const admin = h.user?.is_admin === true;                   // position editing is for administrators only
    if (admin !== this._admin) {
      this._admin = admin;
      const eb = this.shadowRoot.querySelector('[data-t="edit"]'); if (eb) eb.style.display = admin ? "" : "none";
      if (!admin && this._edit) { this._edit = false; this._syncTools?.(); }
    }
    if (light !== this._light) { this._light = light; this.shadowRoot.querySelector(".wrap")?.classList.toggle("light", light); }
    if (first) this._loadOverrides();
    if (!this._ready) return;
    if (this._airInfoOpen) this._renderAirInfo();
    const now = Date.now();                       // HA pushes every state change: sync at most ~3 times a second
    if (now - (this._lastSync || 0) > 350) { this._lastSync = now; clearTimeout(this._syncT); this._sync(); }
    else { clearTimeout(this._syncT); this._syncT = setTimeout(() => { this._lastSync = Date.now(); this._sync(); }, 350); }
  }
  getCardSize() { return 8; }
  connectedCallback() {
    this._evt = (e) => {
      if (e.detail !== this._floor) { this._floor = e.detail; this._applyFloor(); }
    };
    window.addEventListener(EVT, this._evt);
    this._ro = new ResizeObserver(() => this._resize());
    this._ro.observe(this);
    // 斷線後馬上重新接上（HA 重新排版／條件卡片切換）時，上一輪的「停止」旗標還在，渲染迴圈會在下一幀自己結束，
    // 之後切樓層圖釘就不會再被定位（全部擠在左上角、3D 畫面停住）。所以重接時一定先取消停止並重新量測。
    this._stop = false;
    clearTimeout(this._relT);
    if ((this._released || this._failed) && this._cfgRaw) { this._released = false; this.setConfig(this._cfgRaw); return; }   // V4.2.7：已釋放的卡片回到畫面就重建；V4.2.9：上次失敗的也重試
    if (this._ready) { this._loop(); this._resize(); this._barDirty = true; this._dirty = true; }
  }
  disconnectedCallback() {
    window.removeEventListener(EVT, this._evt);
    this._ro?.disconnect();
    this._stop = true;
    // V4.2.7：離開畫面 20 秒還沒回來（切到別的分頁、儀表板重新載入換了新卡片）就釋放 WebGL；短暫重新排版不受影響
    clearTimeout(this._relT);
    this._relT = setTimeout(() => { if (!this.isConnected) this._release(); }, 20000);
  }
  // V4.2.7：釋放 WebGL（dispose＋forceContextLoss），讓瀏覽器把名額還回來；之後 connectedCallback 會整張重建
  _release() {
    const r = this._renderer;
    this._stop = true;
    this._ready = false;
    this._renderer = null;
    this._groups = {};
    this._spots = [];
    LIVE_3D.delete(this);
    if (r) {
      try { r.dispose(); } catch (_) {}
      try { r.forceContextLoss(); } catch (_) {}
      this._released = true;
    }
  }
  _onTabs() {
    this.shadowRoot.querySelector(".tabs")?.addEventListener("click", (e) => {
      const f = e.target.closest("button")?.dataset.f;
      if (f) { this._floor = f; setFloor(f); this._applyFloor(); }
    });
  }
  _onTools() {
    const root = this.shadowRoot;
    const sync = () => {
      root.querySelector('[data-t="labels"]').classList.toggle("on", this._labels);
      root.querySelector('[data-t="edit"]').classList.toggle("on", this._edit);
      root.querySelector('[data-t="reset"]').style.display = this._edit && this._admin ? "" : "none";
      root.querySelector(".spots").classList.toggle("nolabels", !this._labels);
      root.querySelector(".spots").classList.toggle("editing", this._edit);
      const preset = this._presetFor(this._floor);
      this._cats = new Set(preset === "custom" ? [...this._custom] : PRESET_CATS[preset]);
      root.querySelectorAll(".seg button").forEach((b) => b.classList.toggle("on", b.dataset.p === preset && b.dataset.p !== "default"));
      root.querySelector(".chips").classList.toggle("show", preset === "custom");
      root.querySelectorAll(".chips button").forEach((b) => b.classList.toggle("on", this._custom.has(b.dataset.c)));
      this._applyCats?.();
      root.querySelector(".hint").textContent = this._edit ? "調整位置：拖曳圓點到正確位置，放開即儲存" : "";
      this._barDirty = true;
    };
    const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (err) { return d; } };
    const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (err) { /* ignore */ } };
    const fresh = Date.now() - load("floorplan_v4_presets_ts", 0) < PRESET_TTL;
    this._custom = new Set(fresh ? load("floorplan_v4_custom", CATS.map((c) => c[0])) : CATS.map((c) => c[0]));
    this._presets = fresh ? load("floorplan_v4_presets", {}) : {};   // chosen preset per floor (expires after 10 min)
    const touch = () => save("floorplan_v4_presets_ts", Date.now());
    this._syncTools = sync;
    root.querySelector(".seg").addEventListener("click", (e) => {
      const p = e.target.closest("button")?.dataset.p;
      if (!p) return;
      try { navigator.vibrate?.(15); } catch (_) {}
      this.dispatchEvent(new CustomEvent("haptic", { bubbles: true, composed: true, detail: "selection" }));
      if (p === "default") delete this._presets[this._floor]; else this._presets[this._floor] = p;
      save("floorplan_v4_presets", this._presets); touch();
      sync();
      this._dirty = true;
    });
    root.querySelector(".chips").addEventListener("click", (e) => {
      const c = e.target.closest("button")?.dataset.c;
      if (!c) return;
      try { navigator.vibrate?.(15); } catch (_) {}
      this.dispatchEvent(new CustomEvent("haptic", { bubbles: true, composed: true, detail: "selection" }));
      if (this._custom.has(c)) this._custom.delete(c); else this._custom.add(c);
      save("floorplan_v4_custom", [...this._custom]); touch();
      sync();
      this._dirty = true;
    });
    root.querySelector(".tools").addEventListener("click", (e) => {
      const t = e.target.closest("button")?.dataset.t;
      if (!t) return;
      try { navigator.vibrate?.(18); } catch (_) {}
      this.dispatchEvent(new CustomEvent("haptic", { bubbles: true, composed: true, detail: "selection" }));
      if (t === "view") {
        this._hasInteracted = false;
        this._focus = null;
        this._zone = null;
        this._expanded = null;
        this._frame();
        this._dirty = true;
      } else if (t === "labels") {
        this._labels = !this._labels;
        try { sessionStorage.setItem("floorplan_v4_labels", this._labels ? "1" : "0"); } catch (err) { /* ignore */ }
      } else if (t === "edit") { if (this._admin) this._edit = !this._edit; }
      else if (t === "reset" && confirm("清除所有自訂位置，回到平面圖原始位置？")) {
        this._ovr = {};
        this._saveOverrides();
        this._applyOverrides(true);
      }
      sync();
      this._dirty = true;
    });
    sync();
  }

  _presetFor(floor) {
    if (this._presets?.[floor]) return this._presets[floor];
    return DETECT_FLOORS.includes(floor) ? "detect" : "all";
  }

  // ---- position overrides (saved per HA user with frontend/set_user_data) ----
  async _loadOverrides() {
    try {
      const r = await this._hass.callWS({ type: "frontend/get_user_data", key: POS_KEY });
      this._ovr = r?.value || {};
    } catch (e) { this._ovr = {}; }
    this._applyOverrides(false);
  }
  _saveOverrides() {
    this._hass?.callWS({ type: "frontend/set_user_data", key: POS_KEY, value: this._ovr }).catch((e) => console.error(e));
  }
  _applyOverrides(resetFirst) {
    for (const [n, fl] of Object.entries(this._cfg.floors)) {
      for (const d of fl.devices) {
        if (resetFirst && d._x0 != null) { d.x = d._x0; d.y = d._y0; }
        if (d._x0 == null) { d._x0 = d.x; d._y0 = d.y; }
        const o = this._ovr[`${n}|${d.entity}`];
        if (o) { d.x = o[0]; d.y = o[1]; }
        this._moveDecal(n, d);
      }
    }
    this._dirty = true;
  }
  _moveDecal(floor, d) {
    const m = this._groups[floor]?.decals[d.entity];
    if (m) m.position.set(d.x, 4.5, d.y);
  }

  async _init() {
    const id = this._initId = (this._initId || 0) + 1;      // V4.2.9：重新設定／按重試後，前一輪還在等待的建立流程就不再繼續
    this._failed = false;
    const say = (t) => { const m = this.shadowRoot.querySelector(".msg"); if (m && id === this._initId) m.textContent = t; };
    try { await this._init2(say, id); } catch (e) {
      console.error("floorplan-v4-3d", e);
      if (id !== this._initId) return;
      this._failed = true;
      this._showFail(e);
    }
  }
  // V4.2.9：建立失敗的畫面：簡短說明＋重試按鈕（the loading placeholder is hidden by default）
  _showFail(e) {
    const m = this.shadowRoot.querySelector(".msg");
    if (!m) return;
    const el = (tag, txt) => { const x = document.createElement(tag); x.textContent = txt; return x; };
    const btn = el("button", "重試");
    btn.addEventListener("click", () => { btn.disabled = true; btn.textContent = "重試中…"; setTimeout(() => this.setConfig(this._cfgRaw), 50); });
    m.replaceChildren(
      el("b", "3D 畫面無法顯示"),
      el("span", e?.webgl
        ? "瀏覽器目前無法使用 3D 繪圖，已自動重試仍失敗。請按「重試」；還是不行的話，請完全結束瀏覽器再重新開啟（只重新整理可能無效）。"
        : "載入時發生錯誤：" + (e?.message || e || "").toString().slice(0, 160)),
      btn);
    m.style.display = "flex";
  }

  async _init2(say, id) {
    say("載入 three.js…");
    const lib = await loadThree();
    if (id !== this._initId) return;
    say("建立場景…");
    const { THREE, OrbitControls, SVGLoader } = lib;
    this._T = THREE;
    this._SVG = SVGLoader;
    const root = this.shadowRoot;
    let canvas = root.querySelector("canvas");
    const mk = (lite) => new THREE.WebGLRenderer({ canvas, antialias: !lite, alpha: true, powerPreference: lite ? "low-power" : "high-performance" });
    // 失敗過的畫布換一張新的再試，不沿用上面殘留的事件
    const fresh = () => { const c = canvas.cloneNode(false); canvas.replaceWith(c); canvas = c; };
    let renderer, lite = false;
    try { renderer = mk(false); } catch (e) {
      // V4.2.7：WebGL 名額用完：先釋放已經不在畫面上的舊卡片，再重試一次
      let freed = 0;
      for (const o of [...LIVE_3D]) if (o !== this && !o.isConnected) { o._release(); freed++; }
      console.warn("floorplan-v4-3d: WebGL context failed, released", freed, "detached cards, retrying");
      await new Promise((res) => setTimeout(res, 400));
      if (id !== this._initId) return;
      fresh();
      try { renderer = mk(false); } catch (e2) {
        // V4.2.9：再用省資源設定試最後一次
        console.warn("floorplan-v4-3d: WebGL retry failed, trying low-resource mode");
        await new Promise((res) => setTimeout(res, 1200));
        if (id !== this._initId) return;
        fresh();
        lite = true;
        try { renderer = mk(true); } catch (e3) {
          const err = new Error("WebGL unavailable: " + (e3?.message || e3));
          err.webgl = true;
          throw err;
        }
      }
    }
    LIVE_3D.add(this);
    canvas.addEventListener("webglcontextlost", (ev) => ev.preventDefault(), { once: true });
    this._dpr = lite ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);      // V4.2.1：全棟與單層共用（見 _applyFloor）
    renderer.setPixelRatio(this._dpr);
    renderer.localClippingEnabled = true;
    // V4.3.6 質感升級（建築模型風）：ACES 色調、柔和陰影、暖白主光＋天空／地面反光，背景改淡色漸層（見 .wrap 樣式）
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = !lite;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this._renderer = renderer;
    const scene = new THREE.Scene();
    this._scene = scene;
    scene.add(new THREE.HemisphereLight(0xfdfbf7, 0xd2c6b4, 0.88));
    const sun = new THREE.DirectionalLight(0xfff1dd, 1.85);
    sun.position.set(-300, 650, 420);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.bias = -0.0004;
    sun.shadow.normalBias = 1.2;
    sun.shadow.radius = 5;
    scene.add(sun);
    scene.add(sun.target);
    this._sun = sun;
    const fill = new THREE.DirectionalLight(0xdfe8ff, 0.32);
    fill.position.set(400, 300, -300);
    scene.add(fill);
    const cam = new THREE.PerspectiveCamera(38, 1, 5, 6000);
    this._cam = cam;
    const controls = new OrbitControls(cam, canvas);
    controls.enableDamping = true;
    controls.dampingFactor = 0.22;
    controls.rotateSpeed = 1.05;
    controls.panSpeed = 1.0;
    controls.zoomSpeed = 1.15;
    controls.maxPolarAngle = Math.PI * 0.47;
    controls.minPolarAngle = 0.12;
    controls.screenSpacePanning = true;
    controls.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_PAN };
    controls.mouseButtons = {
      LEFT: THREE.MOUSE.ROTATE,
      MIDDLE: THREE.MOUSE.DOLLY,
      RIGHT: THREE.MOUSE.PAN
    };
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    controls.addEventListener("change", () => { this._dirty = true; });
    controls.addEventListener("start", () => { this._hasInteracted = true; this._isDragging = true; });
    controls.addEventListener("end", () => { this._isDragging = false; this._dirty = true; });
    this._controls = controls;
    this._hasInteracted = false;
    this._isDragging = false;
    this._ray = new THREE.Raycaster();

    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const g = c.getContext("2d");
    const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    grad.addColorStop(0, "rgba(255,255,255,1)");
    grad.addColorStop(0.45, "rgba(255,255,255,.45)");
    grad.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grad; g.fillRect(0, 0, 128, 128);
    this._glowTex = new THREE.CanvasTexture(c);

    const loader = new SVGLoader();
    const names = Object.keys(this._cfg.floors);
    const active = names.includes(this._floor) ? this._floor : names[0];
    const actIdx = names.indexOf(active);
    const actFl = this._cfg.floors[active];
    const actText = await (await fetch(actFl.plan)).text();
    this._groups[active] = this._buildFloor(THREE, loader, actText, actFl, actIdx);
    scene.add(this._groups[active].group);
    this._styleGroup(this._groups[active].group);

    root.querySelector(".msg")?.remove();
    this._ready = true;
    this._applyOverrides(false);
    this._resize();
    this._applyFloor();
    if (this._hass) this._sync();
    this._loop();

    // the other floors build in the background; whichever the user is looking at (or the whole house) is re-applied once built
    const rest = names.filter((n) => n !== active);
    const loadFloor = async (n, retry = true) => {
      try {
        const fl = this._cfg.floors[n];
        const res = await fetch(fl.plan);
        if (!res.ok) throw new Error(`${fl.plan}: HTTP ${res.status}`);
        this._groups[n] = this._buildFloor(THREE, loader, await res.text(), fl, names.indexOf(n));
        this._groups[n].group.visible = this._floor === "全棟" || this._floor === n;
        scene.add(this._groups[n].group);
        this._styleGroup(this._groups[n].group);
        this._applyOverrides(false);
        if (this._floor === "全棟" || this._floor === n) this._applyFloor();
        this._prewarm();
      } catch (e) {
        console.warn("floorplan-v4-3d: floor load failed", n, e);
        if (retry) setTimeout(() => loadFloor(n, false), 2500);
      }
    };
    rest.forEach((n) => loadFloor(n));
  }

  // V4.3.6 質感升級：實心模型投射／接收柔和陰影（半透明、線條、標籤、發光貼圖不投影），樓層底下加一塊只顯示陰影的地面，
  //   並把太陽的陰影範圍調到涵蓋目前已載入的所有樓層
  _styleGroup(group) {
    const THREE = this._T;
    group.updateMatrixWorld(true);
    group.traverse((o) => {
      if (!o.isMesh || o.userData.noShadow) return;
      const m = Array.isArray(o.material) ? o.material[0] : o.material;
      if (!m || m.isMeshBasicMaterial || m.isSpriteMaterial || m.isShadowMaterial) return;
      o.receiveShadow = true;
      o.castShadow = !(m.transparent && m.opacity < 0.95);
    });
    const bb = new THREE.Box3().setFromObject(group);
    if (bb.isEmpty()) return;
    const size = bb.getSize(new THREE.Vector3()), ctr = bb.getCenter(new THREE.Vector3());
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(size.x * 2.2 + 400, size.z * 2.2 + 400), new THREE.ShadowMaterial({ opacity: 0.22 }));
    ground.rotation.x = -Math.PI / 2;
    ground.position.set(ctr.x - group.position.x, bb.min.y - group.position.y - 0.3, ctr.z - group.position.z);
    ground.receiveShadow = true; ground.userData.noShadow = true; ground.renderOrder = -1;
    group.add(ground);
    group.userData.ground = ground;
    group.userData.bbLocal = bb.clone().translate(group.position.clone().negate());     // 不含陰影地面的範圍（樓層位置改變時重算陰影用）
    this._fitSun();
  }

  // V4.3.7 真車模：Tesla Model 3、Luxgen N7（以外型相近的 Zeekr X 代替）用 Sketchfab CC-BY 的 glTF 車模（www/floorplan/v4/models/），
  //   載入一次後每個車位各複製一份（幾何共用、材質各自一份，才能各自亮燈）。自動判斷車頭方向（白色頭燈在前、紅色尾燈在後），
  //   縮放到車位長度、車底貼地；車漆改成實車顏色並加環境反光；尾燈／頭燈／方向燈材質接到原本的車燈狀態（lamps 介面不變）。
  _queueCarModels(models, L, sx, sy) {
    (this._carSlots = this._carSlots || []).push({ models, L, sx, sy });
    if (this._carTpl) { this._applyCarModels(); return; }
    if (this._carLoading) return;
    this._carLoading = true;
    if (this._carHold === undefined) {
      this._carT = { queued: Math.round(performance.now()) };      // 計時（毫秒，從頁面開始）：場景建好排入車模的時間／真車模套用完成的時間
      this._carHold = true;          // 真車模準備好前不顯示程式替代車模；載入失敗或超過 6 秒就放行（沿用替代車模）
      setTimeout(() => { if (this._carHold) { this._carHold = false; this._sync?.(); this._dirty = true; this._prewarm?.(); } }, 6000);
    }
    const T = this._T;
    // 車模出處：Tesla＝「Tesla M3 model」by wintrez（sketchfab.com，CC-BY 4.0）；Luxgen N7＝依官方照片與規格程式建模（C:\ai_lab\n7\make_n7.py）
    const ver = CAR_VER;
    const defs = {
      // lampGap：燈材質頂點高度有一段空隙超過車高這個比例時，只取空隙以上那群（Tesla 紅燈含保險桿反光片、頭燈含前保險桿燈）
      tesla: { file: "tesla_model3.glb?" + ver, paint: 0xe8ebee, hk: null, tail: /RedLight/i, head: /innerLights/i, turn: /OrangeLights/i, hide: /^$/, lampGap: 0.06 },
      luxgen: { file: "luxgen_n7.glb?" + ver, paint: 0xf3f4f6, hk: 1.08, tail: /hongdeng|n7_tail/i, head: /jinshudeng\.1|n7_head/i, turn: /n7_turn/i, hide: /^floor$/i, trim: true },
      sedan: { file: "sedan.glb?" + ver, paint: 0xa7b0ba, hk: 0.90, tail: /n7_tail/i, head: /n7_head/i, turn: /n7_turn/i, hide: /^$/ },
      suv: { file: "suv.glb?" + ver, paint: 0x8b98a6, hk: 1.08, tail: /n7_tail/i, head: /n7_head/i, turn: /n7_turn/i, hide: /^$/ },
      moto: { file: "motorcycle.glb?" + ver, paint: 0x3d4b5c, hk: 0.96, lenFrac: 0.45, tail: /n7_tail/i, head: /n7_head/i, turn: /n7_turn/i, hide: /^$/ },
    };
    preloadCarGltf().then((scenes) => {
      // 預載的場景物件被多張卡共用，每張卡各取一份副本再整理（_prepCarTpl 會旋轉／位移／隱藏部分網格）
      this._carTpl = Object.fromEntries(Object.entries(defs).map(([kind, d]) => [kind, scenes[kind] ? this._prepCarTpl(T, scenes[kind].clone(true), d) : null]).filter(([, t]) => t));
      this._applyCarModels();
    }).catch((e) => { console.warn("floorplan-v4-3d: car models unavailable", e); this._carHold = false; this._sync?.(); this._dirty = true; this._prewarm?.(); });
  }

  _carEnv(T) {
    if (this._carEnvMap) return this._carEnvMap;
    const pm = new T.PMREMGenerator(this._renderer);
    const sc = new T.Scene();
    const sky = new T.Mesh(new T.SphereGeometry(50, 32, 16), new T.MeshBasicMaterial({ side: T.BackSide, vertexColors: true }));
    const pos = sky.geometry.attributes.position, col = [];
    for (let i = 0; i < pos.count; i++) { const y = pos.getY(i) / 50; const v = y > 0 ? 0.55 + 0.45 * y : 0.32 + 0.2 * (1 + y); col.push(v, v * 0.99, v * 0.97); }
    sky.geometry.setAttribute("color", new T.Float32BufferAttribute(col, 3)); sc.add(sky);
    for (const [x, y, z, w, h] of [[0, 30, 0, 40, 6], [-30, 15, 10, 4, 18], [30, 15, -10, 4, 18], [0, 12, 35, 30, 4]]) {
      const p = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: 0xffffff, side: T.DoubleSide }));
      p.position.set(x, y, z); p.lookAt(0, 0, 0); sc.add(p);
    }
    this._carEnvMap = pm.fromScene(sc, 0.04).texture;
    pm.dispose();
    return this._carEnvMap;
  }

  _prepCarTpl(T, root, d) {
    const piv = new T.Group(); piv.add(root);
    root.traverse((o) => { if (o.isMesh && d.hide.test(o.material?.name || "")) o.visible = false; });
    piv.updateMatrixWorld(true);
    if (d.trim) {        // 車模裡有幾件內裝／裝飾物件超出車身（比車頂還高、比車底還低），會讓縮放和貼地算錯，藏起來
      const pb = new T.Box3(); root.traverse((o) => { if (o.isMesh && o.visible && /car_paint|carpaint/i.test(o.material?.name || "")) pb.expandByObject(o); });
      if (!pb.isEmpty()) {
        const tol = (pb.max.x - pb.min.x + pb.max.z - pb.min.z) * 0.02;
        root.traverse((o) => {
          if (!o.isMesh || !o.visible) return;
          const b = new T.Box3().setFromObject(o);
          if (/luntai|lungu|tire|rim/i.test(o.material?.name || "")) return;        // 輪胎、輪圈本來就比車身低
          if (b.max.y > pb.max.y + tol || b.min.y < pb.min.y - tol * 4) o.visible = false;
        });
      }
    }
    const boxOf = (re) => { const b = new T.Box3(); root.traverse((o) => { if (o.isMesh && o.visible && re.test(o.material?.name || "")) b.expandByObject(o); }); return b; };
    const visBox = () => { piv.updateMatrixWorld(true); const b = new T.Box3(); root.traverse((o) => { if (o.isMesh && o.visible) b.expandByObject(o); }); return b; };   // 只算看得見的（車模附的地板不算）
    let bb = visBox();
    let sz = bb.getSize(new T.Vector3());
    if (sz.z > sz.x) { root.rotation.y += Math.PI / 2; bb = visBox(); sz = bb.getSize(new T.Vector3()); }
    const tail = boxOf(d.tail), c = bb.getCenter(new T.Vector3());
    if (!tail.isEmpty() && tail.getCenter(new T.Vector3()).x > c.x) { root.rotation.y += Math.PI; bb = visBox(); }
    const ctr = bb.getCenter(new T.Vector3());
    root.position.sub(new T.Vector3(ctr.x, bb.min.y, ctr.z));
    let fin = visBox();
    piv.updateMatrixWorld(true);
    fin = visBox();
    // V4.2.5 車燈光暈位置：照燈材質的頂點算（車尾 rear=true／車頭那一半）。d.lampGap 有設時，高度空隙超過車高該比例就只取空隙以上那群。
    //   左右各取重心的高度（y）與側向（z）；前後（x）取重心附近燈面最外側的點，再往外 0.5% 車長。回傳 { "-1": 左, "1": 右 }（Vector3），找不到燈就回 null。
    const lampAt = (re, rear) => {
      if (!re) return null;
      const midX = (fin.min.x + fin.max.x) / 2, H = fin.max.y, L = fin.max.x - fin.min.x, v = new T.Vector3();
      let P = [];
      root.traverse((o) => {
        if (!o.isMesh || !o.visible || !re.test(o.material?.name || "")) return;
        const pa = o.geometry?.attributes?.position;
        if (!pa) return;
        for (let i = 0; i < pa.count; i++) {
          v.fromBufferAttribute(pa, i).applyMatrix4(o.matrixWorld);
          if (rear ? v.x < midX : v.x > midX) P.push([v.x, v.y, v.z]);
        }
      });
      if (!P.length) return null;
      if (d.lampGap) {
        const ys = P.map((p) => p[1]).sort((a, b) => a - b);
        let cut = null;
        for (let i = 1; i < ys.length; i++) if (ys[i] - ys[i - 1] > H * d.lampGap) cut = (ys[i] + ys[i - 1]) / 2;
        if (cut !== null) P = P.filter((p) => p[1] > cut);
      }
      let w = 0;
      for (const p of P) w = Math.max(w, Math.abs(p[2]));
      w = w || 1;
      const out = {};
      for (const sd of [-1, 1]) {
        const S = P.filter((p) => p[2] * sd > 0);
        if (!S.length) continue;
        let cy = 0, cz = 0;
        for (const p of S) { cy += p[1]; cz += p[2]; }
        cy /= S.length; cz /= S.length;
        let d0 = Infinity;
        for (const p of S) d0 = Math.min(d0, Math.abs(p[2] - cz));
        let ex = rear ? Infinity : -Infinity;
        for (const p of S) if (Math.abs(p[2] - cz) <= d0 + 0.08 * w) ex = rear ? Math.min(ex, p[0]) : Math.max(ex, p[0]);
        out[sd] = new T.Vector3(ex + (rear ? -0.005 : 0.005) * L, cy, cz);
      }
      return out[-1] || out[1] ? out : null;
    };
    const lampPos = { tail: lampAt(d.tail, true), head: lampAt(d.head, false), turnR: lampAt(d.turn, true), turnF: lampAt(d.turn, false) };
    return { piv, d, len: fin.getSize(new T.Vector3()).x, box: fin, tailBox: boxOf(d.tail), headBox: boxOf(d.head), lampPos };
  }

  _applyCarModels() {
    const T = this._T, tpls = this._carTpl;
    if (!T || !tpls) return;
    const env = this._carEnv(T);
    const glowTex = window.__fpCarGlow;
    for (const s of this._carSlots || []) {
      if (s.done) continue;
      s.done = true;
      for (const [kind, tp] of Object.entries(tpls)) {
        const mdl = s.models[kind];
        if (!mdl) continue;
        const k = (s.L * (tp.d.lenFrac || 0.97)) / tp.len, ky = k * (tp.d.hk || Math.min(1, Math.max(0.78, s.sy / s.sx + 0.2)));     // 垂直方向略壓（房子比例），比原本程式車模少壓
        const car = tp.piv.clone(true);
        car.scale.set(k, ky, k);
        car.updateMatrixWorld(true);
        const lp = { tail: [], brake: [], head: [], turn: [], glow: { tail: [], head: [], turn: [] }, mats: true };
        let paint = null;
        car.traverse((o) => {
          if (!o.isMesh) return;
          o.castShadow = true; o.receiveShadow = true;
          const m = o.material.clone(); o.material = m;
          const n = m.name || "";
          if (/carpaint|car_paint/i.test(n)) {
            m.color.setHex(tp.d.paint); m.metalness = 0.3; m.roughness = 0.28;
            if ("clearcoat" in m) { m.clearcoat = 1; m.clearcoatRoughness = 0.06; }
            paint = paint || m;
          }
          // V4.2.1：折射玻璃（transmission）改一般半透明：three.js 只要畫面上有折射材質，每一幀都要先多畫一次整個場景當背景（1F 卡頓主因）
          if (m.transmission > 0) { m.transmission = 0; m.transparent = true; m.opacity = /dark/i.test(n) ? 0.5 : 0.28; m.depthWrite = false; }
          // V4.2.1：車內內裝、煞車卡鉗不投影（影子完全被車身擋住），陰影那一趟少畫約 8 萬個三角形
          if (/interior|suade|wood|breaks/i.test(n)) o.castShadow = false;
          if (m.isMeshStandardMaterial) { m.envMap = env; m.envMapIntensity = /glass|boli/i.test(n) ? 1.4 : 0.9; m.needsUpdate = true; }
          if (tp.d.tail.test(n)) { m.emissive?.setHex(0x000000); lp.tail.push(m); }
          else if (tp.d.head.test(n)) { lp.head.push(m); }
          else if (tp.d.turn.test(n)) {
            // 只把左側（z <= 0）的方向燈材質加入閃爍清單，避免左轉時左右兩側同時閃成雙黃燈
            const mc = new T.Box3().setFromObject(o).getCenter(new T.Vector3());
            if (mc.z <= 0) lp.turn.push(m);
          }
        });
        // 光暈：尾燈／煞車燈／頭燈、左側前後方向燈（車模座標：車頭 +x，左側 -z）
        const gl = (role, x, y, z, size, color) => {
          const sp = new T.Sprite(new T.SpriteMaterial({ map: glowTex, color, transparent: true, blending: T.AdditiveBlending, depthWrite: false }));
          sp.scale.set(size, size, 1); sp.position.set(x * k, y * ky, z * k); sp.visible = false; mdl.gr.add(sp); lp.glow[role].push(sp);
        };
        const bx = tp.box, tb = tp.tailBox.isEmpty() ? null : tp.tailBox, hb = tp.headBox.isEmpty() ? null : tp.headBox;
        const tY = tb ? (tb.min.y + tb.max.y) / 2 : bx.max.y * 0.6, hY = hb ? (hb.min.y + hb.max.y) / 2 : bx.max.y * 0.5;
        const wz = (bx.max.z - bx.min.z) / 2;
        if (kind === "moto") {
          gl("tail", bx.min.x - 0.04, tY, 0, 22, 0xff2a2a);
          gl("head", bx.max.x + 0.04, hY, 0, 26, 0xf2f6ff);
          gl("turn", bx.min.x - 0.04, tY, -wz * 0.65, 18, 0xffb000);
          gl("turn", bx.max.x + 0.04, hY, -wz * 0.65, 18, 0xffb000);
        } else {
          // V4.2.5：光暈貼在燈上（_prepCarTpl 依燈頂點算的 lampPos）；某一側找不到就用另一側鏡像，整個找不到才用舊的外框估計
          const lpz = tp.lampPos || {};
          const at = (o, sd) => o ? (o[sd] || (o[-sd] && new T.Vector3(o[-sd].x, o[-sd].y, -o[-sd].z))) : null;
          for (const sd of [-1, 1]) {
            const t = at(lpz.tail, sd), h = at(lpz.head, sd);
            if (t) gl("tail", t.x, t.y, t.z, 26, 0xff2a2a); else gl("tail", bx.min.x - 0.05, tY, sd * wz * 0.72, 26, 0xff2a2a);
            if (h) gl("head", h.x, h.y, h.z, 30, 0xf2f6ff); else gl("head", bx.max.x + 0.05, hY, sd * wz * 0.72, 30, 0xf2f6ff);
          }
          gl("tail", bx.min.x + (bx.max.x - bx.min.x) * 0.14, bx.max.y * 0.86, 0, 18, 0xff1a1a);   // 第三煞車燈光暈（Tesla Model 3 在後擋玻璃下緣的置物板上，位置原本就對）
          const tr = at(lpz.turnR, -1) || at(lpz.tail, -1), tf = at(lpz.turnF, -1) || at(lpz.head, -1);     // 左側方向燈：沒有後方向燈材質（Tesla）就放左尾燈
          if (tr) gl("turn", tr.x, tr.y, tr.z, 24, 0xffb000); else gl("turn", bx.min.x - 0.05, tY, -wz * 0.85, 24, 0xffb000);
          if (tf) gl("turn", tf.x, tf.y, tf.z, 24, 0xffb000); else gl("turn", bx.max.x + 0.05, hY, -wz * 0.85, 24, 0xffb000);
        }
        // 換掉程式車模：保留群組（狀態迴圈用 gr.visible 切換車種），隱藏原本的幾何與光暈
        for (const ch of [...mdl.gr.children]) if (!lp.glow.tail.includes(ch) && !lp.glow.head.includes(ch) && !lp.glow.turn.includes(ch)) ch.visible = false;
        mdl.gr.add(car);
        if (paint) mdl.paint = paint;
        mdl.lamps = lp;
        // V4.3.8 充電孔位置：依車模實際外形算（模型座標：車頭 +x、左側 -z）。Tesla Model 3＝左後尾燈內側（朝後）；Luxgen N7＝右前葉子板（朝右側）
        {
          const len = bx.max.x - bx.min.x;
          mdl.port = (kind === "tesla" || kind === "sedan")
            ? new T.Vector3((tb ? tb.min.x + (tb.max.x - tb.min.x) * 0.35 : bx.min.x + 0.04 * len) * k, tY * ky, -wz * 0.72 * k)
            : new T.Vector3((bx.max.x - 0.22 * len) * k, bx.max.y * 0.52 * ky, wz * 0.98 * k);
        }
      }
    }
    this._carHold = false;
    if (this._carT && !this._carT.applied) this._carT.applied = Math.round(performance.now());
    this._sync?.();
    this._dirty = true;
    this._prewarm();
  }

  // V4.2.1 背景預熱：所有樓層與車模都準備好後，趁閒置先編譯著色器（含隱藏樓層、隱藏的車種），再一層一層把幾何上傳到 GPU
  //   （把那一層暫時設為可見，只畫畫布左下角 1 個像素；接著正常重畫一次就蓋掉），第一次點 1F 就不用當場編譯＋上傳而卡住。
  //   使用者正在拖曳、卡片不在畫面上（寬高為 0）時延後；每層之間讓出主執行緒。
  _prewarm() {
    clearTimeout(this._pwT);
    if (this._prewarmed) return;
    const names = Object.keys(this._cfg?.floors || {});
    // 等全部樓層建好、車模換上（或載入失敗／逾時放行）才開始
    if (!this._ready || !names.length || names.some((n) => !this._groups[n]) || this._carHold) return;
    this._pwT = setTimeout(() => this._prewarmStep(names.slice()), 1200);
  }
  _prewarmStep(queue) {
    const r = this._renderer, wrap = this.shadowRoot?.querySelector(".wrap");
    if (!r || !this._scene || !this._cam || !this.isConnected) return;
    if (this._isDragging || !wrap || wrap.clientWidth < 50 || wrap.clientHeight < 50) { this._pwT = setTimeout(() => this._prewarmStep(queue), 1500); return; }
    const t0 = performance.now();
    this._prewarmInfo = this._prewarmInfo || { steps: [] };
    try {
      if (!this._prewarmInfo.compiled) {
        r.compile(this._scene, this._cam);            // 先編譯所有材質（畫面輸出用的版本）
        this._prewarmInfo.compiled = Math.round(performance.now() - t0);
      } else {
        const n = queue.shift();
        const g = this._groups[n];
        if (g && !(this._floor === n)) {
          const gr = g.group, det = g.detail || [];
          const was = { v: gr.visible, y: gr.position.y, d: det.map((c) => c.visible), gv: gr.userData.ground?.visible };
          gr.visible = true; gr.position.y = 0;
          for (const c of det) c.visible = true;
          const others = Object.values(this._groups).filter((o) => o !== g && o.group.visible).map((o) => o.group);
          for (const o of others) o.visible = false;
          const T = this._T, cam = new T.PerspectiveCamera(60, 1, 1, 1e5);
          const bb = gr.userData.bbLocal;
          const c = bb ? bb.getCenter(new T.Vector3()) : new T.Vector3();
          const rad = bb ? bb.getSize(new T.Vector3()).length() : 2000;
          cam.position.set(c.x, c.y + rad * 1.2, c.z + 0.01); cam.lookAt(c); cam.updateMatrixWorld();
          const st = r.getScissorTest();
          r.setScissorTest(true); r.setScissor(0, 0, 1, 1);
          r.render(this._scene, cam);
          r.setScissorTest(st);
          for (const o of others) o.visible = true;
          gr.visible = was.v; gr.position.y = was.y;
          det.forEach((c2, i) => { c2.visible = was.d[i]; });
          this._prewarmInfo.steps.push([n, Math.round(performance.now() - t0), r.info.programs.length, r.info.memory.geometries, r.info.memory.textures]);
        }
      }
    } catch (e) { console.warn("floorplan-v4-3d: prewarm", e); }
    this._dirty = true;
    if (queue.length) this._pwT = setTimeout(() => this._prewarmStep(queue), 350);
    else this._prewarmed = true;
  }

  _fitSun() {
    const THREE = this._T;
    if (!THREE || !this._sun) return;
    let sb = null;
    for (const g of Object.values(this._groups || {})) {
      const gr = g.group;
      if (!gr || !gr.visible || !gr.userData.bbLocal) continue;
      const b = gr.userData.bbLocal.clone().translate(gr.position);
      sb = sb ? sb.union(b) : b;
    }
    if (!sb) return;
    const c = sb.getCenter(new THREE.Vector3()), r = sb.getSize(new THREE.Vector3()).length() / 2 + 80;
    const sun = this._sun, cam = sun.shadow.camera;
    sun.target.position.copy(c);
    sun.position.copy(c).add(new THREE.Vector3(-340, 560, 420).normalize().multiplyScalar(r * 2));
    cam.left = -r; cam.right = r; cam.top = r; cam.bottom = -r; cam.near = 1; cam.far = r * 4;
    cam.updateProjectionMatrix();
    this._dirty = true;
  }

  _buildFloor(THREE, loader, svgText, fl, idx) {
    const group = new THREE.Group();
    const inner = new THREE.Group();            // plan space: x -> x, svg y -> z, height -> y
    inner.position.set(-fl.width / 2, 0, -fl.height / 2);
    group.add(inner);
    const lam = (color, extra = {}) => new THREE.MeshLambertMaterial({ color, side: THREE.DoubleSide, ...extra });
    const matCache = {};
    const M = (c) => (matCache[c] = matCache[c] || lam(c));
    const edgeMat = new THREE.LineBasicMaterial({ color: 0x5f5850, transparent: true, opacity: 0.18 });   // V4.3.6：細淡暖灰描邊（建築模型風）
    const edges = (mesh, parent = inner) => {
      const e = new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry, 30), edgeMat);
      e.position.copy(mesh.position); e.rotation.copy(mesh.rotation); e.scale.copy(mesh.scale);
      parent.add(e);
    };
    // box in plan coordinates: x0,y0 = north-west corner, w along x, d along y, z0..z0+h height
    const box = (x0, y0, w, d, z0, h, mat, parent = inner, outline = true) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(Math.max(w, 0.5), Math.max(h, 0.3), Math.max(d, 0.5)), mat);
      m.position.set(x0 + w / 2, z0 + h / 2, y0 + d / 2);
      parent.add(m);
      if (outline) edges(m, parent);
      return m;
    };
    const cyl = (cx, cy, rx, ry, z0, h, mat, parent = inner) => {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, h, 28), mat);
      m.scale.set(rx, 1, ry);
      m.position.set(cx, z0 + h / 2, cy);
      parent.add(m);
      return m;
    };
    // V4.5：圓角方塊（同 three.js RoundedBoxGeometry 作法；水平圓角 r、垂直圓角 rv 分開，因為高度方向比例被壓扁），同尺寸共用幾何
    const rgeoCache = new Map();
    const rgeo = (w, h, d, r, rv, s = 2) => {
      const key = [w, h, d, r, rv, s].map((v) => (+v).toFixed(2)).join(",");
      let g = rgeoCache.get(key);
      if (g) return g;
      const seg = s * 2 + 1, hs = 0.5 / seg, bx = w / 2 - r, by = h / 2 - rv, bz = d / 2 - r, v = new THREE.Vector3();
      g = new THREE.BoxGeometry(1, 1, 1, seg, seg, seg);
      const pa = g.attributes.position, na = g.attributes.normal;
      for (let i = 0; i < pa.count; i++) {
        const px = pa.getX(i), py = pa.getY(i), pz = pa.getZ(i), sx = Math.sign(px), sy = Math.sign(py), sz = Math.sign(pz);
        v.set(px - sx * hs, py - sy * hs, pz - sz * hs).normalize();
        pa.setXYZ(i, bx * sx + v.x * r, by * sy + v.y * rv, bz * sz + v.z * r);
        const nx = v.x / r, ny = v.y / rv, nz = v.z / r, nl = Math.hypot(nx, ny, nz) || 1;
        na.setXYZ(i, nx / nl, ny / nl, nz / nl);
      }
      g.computeBoundingSphere();
      rgeoCache.set(key, g);
      return g;
    };
    // rounded box in plan coordinates (same placement as box(); no outline)
    const rbox = (x0, y0, w, d, z0, h, mat, r = 1.2, rv = 0.6, parent = inner, s = 2) => {
      w = Math.max(w, 0.5); d = Math.max(d, 0.5); h = Math.max(h, 0.3);
      const rr = Math.max(0.05, Math.min(r, w / 2 - 0.02, d / 2 - 0.02)), rvv = Math.max(0.04, Math.min(rv, h / 2 - 0.02));
      const m = new THREE.Mesh(rgeo(w, h, d, rr, rvv, s), mat);
      m.position.set(x0 + w / 2, z0 + h / 2, y0 + d / 2);
      parent.add(m);
      return m;
    };
    // V4.5：把一個群組裡的靜態網格依材質合併（描邊線另外合成一條），保留索引；建好家具後呼叫，繪製呼叫（含陰影）大幅減少
    const mergeStatic = (root) => {
      root.updateMatrixWorld(true);
      const inv = new THREE.Matrix4().copy(root.matrixWorld).invert(), rel = new THREE.Matrix4(), nm = new THREE.Matrix3(), v = new THREE.Vector3();
      const meshes = new Map(), lines = [], drop = [];
      root.traverse((o) => {
        if (o === root || !o.geometry || !o.geometry.attributes?.position) return;
        if (o.isMesh && !o.isInstancedMesh && !Array.isArray(o.material) && o.geometry.attributes.normal) {
          if (!meshes.has(o.material)) meshes.set(o.material, []);
          meshes.get(o.material).push(o); drop.push(o);
        } else if (o.isLineSegments && o.material === edgeMat) { lines.push(o); drop.push(o); }
      });
      const build = (list, withNormals) => {
        let nv = 0, ni = 0;
        for (const o of list) { const g = o.geometry; nv += g.attributes.position.count; ni += g.index ? g.index.count : g.attributes.position.count; }
        const pos = new Float32Array(nv * 3), nor = withNormals ? new Float32Array(nv * 3) : null;
        const idx = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni);
        let vo = 0, io = 0;
        for (const o of list) {
          const g = o.geometry, pa = g.attributes.position, na = withNormals ? g.attributes.normal : null;
          rel.multiplyMatrices(inv, o.matrixWorld); nm.getNormalMatrix(rel);
          for (let i = 0; i < pa.count; i++) {
            const k = (vo + i) * 3;
            v.fromBufferAttribute(pa, i).applyMatrix4(rel); pos[k] = v.x; pos[k + 1] = v.y; pos[k + 2] = v.z;
            if (na) { v.fromBufferAttribute(na, i).applyMatrix3(nm).normalize(); nor[k] = v.x; nor[k + 1] = v.y; nor[k + 2] = v.z; }
          }
          if (g.index) for (let i = 0; i < g.index.count; i++) idx[io++] = g.index.getX(i) + vo;
          else for (let i = 0; i < pa.count; i++) idx[io++] = vo + i;
          vo += pa.count;
        }
        const out = new THREE.BufferGeometry();
        out.setAttribute("position", new THREE.BufferAttribute(pos, 3));
        if (nor) out.setAttribute("normal", new THREE.BufferAttribute(nor, 3));
        out.setIndex(new THREE.BufferAttribute(idx, 1));
        out.computeBoundingSphere(); out.computeBoundingBox();
        return out;
      };
      const made = [];
      for (const [mat, list] of meshes) made.push(new THREE.Mesh(build(list, true), mat));
      if (lines.length) made.push(new THREE.LineSegments(build(lines, false), edgeMat));
      for (const o of drop) o.parent?.remove(o);
      const prune = (p) => { for (const c of [...p.children]) if (!c.isMesh && !c.isLine && !c.isSprite && !c.isPoints) { prune(c); if (!c.children.length) p.remove(c); } };
      prune(root);
      for (const m of made) root.add(m);
      return { meshes: drop.length, merged: made.length };
    };
    const furnitureBoxes = (fl.furniture || []).map((f) => ({ x: f.x, y: f.y, w: f.w, h: f.h }));

    // walls are cut open wherever a door sits (roller door, hinged doors) so nothing overlaps the door
    const cuts = [];                                        // plan-space boxes
    const gd = fl.garage_door;
    if (gd) cuts.push({ x0: gd.x - 12, x1: gd.x + gd.w + 12, y0: gd.y, y1: gd.y + gd.h });       // whole wall thickness + margin
    for (const dr of fl.doors || []) {
      const c = { N: [0, -1], S: [0, 1], E: [1, 0], W: [-1, 0] }[dr.closed];
      const L = Math.max(dr.w, dr.h), t = 16;               // cut the whole door width and the full wall thickness (+margin)
      const ex = dr.hinge[0] + c[0] * L, ey = dr.hinge[1] + c[1] * L;
      cuts.push({ x0: Math.min(dr.hinge[0], ex) - (c[0] ? 0 : t), x1: Math.max(dr.hinge[0], ex) + (c[0] ? 0 : t),
        y0: Math.min(dr.hinge[1], ey) - (c[1] ? 0 : t), y1: Math.max(dr.hinge[1], ey) + (c[1] ? 0 : t) });
    }
    const wallHex = fl.wall_color ? parseInt(String(fl.wall_color).replace("#", ""), 16) : 0xf1ede6;    // V4.3.6：預設牆色改暖白
    const wallMats = new Map();
    let brickTex = null;
    const brick = () => {
      if (brickTex) return brickTex;
      const cv = document.createElement("canvas"); cv.width = 128; cv.height = 128;
      const g2 = cv.getContext && cv.getContext("2d");
      if (!g2) return null;
      g2.fillStyle = "#6b3a22"; g2.fillRect(0, 0, 128, 128);
      for (let r = 0; r < 8; r++) for (let c = -1; c < 4; c++) {
        g2.fillStyle = ["#c8743c", "#bf6b35", "#d07f45"][(r + c + 3) % 3];
        g2.fillRect(c * 40 + (r % 2) * 20 + 1, r * 16 + 1, 38, 14);
      }
      brickTex = new THREE.CanvasTexture(cv); brickTex.wrapS = brickTex.wrapT = THREE.RepeatWrapping; brickTex.repeat.set(0.08, 0.08);
      return brickTex;
    };
    const zoneWall = (b) => (fl.wall_colors || []).find((q) => (b.x0 + b.x1) / 2 >= q.x && (b.x0 + b.x1) / 2 <= q.x + q.w && (b.y0 + b.y1) / 2 >= q.y && (b.y0 + b.y1) / 2 <= q.y + q.h);
    const wallMatFor = (b) => {                              // clipping is per material, so each wall uses the box it touches
      const zw = zoneWall(b);
      if (zw) {
        const key = "z" + zw.color + (zw.texture || "");
        if (!wallMats.has(key)) wallMats.set(key, zw.texture === "brick" && brick()
          ? new THREE.MeshLambertMaterial({ map: brick(), side: THREE.DoubleSide }) : lam(parseInt(String(zw.color).replace("#", ""), 16)));
        return wallMats.get(key);
      }
      const i = cuts.findIndex((q) => b.x0 < q.x1 && b.x1 > q.x0 && b.y0 < q.y1 && b.y1 > q.y0);
      if (i < 0) return wallMats.get(-1) || (wallMats.set(-1, lam(wallHex)), wallMats.get(-1));
      if (!wallMats.has(i)) {
        const q = cuts[i], X = fl.width / 2, Z = fl.height / 2;
        wallMats.set(i, lam(wallHex, { clipIntersection: true, clippingPlanes: [
          new THREE.Plane(new THREE.Vector3(-1, 0, 0), q.x0 - X), new THREE.Plane(new THREE.Vector3(1, 0, 0), -(q.x1 - X)),
          new THREE.Plane(new THREE.Vector3(0, 0, -1), q.y0 - Z), new THREE.Plane(new THREE.Vector3(0, 0, 1), -(q.y1 - Z))] }));
      }
      return wallMats.get(i);
    };

    const plan = new THREE.Group();
    plan.scale.set(1, -1, 1);
    plan.rotation.x = -Math.PI / 2;
    inner.add(plan);

    // floor slab, with openings where a staircase goes down
    const slabShape = new THREE.Shape();
    slabShape.moveTo(0, 0); slabShape.lineTo(fl.width, 0); slabShape.lineTo(fl.width, fl.height);
    slabShape.lineTo(0, fl.height); slabShape.lineTo(0, 0);
    for (const st of fl.stairs || []) {
      if (st.h1 >= 0) continue;
      const hole = new THREE.Path();
      hole.moveTo(st.x, st.y); hole.lineTo(st.x, st.y + st.h); hole.lineTo(st.x + st.w, st.y + st.h);
      hole.lineTo(st.x + st.w, st.y); hole.lineTo(st.x, st.y);
      slabShape.holes.push(hole);
    }
    const slab = new THREE.Mesh(new THREE.ExtrudeGeometry(slabShape, { depth: 4, bevelEnabled: false }), lam(fl.floor_color ? parseInt(String(fl.floor_color).replace("#", ""), 16) : 0x353b48));
    slab.position.z = -4;
    plan.add(slab);
    if (fl.floor_tile) {                                     // V4.2.3: grout lines of square floor tiles (1F garage photo)
      const grout = M(0xb9b6ae), t = fl.floor_tile;
      for (let gx = t; gx < fl.width; gx += t) box(gx - 0.25, 0, 0.5, fl.height, 0, 0.12, grout, inner, false);
      for (let gy = t; gy < fl.height; gy += t) box(0, gy - 0.25, fl.width, 0.5, 0, 0.12, grout, inner, false);
    }

    // plan geometry: walls from black fills; anything inside a modelled item / stair is replaced by the model
    // V4.3.8：若 chair 在 furniture.yaml 手動移過位置（如 5F 辦公椅對齊雙螢幕），連同平面圖原本畫的舊椅子底圖一併蓋掉，不在地上留灰色殘影
    const inRect = (b, r, pad = 3) => b.x0 >= r.x - pad && b.x1 <= r.x + r.w + pad && b.y0 >= r.y - pad && b.y1 <= r.y + r.h + pad;
    const chairShadows = furnitureBoxes.filter((_, i) => (fl.furniture || [])[i]?.type === "chair").map((r) => ({ x: r.x - 30, y: r.y - 40, w: r.w + 60, h: r.h + 85 }));
    const covered = (b) => furnitureBoxes.some((r) => inRect(b, r)) || chairShadows.some((r) => inRect(b, r)) || (fl.stairs || []).some((r) => inRect(b, r));
    const data = loader.parse(svgText);
    const walls = [];
    for (const path of data.paths) {
      const fill = (path.userData?.style?.fill || "#000").toLowerCase();
      if (fill === "none") continue;
      for (const shape of this._SVG.createShapes(path)) {
        const b = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
        for (const pt of shape.getPoints()) {
          b.x0 = Math.min(b.x0, pt.x); b.x1 = Math.max(b.x1, pt.x); b.y0 = Math.min(b.y0, pt.y); b.y1 = Math.max(b.y1, pt.y);
        }
        const w = b.x1 - b.x0, h = b.y1 - b.y0;
        const isBlack = fill === "#000" || fill === "#000000" || fill === "black";
        const pts = shape.getPoints();
        let area = 0, per = 0;
        for (let i = 0; i < pts.length; i++) {
          const a = pts[i], c = pts[(i + 1) % pts.length];
          area += a.x * c.y - c.x * a.y; per += Math.hypot(c.x - a.x, c.y - a.y);
        }
        for (const hole of shape.holes) for (const p2 of [hole.getPoints()]) {
          let ha = 0;
          for (let i = 0; i < p2.length; i++) { const a = p2[i], c = p2[(i + 1) % p2.length]; ha += a.x * c.y - c.x * a.y; per += Math.hypot(c.x - a.x, c.y - a.y); }
          area = Math.abs(area) - Math.abs(ha);
        }
        const thick = per ? Math.abs(area) / per : 0;                // shoelace sum = 2A, so 2A/P ~ wall thickness
        // walls are long and thin; small black blobs (toilet bowl, faucet, drain) are plan symbols, not walls
        const isWall = isBlack && ((thick <= 11.5 && (Math.max(w, h) >= 24 || pts.length <= 8)) || w * h > 60000);   // straight stubs stay walls, round blobs do not
        if (isWall) walls.push(b);
        if (!isWall && covered(b)) continue;
        const isWhite = fill === "#fff" || fill === "#ffffff" || fill === "white";
        if (isWhite && Math.min(w, h) <= 6) continue;      // door / window rects are modelled separately
        let depth = 0.6, mat = M(0x434a58);                   // unmodelled plan detail = flat floor marking
        if (isWall) { depth = 34; mat = wallMatFor({ x0: b.x0, x1: b.x1, y0: b.y0, y1: b.y1 }); }
        else if (isBlack) { depth = 0.6; mat = M(0x2a2e36); }          // small black plan details (toilet bowl, faucet, drain, car icon) stay flat, never poles
        else if (fill === "#0d9a48") { depth = 10; mat = M(0x2f8f5b); }
        const mesh = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false }), mat);
        mesh.position.z = 0.2;
        plan.add(mesh);
      }
    }

    // which side of a box faces into the room: the side farthest from the nearest wall
    const facing = (x, y, w, h) => {
      const cx = x + w / 2, cy = y + h / 2;
      const dist = { N: Infinity, S: Infinity, W: Infinity, E: Infinity };
      for (const b of walls) {
        if (cx >= b.x0 - 4 && cx <= b.x1 + 4) {
          if (b.y1 <= cy) dist.N = Math.min(dist.N, y - b.y1); else if (b.y0 >= cy) dist.S = Math.min(dist.S, b.y0 - (y + h));
        }
        if (cy >= b.y0 - 4 && cy <= b.y1 + 4) {
          if (b.x1 <= cx) dist.W = Math.min(dist.W, x - b.x1); else if (b.x0 >= cx) dist.E = Math.min(dist.E, b.x0 - (x + w));
        }
      }
      const back = Object.entries(dist).sort((a, b2) => a[1] - b2[1])[0][0];
      return { N: "S", S: "N", W: "E", E: "W" }[back];
    };
    this._facing = facing;

    // window runs: overlapping sliding panes merged into one span; the room side is the side towards the floor's middle
    // (facing() is unreliable here because the window sits between collinear pieces of its own wall)
    const spans = [];
    for (const o of fl.openings || []) {
      if (o.kind !== "window") continue;
      const hz = o.w >= o.h, line = hz ? o.y + o.h / 2 : o.x + o.w / 2, a = hz ? o.x : o.y, b = hz ? o.x + o.w : o.y + o.h;
      const s = spans.find((q) => q.hz === hz && Math.abs(q.line - line) < 3 && a <= q.b + 2 && b >= q.a - 2);
      if (s) { s.a = Math.min(s.a, a); s.b = Math.max(s.b, b); } else spans.push({ hz, line, a, b });
    }
    for (const s of spans) {
      s.sgn = (s.line < (s.hz ? fl.height : fl.width) / 2) ? 1 : -1;            // +1: room is on the +x / +y side
      const cl = (fl.furniture || []).find((q) => q.type === "curtain_line" && (q.w >= q.h) === s.hz
        && Math.abs((s.hz ? q.y + q.h / 2 : q.x + q.w / 2) - s.line) < 15
        && (s.hz ? q.x : q.y) <= s.a + 2 && (s.hz ? q.x + q.w : q.y + q.h) >= s.b - 2);
      s.covered = !!cl;                                                       // a hand-placed full-length curtain already covers it
      const mid = (s.a + s.b) / 2, cx = s.hz ? mid : s.line + 9 * s.sgn, cy = s.hz ? s.line + 9 * s.sgn : mid;
      const inRect = (q) => cx >= q.x && cx <= q.x + q.w && cy >= q.y && cy <= q.y + q.h;
      s.curtain = !!fl.curtains && !cl && (!(fl.curtain_colors || []).length || fl.curtain_colors.some(inRect))
        && !(fl.stairs || []).some(inRect);                                   // no curtain hanging over a stairwell
      s.clear = cl ? Math.abs((s.hz ? cl.y + cl.h / 2 : cl.x + cl.w / 2) - s.line) + 2.5 : s.curtain ? 12.5 : 6.5;
    }
    this._winSpans = spans;
    // keep furniture out of the glass (and the curtain behind it) so no window is blocked, inside or out
    const WALLMOUNT = new Set(["floor_patch", "rug", "deck", "curtain_line", "computer", "printer", "lamp", "whiteboard", "ac_unit", "wall_shelf", "mirror", "tv_wall",
      "noren", "picture", "pendant"]);
    const clearOf = (f) => {
      if (WALLMOUNT.has(f.type) || f.type === "chair" || f.x == null || f.w * f.h > 40000) return f;      // V4.3.8：椅子跟著桌子，不因窗戶退讓而被推開（5F 椅子跑掉）
      let { x, y } = f; const { w, h } = f;
      for (const s of spans) {
        const lo = s.hz ? x : y, hi = s.hz ? x + w : y + h;
        if (Math.min(hi, s.b) - Math.max(lo, s.a) < 6) continue;              // corner touch only
        const near = s.hz ? y : x, far = s.hz ? y + h : x + w, inside = ((near + far) / 2 - s.line) * s.sgn >= 0;
        let d = 0;
        if (inside) { if (s.sgn > 0 && near < s.line + s.clear) d = s.line + s.clear - near; if (s.sgn < 0 && far > s.line - s.clear) d = s.line - s.clear - far; }
        else { if (s.sgn > 0 && far > s.line - 6.5) d = s.line - 6.5 - far; if (s.sgn < 0 && near < s.line + 6.5) d = s.line + 6.5 - near; }
        if (s.hz) y += d; else x += d;
      }
      return x === f.x && y === f.y ? f : { ...f, x, y };
    };

    // modelled furniture
    const cars = {};      // 綁定車位實體的車（車庫前／後位）：依實體狀態切換車種、有車／空位、車頭朝向
    // V4.5：家具用的正面判斷——外牆圈（外框包住整層）不當成一面牆，改用樓層邊界；牆段只要和家具那一邊有重疊就算；
    //   細長家具（長寬比 ≥ 1.4）一定靠長邊擺，正面只在兩條長邊裡選（原本 3F 長衣櫃的門會跑到短邊）
    const furnFacing = (x, y, w, h) => {
      const cx = x + w / 2, cy = y + h / 2;
      const d = { N: y, S: fl.height - (y + h), W: x, E: fl.width - (x + w) };
      for (const b of walls) {
        if (b.x1 - b.x0 > fl.width * 0.7 && b.y1 - b.y0 > fl.height * 0.7) continue;
        if (b.x1 > x + 2 && b.x0 < x + w - 2) {
          if (b.y1 <= cy) d.N = Math.min(d.N, Math.max(0, y - b.y1)); else if (b.y0 >= cy) d.S = Math.min(d.S, Math.max(0, b.y0 - (y + h)));
        }
        if (b.y1 > y + 2 && b.y0 < y + h - 2) {
          if (b.x1 <= cx) d.W = Math.min(d.W, Math.max(0, x - b.x1)); else if (b.x0 >= cx) d.E = Math.min(d.E, Math.max(0, b.x0 - (x + w)));
        }
      }
      const cand = Math.max(w, h) >= 1.4 * Math.min(w, h) ? (w >= h ? ["N", "S"] : ["W", "E"]) : ["N", "S", "W", "E"];
      const back = cand.sort((a, b2) => d[a] - d[b2])[0];
      return { N: "S", S: "N", W: "E", E: "W" }[back];
    };
    // V4.5：靜態家具先建在 furn 群組，最後依材質合併；車（會換車種／亮燈／轉向）照舊直接放 inner。單件出錯只略過那件
    const furn = new THREE.Group();
    inner.add(furn);
    const fctx = {
      box: (a, b, c, d, e, g2, m, p = furn, o = true) => box(a, b, c, d, e, g2, m, p, o),
      cyl: (a, b, c, d, e, g2, m, p = furn) => cyl(a, b, c, d, e, g2, m, p),
      rbox: (a, b, c, d, e, g2, m, r, rv, p = furn, s) => rbox(a, b, c, d, e, g2, m, r, rv, p, s),
      rgeo, M, lam, inner: furn, edges: (mesh, p = furn) => edges(mesh, p), facing: furnFacing, cars,
    };
    for (const f of fl.furniture || []) {
      try {
        if (f.type === "car") this._furniture(THREE, clearOf(f), fl, { box, cyl, rbox, rgeo, M, lam, inner, edges, facing, cars });
        else this._furniture(THREE, clearOf(f), fl, fctx);
      } catch (e) { console.warn("floorplan-v4-3d: furniture failed", f.type, e); }
    }
    try { this._furnStats = (this._furnStats || []).concat([mergeStatic(furn)]); } catch (e) { console.warn("floorplan-v4-3d: furniture merge skipped", e); }

    // light fixtures by name: recessed / ceiling panel / wall sconce / desk lamp / bedside lamp / floor lamp
    const fixtures = {};
    const TOP = { wardrobe: 33, cabinet: 15, counter: 19.5, desk: 20, table: 20, coffee: 12, bed: 19, sofa: 21, toilet: 18,
      sink: 16.5, shower: 32, bathtub: 13, car: 21, washer: 22, appliance: 14.5, stove: 19, shelf: 29, tv_unit: 44, plant: 30,
      chair: 24, computer: 34, printer: 28 };
    const under = (x, y) => (fl.furniture || []).filter((f) => x >= f.x && x <= f.x + f.w && y >= f.y && y <= f.y + f.h)
      .reduce((m, f) => Math.max(m, TOP[f.type] ?? 10), 0);
    for (const d of fl.devices) {
      if (!(d.kind === "light" || d.light)) continue;
      let n = d.name || "";
      const top = under(d.x, d.y);
      // a floor lamp standing in furniture becomes a lamp on top of it; anything above tall furniture goes flush to the ceiling
      if (/小燈/.test(n) && top > 0) n = "床頭燈";
      if (top > 24 && !/崁燈|壁燈|樓梯燈|陽台燈|門口燈|路燈|環繞燈/.test(n)) n = "崁燈";
      const glow = new THREE.MeshLambertMaterial({ color: 0xf4f1e8, emissive: 0x000000 });
      const metal = M(0x9aa3b0);
      const g = new THREE.Group();
      g.position.set(d.x, 0, d.y);
      inner.add(g);
      const add = (geo, mat, x, y, z) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); g.add(m); return m; };
      if (/崁燈/.test(n)) {
        add(new THREE.CylinderGeometry(5, 5, 1.2, 20), glow, 0, 33.5, 0);
      } else if (/客廳燈組\s*1$|客廳燈組1/.test(n)) {          // living room: flower chandelier (photo)
        const dark = M(0x2b2b2e);
        add(new THREE.CylinderGeometry(3, 3, 0.8, 16), dark, 0, 33.6, 0);                       // ceiling cup
        add(new THREE.CylinderGeometry(0.4, 0.4, 5, 6), dark, 0, 31, 0);
        add(new THREE.SphereGeometry(2, 12, 8), dark, 0, 28.3, 0);
        for (let i = 0; i < 7; i++) {
          const a = (i / 7) * Math.PI * 2, r = 9;
          const arm = add(new THREE.CylinderGeometry(0.3, 0.3, r, 6), dark, Math.cos(a) * r / 2, 28.3, Math.sin(a) * r / 2);
          arm.rotation.z = Math.PI / 2; arm.rotation.y = -a;
          add(new THREE.CylinderGeometry(0.3, 0.3, 2.5, 6), dark, Math.cos(a) * r, 29.4, Math.sin(a) * r);
          const shade = add(new THREE.SphereGeometry(2.8, 12, 8, 0, Math.PI * 2, Math.PI * 0.35, Math.PI * 0.65), glow,
            Math.cos(a) * r, 31.8, Math.sin(a) * r);                                           // frosted tulip, opening upward
          shade.rotation.x = Math.PI;
        }
      } else if (/客廳燈組/.test(n)) {                            // other living-room groups: recessed downlights
        add(new THREE.CylinderGeometry(3.5, 3.5, 1, 16), glow, 0, 33.6, 0);
      } else if (/餐廳燈組/.test(n)) {                            // dining: bar with three cylinder pendants (photo)
        add(new THREE.BoxGeometry(30, 1, 6), metal, 0, 33.5, 0);
        for (const ox of [-10, 0, 10]) {
          add(new THREE.CylinderGeometry(0.15, 0.15, 9, 4), metal, ox, 29, 0);
          add(new THREE.CylinderGeometry(3.4, 3.4, 7, 16, 1, true), glow, ox, 21.5, 0);
        }
      } else if (/書房燈/.test(n)) {                             // 5F study: black ring frame with two white cone shades
        const blk = M(0x1b1c1f);
        add(new THREE.CylinderGeometry(3.5, 3.5, 0.8, 18), blk, 0, 33.6, 0);
        for (const ox of [-2, 2]) add(new THREE.CylinderGeometry(0.15, 0.15, 8, 4), blk, ox, 29.5, 0);
        add(new THREE.TorusGeometry(5, 0.35, 6, 24), blk, 0, 25, 0).rotation.x = Math.PI / 2;
        for (const ox of [-1.8, 1.8]) add(new THREE.ConeGeometry(2.2, 6, 14, 1, true), glow, ox, 23, 0);
      } else if (/頂樓燈組/.test(n)) {                            // 5F room: slotted metal cylinder pendants
        for (const [ox, len] of [[-3, 10], [3, 14]]) {
          add(new THREE.CylinderGeometry(0.12, 0.12, len, 4), metal, ox, 34 - len / 2, 0);
          add(new THREE.CylinderGeometry(2.6, 2.6, 7, 16, 1, true), M(0xb8bcc2), ox, 34 - len - 3.5, 0);
          add(new THREE.CylinderGeometry(2.2, 2.2, 6, 12), glow, ox, 34 - len - 3.5, 0);
        }
      } else if (/車庫主燈/.test(n)) {                            // 1F photo: two flat rectangular LED panels on the ceiling
        // V4.3.7：轉 90°、只留一片在主燈位置正中間，並抬高到真車模車頂上方（車高約 60），免得燈板插進車裡
        add(new THREE.BoxGeometry(24, 1.2, 46), M(0xdfe2e6), 0, 66.4, 0);               // 只留一片，放在主燈位置正中間
        add(new THREE.BoxGeometry(20, 0.4, 42), glow, 0, 65.7, 0);
        add(new THREE.BoxGeometry(18, 0.3, 40), glow, 0, 67.1, 0);                       // lit face also visible from the top-down camera
      } else if (/燈組|頂樓燈|主燈/.test(n)) {
        add(new THREE.CylinderGeometry(0.4, 0.4, 6, 6), metal, 0, 31, 0);
        add(new THREE.CylinderGeometry(10, 12, 2.5, 24), glow, 0, 27.5, 0);
      } else if (/壁燈|樓梯燈|陽台燈|門口燈|路燈|環繞燈/.test(n)) {
        const f = facing(d.x - 2, d.y - 2, 4, 4);                // mount on the nearest wall, shine into the room
        const off = { N: [0, 4], S: [0, -4], E: [-4, 0], W: [4, 0] }[f] || [0, 0];
        add(new THREE.BoxGeometry(5, 6, 5), metal, off[0], 24, off[1]);
        add(new THREE.SphereGeometry(3.2, 14, 10), glow, off[0] * 0.2, 24, off[1] * 0.2);
      } else if (/檯燈/.test(n)) {
        const b0 = top || 0;
        add(new THREE.CylinderGeometry(3, 3.5, 1, 16), metal, 0, b0 + 0.5, 0);
        add(new THREE.CylinderGeometry(0.5, 0.5, 10, 8), metal, 0, b0 + 6, 0);
        add(new THREE.ConeGeometry(4.5, 5, 16, 1, true), glow, 2, b0 + 11, 0).rotation.z = 0.5;
      } else if (/床頭燈|小燈/.test(n)) {
        const base = /床頭/.test(n) ? (top || 15) : 0;
        add(new THREE.CylinderGeometry(3, 3.5, base ? 1 : 1.5, 16), metal, 0, base + 0.5, 0);
        add(new THREE.CylinderGeometry(0.6, 0.6, base ? 7 : 26, 8), metal, 0, base + (base ? 4 : 13), 0);
        add(new THREE.CylinderGeometry(4, 6, 6, 18, 1, true), glow, 0, base + (base ? 10 : 28), 0);
      } else {
        add(new THREE.SphereGeometry(4, 16, 12), glow, 0, 30, 0);
      }
      fixtures[d.entity] = glow;
    }

    // stairs
    const tile = fl.stair_style === "tile";                     // photos: white tiled treads, dark wood rail
    const treadA = lam(tile ? 0xeceae4 : 0xf2dcae), treadB = lam(tile ? 0xd9d5cd : 0xc99e62), railMat = new THREE.MeshBasicMaterial({ color: 0x9fe0ff, transparent: true, opacity: 0.35, depthWrite: false });
    for (const st of fl.stairs || []) {
      const n = Math.max(3, st.steps);
      const along = st.axis === "x";
      const run = along ? st.w : st.h;
      const tread = run / n;
      const down = st.h1 < 0;
      for (let i = 0; i < n; i++) {
        const top = st.h1 * (i + 1) / n;                 // up: 34/n .. 34, down: -34/n .. -34
        const k = st.dir > 0 ? i : n - 1 - i;
        const z0 = down ? -40 : 0, hh = (down ? top : top) - z0;
        const sx = along ? st.x + tread * k : st.x, sy = along ? st.y : st.y + tread * k;
        box(sx, sy, along ? tread : st.w, along ? st.h : tread, z0, hh, i % 2 ? treadB : treadA);
      }
      // direction arrows on the treads: yellow = up, blue = down (pointing up the flight)
      const tri = new THREE.Shape();
      const as = Math.min(along ? st.h : st.w, 40) * 0.45;
      tri.moveTo(as * 0.6, 0); tri.lineTo(-as * 0.4, as * 0.45); tri.lineTo(-as * 0.15, 0); tri.lineTo(-as * 0.4, -as * 0.45); tri.lineTo(as * 0.6, 0);
      const arrowMat = new THREE.MeshBasicMaterial({ color: down ? 0x4fc3f7 : 0xffb900, side: THREE.DoubleSide });
      const upDir = down ? -st.dir : st.dir;                // walking-up direction along the run axis
      for (const fr of [0.25, 0.5, 0.75]) {
        const i = Math.min(n - 1, Math.floor(fr * n));
        const k = st.dir > 0 ? i : n - 1 - i;
        const top = st.h1 * (i + 1) / n;
        const a = new THREE.Mesh(new THREE.ShapeGeometry(tri), arrowMat);
        a.rotation.x = -Math.PI / 2;
        a.rotation.z = along ? (upDir > 0 ? 0 : Math.PI) : (upDir > 0 ? -Math.PI / 2 : Math.PI / 2);
        a.position.set(along ? st.x + tread * (k + 0.5) : st.x + st.w / 2, top + 0.25, along ? st.y + st.h / 2 : st.y + tread * (k + 0.5));
        inner.add(a);
      }
      // side rails (glass) along both long edges, rising with the flight
      const railH = 10;
      for (const side of [0, 1]) {
        const g = new THREE.Group();
        const len = run, w = 1.5;
        const rail = new THREE.Mesh(tile ? new THREE.BoxGeometry(along ? len : 1.6, 1.4, along ? 1.6 : len)
          : new THREE.BoxGeometry(along ? len : w, railH, along ? w : len), tile ? M(0x3b2416) : railMat);
        const slope = Math.atan2(st.h1, run) * (st.dir > 0 ? 1 : -1);
        if (along) rail.rotation.z = slope; else rail.rotation.x = -slope;
        g.add(rail);
        g.position.set(along ? st.x + st.w / 2 : (side ? st.x + st.w : st.x),
          st.h1 / 2 + railH / 2 + 2, along ? (side ? st.y + st.h : st.y) : st.y + st.h / 2);
        inner.add(g);
      }
      if (down) {                                         // guard rail around the opening, open at the entry end
        const entryAtMax = st.dir < 0;                    // the top step sits at the arrow end
        const segs = along
          ? [[st.x, st.y, st.w, 1.5], [st.x, st.y + st.h - 1.5, st.w, 1.5], [entryAtMax ? st.x : st.x + st.w - 1.5, st.y, 1.5, st.h]]
          : [[st.x, st.y, 1.5, st.h], [st.x + st.w - 1.5, st.y, 1.5, st.h], [st.x, entryAtMax ? st.y : st.y + st.h - 1.5, st.w, 1.5]];
        for (const s of segs) {
          if (tile) {                                       // white half wall + dark wood cap rail (photo 10)
            box(s[0], s[1], s[2], s[3], 0, 13, M(0xf1ede4), inner, false);
            box(s[0] - 0.5, s[1] - 0.5, s[2] + 1, s[3] + 1, 13, 1.6, M(0x3b2416), inner, false);
          } else box(s[0], s[1], s[2], s[3], 0, 14, railMat, inner, false);
        }
        if (tile) {                                         // newel post with a ball top at the stair head
          const nx = along ? (entryAtMax ? st.x + st.w : st.x) : st.x + st.w, nz = along ? st.y + st.h : (entryAtMax ? st.y + st.h : st.y);
          box(nx - 2, nz - 2, 4, 4, 0, 16, M(0x3b2416));
          cyl(nx, nz, 2.4, 2.4, 16, 2.6, M(0x3b2416));
        }
      }
    }

    // windows: bright glass band with a white frame; doors: wooden leaf
    let lattice = null;
    const glass = new THREE.MeshBasicMaterial({ color: 0x6fd3ff, transparent: true, opacity: 0.6, depthWrite: false });
    const frameMat = new THREE.LineBasicMaterial({ color: fl.window_frame ? parseInt(String(fl.window_frame).replace("#", ""), 16) : 0xffffff });
    for (const o of fl.openings || []) {
      const win = o.kind === "window";
      const horizontal = o.w >= o.h;
      const th = win ? 11 : 6;                                              // glass flush with the ~10-wide walls
      const gw = horizontal ? o.w : th, gdp = horizontal ? th : o.h;
      const hgt = win ? 24 : 30;
      const grille = win && (fl.window_grille || []).find((q) => o.x + o.w / 2 >= q.x && o.x + o.w / 2 <= q.x + q.w && o.y + o.h / 2 >= q.y && o.y + o.h / 2 <= q.y + q.h);
      if (grille && !lattice) {
        const cv = document.createElement("canvas"); cv.width = 64; cv.height = 64;
        const g2 = cv.getContext && cv.getContext("2d");
        if (g2) {
          g2.fillStyle = "#16303a"; g2.fillRect(0, 0, 64, 64);
          g2.strokeStyle = "#0b1114"; g2.lineWidth = 3;
          for (let k = -64; k < 128; k += 12) { g2.beginPath(); g2.moveTo(k, 0); g2.lineTo(k + 64, 64); g2.stroke(); g2.beginPath(); g2.moveTo(k + 64, 0); g2.lineTo(k, 64); g2.stroke(); }
          lattice = new THREE.CanvasTexture(cv); lattice.wrapS = lattice.wrapT = THREE.RepeatWrapping;
        }
      }
      const gmat = grille && lattice ? (() => { const t = lattice.clone(); t.needsUpdate = true; t.repeat.set(Math.max(o.w, o.h) / 16, 2); return new THREE.MeshBasicMaterial({ map: t }); })() : glass;
      const m = box(o.x + o.w / 2 - gw / 2, o.y + o.h / 2 - gdp / 2, gw, gdp, win ? 7 : 0, hgt, win ? gmat : M(0x9a6b43), inner, false);
      const e = new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry), win ? frameMat : edgeMat);
      e.position.copy(m.position);
      inner.add(e);
    }

    // curtains (top floor): pleated fabric on the room side of every window
    if (fl.curtains) {
      const clothFor = (px, py) => { const c = (fl.curtain_colors || []).find((q) => px >= q.x && px <= q.x + q.w && py >= q.y && py <= q.y + q.h); return M(c ? parseInt(String(c.color).replace("#", ""), 16) : 0xd9ccb6); };
      for (const s of spans) {
        if (!s.curtain) continue;
        const horizontal = s.hz, len = s.b - s.a, mid = (s.a + s.b) / 2;
        const off = horizontal ? [0, 9 * s.sgn] : [9 * s.sgn, 0];             // always on the room side of the glass
        const cloth = horizontal ? clothFor(mid, s.line) : clothFor(s.line, mid);
        const folds = Math.max(3, Math.round(len / 7));
        for (let i = 0; i < folds; i++) {
          const t = (i + 0.5) / folds, z = i % 2 ? 1.6 : -1.6;
          const px = horizontal ? s.a + len * t : s.line + z, py = horizontal ? s.line + z : s.a + len * t;
          const m = new THREE.Mesh(new THREE.BoxGeometry(horizontal ? len / folds + 0.6 : 1.4, 29, horizontal ? 1.4 : len / folds + 0.6), cloth);
          m.position.set(px + off[0], 4 + 14.5, py + off[1]);
          inner.add(m);
        }
        box((horizontal ? mid : s.line) + off[0] - (horizontal ? len / 2 : 0.6), (horizontal ? s.line : mid) + off[1] - (horizontal ? 0.6 : len / 2),
          horizontal ? len : 1.2, horizontal ? 1.2 : len, 33.5, 1, M(0x8c96a4), inner, false);     // rail
      }
    }

    // hinged doors (e.g. 2F front door): frame + leaf + handle, leaf swings with the lock/cover state
    const hinged = {};
    for (const dr of fl.doors || []) {
      const vec = { N: [0, -1], S: [0, 1], E: [1, 0], W: [-1, 0] };
      const c = vec[dr.closed], o = vec[dr.open];
      const len = Math.hypot(dr.w >= dr.h ? dr.w : dr.h, 0);
      const pivot = new THREE.Group();
      pivot.position.set(dr.hinge[0], 0, dr.hinge[1]);
      inner.add(pivot);
      const leaf = new THREE.Group();
      pivot.add(leaf);
      const along = c[0] !== 0;                                  // leaf runs along x or z
      const L = Math.max(dr.w, dr.h);
      // photo: active leaf = wood outside / dark charcoal steel inside with a smart lock,
      // next to it a fixed side-light with tall wrought-iron decorative glass in a dark wood frame
      const La = L * 0.6, Ls = L - La;
      const wood = lam(0x8a4f2a), steel = new THREE.MeshStandardMaterial({ color: 0x3a3d42, roughness: 0.5, metalness: 0.3 });
      const inside = dr.inside ? vec[dr.inside] : [-o[0], -o[1]];   // room side
      const faces = wood;                                        // photo: the swinging leaf is wood on both faces
      if (dr.outer) {                                            // charcoal outer (security) door in the opening, seen when open
        const ox = dr.hinge[0] - inside[0] * 3 + c[0] * La / 2, oz = dr.hinge[1] - inside[1] * 3 + c[1] * La / 2;
        const od = new THREE.Mesh(new THREE.BoxGeometry(along ? La : 2, 30, along ? 2 : La), steel);
        od.position.set(ox, 15, oz); inner.add(od);
      }
      const door = new THREE.Mesh(new THREE.BoxGeometry(along ? La : 4, 30, along ? 4 : La), faces);
      door.position.set(c[0] * La / 2, 15, c[1] * La / 2);
      leaf.add(door); edges(door, leaf);
      const lock = new THREE.Mesh(new THREE.BoxGeometry(along ? 2.5 : 1.2, 7, along ? 1.2 : 2.5), M(0x111214));   // smart lock (room side)
      lock.position.set(c[0] * (La - 5) + inside[0] * 2.6, 15, c[1] * (La - 5) + inside[1] * 2.6);
      leaf.add(lock);
      const knob = new THREE.Mesh(new THREE.BoxGeometry(along ? 4 : 1, 1, along ? 1 : 4), M(0xc9a14a));          // lever handle
      knob.position.set(c[0] * (La - 6) - inside[0] * 2.6, 13, c[1] * (La - 6) - inside[1] * 2.6);
      leaf.add(knob);
      // fixed side-light: dark wood frame + decorative glass (scroll pattern texture)
      const cv = document.createElement("canvas"); cv.width = 64; cv.height = 256;
      const cx2 = cv.getContext("2d");
      if (cx2) {
        cx2.fillStyle = "#1f2a33"; cx2.fillRect(0, 0, 64, 256);
        cx2.strokeStyle = "#c9a35a"; cx2.lineWidth = 2;
        for (let yy = 16; yy < 256; yy += 40) {
          cx2.beginPath(); cx2.arc(20, yy, 10, 0.2, Math.PI * 1.6); cx2.stroke();
          cx2.beginPath(); cx2.arc(44, yy + 20, 10, Math.PI, Math.PI * 2.6); cx2.stroke();
        }
        cx2.beginPath(); cx2.moveTo(32, 0); cx2.lineTo(32, 256); cx2.stroke();
      }
      const glassTex = cx2 ? new THREE.CanvasTexture(cv) : null;
      const sx = dr.hinge[0] + c[0] * (La + Ls / 2), sz = dr.hinge[1] + c[1] * (La + Ls / 2);
      const sframe = new THREE.Mesh(new THREE.BoxGeometry(along ? Ls : 4, 30, along ? 4 : Ls), M(0x4a2e1c));
      sframe.position.set(sx, 15, sz); inner.add(sframe);
      for (const side of [1, -1]) {                               // glass visible from both sides
        const gp = new THREE.Mesh(new THREE.PlaneGeometry(Ls * 0.55, 24),
          new THREE.MeshBasicMaterial({ map: glassTex, color: glassTex ? 0xffffff : 0x2a3540 }));
        gp.position.set(sx + (along ? 0 : side * 2.1), 16, sz + (along ? side * 2.1 : 0));
        gp.rotation.y = along ? (side > 0 ? 0 : Math.PI) : (side > 0 ? Math.PI / 2 : -Math.PI / 2);
        inner.add(gp);
      }
      const post = (px, pz) => { const m = new THREE.Mesh(new THREE.BoxGeometry(6, 32, 6), M(0x4e3420)); m.position.set(px, 16, pz); inner.add(m); };
      post(dr.hinge[0], dr.hinge[1]); post(dr.hinge[0] + c[0] * L, dr.hinge[1] + c[1] * L);
      const lintel = new THREE.Mesh(new THREE.BoxGeometry(along ? L : 6, 4, along ? 6 : L), M(0x4a2e1c));
      lintel.position.set(dr.hinge[0] + c[0] * L / 2, 33, dr.hinge[1] + c[1] * L / 2); inner.add(lintel);
      const theta = Math.atan2(c[1] * o[0] - c[0] * o[1], c[0] * o[0] + c[1] * o[1]);
      const arc = new THREE.Mesh(new THREE.RingGeometry(La - 1, La, 40, 1, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false }));
      arc.rotation.x = -Math.PI / 2;
      // ring sector from the closed direction c to the open direction o (angle measured in the plan x/z plane)
      arc.rotation.z = 0;
      const a0 = Math.atan2(-c[1], c[0]), a1 = Math.atan2(-o[1], o[0]);
      const start = ((a1 - a0 + Math.PI * 3) % (Math.PI * 2)) - Math.PI < 0 ? a1 : a0;
      arc.geometry.dispose();
      arc.geometry = new THREE.RingGeometry(La - 1, La, 40, 1, start, Math.PI / 2);
      arc.position.set(dr.hinge[0], 0.9, dr.hinge[1]);
      inner.add(arc);
      hinged[dr.entity] = { leaf, theta, cur: 0, target: 0, when: dr.open_when || "on" };
    }

    // roller garage door: follows the cover state (closed = full height, open = rolled up)
    const doors = {};
    const cover = fl.devices.find((d) => d.kind === "cover");
    if (gd && cover) {
      const along = gd.h >= gd.w;
      const door = new THREE.Mesh(new THREE.BoxGeometry(along ? 5 : gd.w, 34, along ? gd.h : 5), lam(gd.color ? parseInt(String(gd.color).replace("#", ""), 16) : 0xb6bfcc));
      door.geometry.translate(0, -17, 0);
      door.position.set(gd.x + gd.w / 2, 34, gd.y + gd.h / 2);
      inner.add(door);
      edges(door);
      const nSlat = gd.slats || 8;
      for (let i = 1; i < nSlat; i++) {                     // slats
        const s = box(gd.x + gd.w / 2 - 3, gd.y, 6, gd.h, 0, 0.5, M(gd.color ? 0xc4c9d0 : 0x8c96a4), door, false);
        s.position.set(0, -i * (34 / nSlat), 0);
      }
      box(gd.x + gd.w / 2 - 6, gd.y, 12, gd.h, 32, 5, M(0x5d6572));    // roller housing
      doors[cover.entity] = door;
    }

    // cameras and motion sensors: device model + coverage fan in the direction of the plan arrow
    const sensors = {};
    for (const d of fl.devices) {
      if (d.kind !== "camera" && d.kind !== "motion") continue;
      let arrowMat = null;
      const g = new THREE.Group();
      g.position.set(d.x, d.kind === "camera" ? 30 : 26, d.y);
      inner.add(g);
      const yaw = (d.yaw ?? 90) * Math.PI / 180;
      if (d.kind === "camera") {
        const body = new THREE.Mesh(new THREE.BoxGeometry(12, 6, 6), lam(0xf4f6f8));
        body.position.x = 4;
        const lens = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, 2, 16), lam(0x111418));
        lens.rotation.z = Math.PI / 2; lens.position.x = 11;
        const arm = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 6, 8), lam(0x9aa3b0));
        arm.position.set(-2, 3, 0);
        const head = new THREE.Group();
        head.add(body, lens, arm);
        head.rotation.y = -yaw;
        g.add(head);
      } else {
        const dome = new THREE.Mesh(new THREE.SphereGeometry(4, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), lam(0xf4f6f8));
        dome.rotation.x = Math.PI;
        g.add(dome);
        if (d.yaw != null) {
          const arrow = new THREE.Mesh(new THREE.ConeGeometry(2.6, 8, 12), (arrowMat = lam(0x8a8f98)));
          arrow.rotation.z = -Math.PI / 2;
          const holder = new THREE.Group();
          holder.add(arrow); arrow.position.x = 7;
          holder.rotation.y = -yaw;
          g.add(holder);
        }
      }
      let fan = null;
      if (d.yaw != null) {
        const fov = (d.kind === "camera" ? d.fov || 100 : 70) * Math.PI / 180;
        const radius = d.kind === "camera" ? 150 : 80;
        fan = new THREE.Mesh(new THREE.CircleGeometry(radius, 32, -(yaw + fov / 2), fov),
          new THREE.MeshBasicMaterial({ color: d.kind === "camera" ? 0x4fc3f7 : 0x8a8f98, transparent: true,
            opacity: d.kind === "camera" ? 0.16 : 0.1, depthWrite: false, side: THREE.DoubleSide }));
        fan.rotation.x = -Math.PI / 2;
        fan.position.set(d.x, 1.2, d.y);
        inner.add(fan);
      }
      sensors[d.entity] = { g, fan, d, arrowMat };
    }

    // EV charger (wall box with status LED + coiled cable), mounted on the nearest wall
    const chargers = {};
    const carReg = cars;       // 車庫前／後位車輛登錄（充電線依「現在充電的車位」接到那台車）
    for (const d of fl.devices) {
      if (d.kind !== "charger") continue;
      const f = facing(d.x - 3, d.y - 3, 6, 6);
      const rot = { S: 0, N: Math.PI, E: Math.PI / 2, W: -Math.PI / 2 }[f] ?? 0;
      const g = new THREE.Group();
      g.position.set(d.x, 0, d.y);
      g.rotation.y = rot;
      inner.add(g);
      const body = new THREE.Mesh(new THREE.BoxGeometry(11, 17, 4), M(0xeceff2));
      body.position.set(0, 18, 0); g.add(body); edges(body, g);
      const glassM = new THREE.Mesh(new THREE.BoxGeometry(9, 15, 0.6), M(0x2a2f36));
      glassM.position.set(0, 18, 2.2); g.add(glassM);
      const led = new THREE.MeshBasicMaterial({ color: 0x4caf50 });
      const bar = new THREE.Mesh(new THREE.BoxGeometry(1.2, 9, 0.5), led);
      bar.position.set(0, 19, 2.6); g.add(bar);
      const coil = new THREE.Mesh(new THREE.TorusGeometry(4.5, 0.7, 8, 24), M(0x1b1d22));
      coil.position.set(0, 7, 2.5); g.add(coil);
      const plug = new THREE.Mesh(new THREE.BoxGeometry(2.5, 4, 2.5), M(0x1b1d22));
      plug.position.set(5, 13, 2.6); g.add(plug);
      // cable to the car (Tesla charge port = left rear light) or hanging from the box when unplugged
      const cars = (fl.furniture || []).filter((c) => c.type === "car");
      let car = cars.sort((a, b) => Math.hypot(a.x + a.w / 2 - d.x, a.y + a.h / 2 - d.y) - Math.hypot(b.x + b.w / 2 - d.x, b.y + b.h / 2 - d.y))[0];
      const inward = { N: [0, -1], S: [0, 1], E: [1, 0], W: [-1, 0] }[f] || [0, -1];   // from the wall into the room (same side the box faces)
      const start = new THREE.Vector3(d.x + inward[0] * 6 + (inward[1] ? 5 : 0), 13, d.y + inward[1] * 6 + (inward[0] ? 5 : 0));
      let plugged = null;
      if (car) {
        const alongX = (car.axis || "x") === "x";
        const L = (alongX ? car.w : car.h) * 0.92, Wd = (alongX ? car.h : car.w) * 0.62;
        const fv = { E: [1, 0], W: [-1, 0], S: [0, 1], N: [0, -1] }[car.front || (alongX ? "E" : "S")];
        const rv = [-fv[1], fv[0]];                          // car's right-hand side (facing along fv)
        const cxm = car.x + car.w / 2, cym = car.y + car.h / 2;
        const P = (a, b, y) => new THREE.Vector3(cxm + fv[0] * a + rv[0] * b, y, cym + fv[1] * a + rv[1] * b);
        // charge port: front-right of the car; the cable goes around the front end along the near (left) side
        const port = P(L * 0.36, Wd * 0.47, 10);
        const pts = [start, new THREE.Vector3(start.x + inward[0] * 12, 2, start.z + inward[1] * 12),
          P(L * 0.05, -(Wd / 2 + 16), 1.8), P(L * 0.5 + 16, -(Wd / 2 + 14), 1.8), P(L * 0.5 + 18, Wd * 0.25, 1.8),
          P(L * 0.36 + 8, Wd * 0.58, 3), port];
        plugged = new THREE.CatmullRomCurve3(pts, false, "catmullrom", 0.4);
      }
      const hang = new THREE.CatmullRomCurve3([start, new THREE.Vector3(start.x + inward[0] * 6, 7, start.z + inward[1] * 6),
        new THREE.Vector3(start.x + inward[0] * 14, 2, start.z + inward[1] * 14 + 6),
        new THREE.Vector3(start.x + inward[0] * 24, 1.6, start.z + inward[1] * 24 + 10)]);
      const cableMat = new THREE.MeshBasicMaterial({ color: 0x777c85 });
      const tube = (curve) => { const m = new THREE.Mesh(new THREE.TubeGeometry(curve, 64, 1.3, 8, false), cableMat); inner.add(m); return m; };
      const cabPlug = plugged ? tube(plugged) : null, cabHang = tube(hang);
      const pulseMat = new THREE.MeshBasicMaterial({ color: 0xbfe3ff });
      const pulses = [];
      if (plugged) for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(2.3, 10, 8), pulseMat); m.visible = false; inner.add(m); pulses.push(m); }
      const portDot = plugged ? new THREE.Mesh(new THREE.SphereGeometry(2.6, 10, 8), cableMat) : null;
      if (portDot) { portDot.position.copy(plugged.getPoint(1)); inner.add(portDot); }
      const chg = { led, cableMat, pulseMat, cabPlug, cabHang, pulses, curve: plugged, portDot, key: "" };
      // 依充電中的車位重畫充電線：Luxgen N7 充電孔在右前方、Tesla Model 3 在左後方（尾燈旁）；車頭朝內時整台車轉 180°，孔位跟著轉
      chg.route = (c, slot, inside) => {
        const yaw = c.baseYaw + (inside ? Math.PI : 0), gp = c.g.position, Y = new THREE.Vector3(0, 1, 0);
        const loc = (a, b, y) => new THREE.Vector3(a, y, b).applyAxisAngle(Y, yaw).add(new THREE.Vector3(gp.x, 0, gp.z));
        const isTesla = slot === "tesla_model3" || slot === "sedan";
        const kindKey = slot === "tesla_model3" ? "tesla" : slot === "luxgen_n7" ? "luxgen" : slot === "suv" ? "suv" : slot === "sedan" ? "sedan" : "luxgen";
        const pl = c.models?.[kindKey]?.port;      // V4.3.8：用車模實際外形算出的孔位；模型還沒載入時退回估算值
        const sd = pl ? [pl.x, pl.z] : isTesla ? [-0.46 * c.L, -0.40 * c.W] : [0.34 * c.L, 0.40 * c.W];      // z 負＝車的左側、正＝右側
        const py = pl ? pl.y : 11;
        const sg = Math.sign(sd[1]) || 1;
        const port = loc(sd[0], sd[1], py);
        const near = isTesla ? loc(sd[0] - 6, sd[1] - 2, py * 0.65) : loc(sd[0], sd[1] + sg * 6, py * 0.65);
        const out = isTesla ? loc(sd[0] - 14, sg * (c.W / 2 + 12), 1.8) : loc(sd[0], sg * (c.W / 2 + 14), 1.8);
        const f1 = new THREE.Vector3(start.x + inward[0] * 10, 1.8, start.z + inward[1] * 10);
        // 沿著車位與腳踏車／櫃子之間的走道地面走線（z ≈ gp.z + c.W/2 + 28），完全避開左側櫃子、桌子、水桶與腳踏車，也不穿過後車
        const laneZ = gp.z + c.W / 2 + 28;
        const p1 = new THREE.Vector3(THREE.MathUtils.lerp(f1.x, out.x, 0.35), 1.8, THREE.MathUtils.lerp(f1.z, laneZ, 0.55));
        const p2 = new THREE.Vector3(THREE.MathUtils.lerp(f1.x, out.x, 0.72), 1.8, laneZ);
        if (out.z < gp.z - 5) {
          // 若充電孔在車位另一側（北側 z < gp.z），先走外車道繞過車頭／車尾轉角再進入
          const endX = gp.x + (out.x < gp.x ? -(c.L / 2 + 12) : (c.L / 2 + 12));
          return [start, f1, p1, new THREE.Vector3(endX, 1.8, laneZ), new THREE.Vector3(endX, 1.8, out.z), out, near, port];
        }
        return [start, f1, p1, p2, out, near, port];
      };
      chg.setTarget = (key, pts) => {
        if (key === chg.key) return; chg.key = key;
        if (chg.cabPlug) { inner.remove(chg.cabPlug); chg.cabPlug.geometry.dispose(); chg.cabPlug = null; }
        if (!pts) { chg.curve = null; return; }
        chg.curve = new THREE.CatmullRomCurve3(pts, false, "catmullrom", 0.4);
        chg.cabPlug = tube(chg.curve);
        if (!chg.pulses.length) for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(2.3, 10, 8), pulseMat); m.visible = false; inner.add(m); chg.pulses.push(m); }
        if (!chg.portDot) { chg.portDot = new THREE.Mesh(new THREE.SphereGeometry(2.6, 10, 8), cableMat); inner.add(chg.portDot); }
        chg.portDot.position.copy(chg.curve.getPoint(1));
      };
      chargers[d.entity] = chg;
    }

    // UniFi network gear, modelled by product name: UDM SE (main gateway, 1U box), U6-Pro/Lite (ceiling disc),
    // U6-IW (in-wall plate), U6 Extender (plug-in), U6 Mesh (small tower); status LED + wifi rings follow *_state
    const aps = {};
    for (const d of fl.devices) {
      if (d.kind !== "ap") continue;
      const id = d.entity, white = M(0xf4f5f7);
      const led = new THREE.MeshBasicMaterial({ color: 0x3d9bff });
      const g = new THREE.Group();
      g.position.set(d.x, 0, d.y);
      inner.add(g);
      let top = 20;
      if (/switch/.test(id)) {                                                 // Switch Lite 8 PoE: small white 8-port box on a shelf
        g.position.y = 6.5;                                                  // sits on the 3F desk (top at 20) rather than a shelf
        const sh = new THREE.Mesh(new THREE.BoxGeometry(20, 1, 12), M(0x6b4a30)); sh.position.set(0, 13.5, 0); g.add(sh);
        const body = new THREE.Mesh(new THREE.BoxGeometry(18, 2.4, 9), white); body.position.set(0, 15.2, 0); g.add(body);
        const ports = new THREE.Mesh(new THREE.PlaneGeometry(14, 0.9), M(0x2a2e35)); ports.position.set(0, 15.2, 4.55); g.add(ports);
        const bar = new THREE.Mesh(new THREE.BoxGeometry(18, 0.3, 0.3), led); bar.position.set(0, 16.5, 4.4); g.add(bar);
        top = 17;
      } else if (/udm/.test(id)) {                                                    // UDM SE on a shelf: silver 1U chassis, touch display, port row
        const sh = new THREE.Mesh(new THREE.BoxGeometry(26, 1, 14), M(0x6b4a30)); sh.position.set(0, 13.5, 0); g.add(sh);
        const body = new THREE.Mesh(new THREE.BoxGeometry(24, 2.6, 12), M(0xd6d9de)); body.position.set(0, 15.3, 0); g.add(body);
        const scr = new THREE.Mesh(new THREE.PlaneGeometry(4, 1.6), new THREE.MeshBasicMaterial({ color: 0x5ab0ff })); scr.position.set(-8, 15.3, 6.05); g.add(scr);
        const ports = new THREE.Mesh(new THREE.PlaneGeometry(13, 1), M(0x2a2e35)); ports.position.set(3, 15.3, 6.05); g.add(ports);
        const bar = new THREE.Mesh(new THREE.BoxGeometry(24, 0.3, 0.3), led); bar.position.set(0, 16.7, 6); g.add(bar);
        top = 17;
      } else if (/iw/.test(id) || /extender/.test(id)) {                      // wall unit facing into the room
        const f = facing(d.x - 3, d.y - 3, 6, 6);
        g.rotation.y = { S: 0, N: Math.PI, E: Math.PI / 2, W: -Math.PI / 2 }[f] ?? 0;
        const iw = /iw/.test(id), z0 = iw ? 9 : 4;
        const body = new THREE.Mesh(new THREE.BoxGeometry(iw ? 6 : 5, iw ? 9 : 7, iw ? 1.6 : 3), white); body.position.set(0, z0 + (iw ? 4.5 : 3.5), 1); g.add(body);
        const dot = new THREE.Mesh(new THREE.BoxGeometry(iw ? 3 : 1.2, 0.5, 0.3), led); dot.position.set(0, z0 + (iw ? 8 : 6), iw ? 1.9 : 2.6); g.add(dot);
        top = z0 + 10;
      } else if (/mesh/.test(id)) {                                            // U6 Mesh: slim white tower on a stand
        const body = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 1.8, 9, 16), white); body.position.set(0, 4.5 + 13, 0); g.add(body);
        const base = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.6, 0.6, 16), white); base.position.set(0, 13.3, 0); g.add(base);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(1.85, 0.25, 6, 20), led); ring.rotation.x = Math.PI / 2; ring.position.set(0, 21.5, 0); g.add(ring);
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 13, 8), M(0x9aa0a8)); post.position.set(0, 6.5, 0); g.add(post);
        top = 23;
      } else {                                                                 // ceiling disc (U6-Pro larger than U6-Lite)
        const r = /pro/.test(id) ? 6.5 : 5;
        const disc = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.92, 1.4, 28), white); disc.position.set(0, 33.2, 0); g.add(disc);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(r * 0.55, 0.3, 6, 24), led); ring.rotation.x = Math.PI / 2; ring.position.set(0, 32.45, 0); g.add(ring);
        top = 31;
      }
      // wifi symbol: three arcs above the unit, shown while connected
      const wifi = new THREE.Group();
      const wmat = new THREE.MeshBasicMaterial({ color: 0x3d9bff, transparent: true, opacity: 0.9, depthWrite: false });
      for (const [k, rad] of [[0, 2], [1, 4], [2, 6]]) {
        const arc = new THREE.Mesh(new THREE.TorusGeometry(rad, 0.45, 6, 20, Math.PI / 2), wmat);
        arc.rotation.z = Math.PI / 4; arc.userData.k = k; wifi.add(arc);
      }
      const dotw = new THREE.Mesh(new THREE.SphereGeometry(0.8, 10, 8), wmat); wifi.add(dotw);
      wifi.position.set(0, /udm|mesh|switch/.test(id) ? top + 3 : top - (/iw|extender/.test(id) ? -2 : 8), 0);
      if (!/udm|mesh|switch/.test(id) && !/iw|extender/.test(id)) wifi.rotation.z = Math.PI;   // under a ceiling disc: arcs point down
      g.add(wifi);
      aps[id] = { led, wifi, wmat };
    }

    // light glow on the floor (colour + brightness follow the light)
    const decals = {};
    for (const d of fl.devices) {
      if (d.kind === "light" || d.light) {
        const m = new THREE.Mesh(
          new THREE.PlaneGeometry(130, 130),
          new THREE.MeshBasicMaterial({ map: this._glowTex, transparent: true, depthWrite: false,
            blending: THREE.AdditiveBlending, color: 0xffd9a0, opacity: 0 }));
        m.rotation.x = -Math.PI / 2;
        m.position.set(d.x, 4.5, d.y);
        inner.add(m);
        decals[d.entity] = m;
      }
    }
    // V4.2.6 五樓保全燈光：地面燈條（實心）＋向上淡出的光幕＋地面光暈，三者同色；顏色／閃爍在 hass 更新與 _tickFlow 處理
    if (!this._beamTex) {                                       // 光幕：下亮上暗（加成混色，黑＝透明）
      const c = document.createElement("canvas"); c.width = 4; c.height = 64;
      const x = c.getContext("2d"), gr = x.createLinearGradient(0, 0, 0, 64);
      gr.addColorStop(0, "#000"); gr.addColorStop(0.55, "#2a2a2a"); gr.addColorStop(1, "#fff");
      x.fillStyle = gr; x.fillRect(0, 0, 4, 64);
      this._beamTex = new THREE.CanvasTexture(c);
    }
    const beams = [];
    for (const b of fl.security_beams || SEC_BEAMS[fl.label] || []) {
      const dx = b.x2 - b.x1, dy = b.y2 - b.y1, len = Math.hypot(dx, dy);
      if (!len) continue;
      const bg = new THREE.Group();
      bg.position.set((b.x1 + b.x2) / 2, 0, (b.y1 + b.y2) / 2);
      bg.rotation.y = -Math.atan2(dy, dx);                     // 本地 X 軸沿著線
      const add = { blending: THREE.AdditiveBlending, transparent: true, depthWrite: false };
      const coreM = new THREE.MeshBasicMaterial({ color: 0x8e8e93 });
      const core = new THREE.Mesh(new THREE.BoxGeometry(len, 0.8, 1.6), coreM); core.position.y = 0.7; bg.add(core);
      const curtM = new THREE.MeshBasicMaterial({ color: 0x8e8e93, map: this._beamTex, opacity: 0.75, side: THREE.DoubleSide, ...add });
      const curt = new THREE.Mesh(new THREE.PlaneGeometry(len, 30), curtM); curt.position.y = 15.5; bg.add(curt);
      const haloM = new THREE.MeshBasicMaterial({ color: 0x8e8e93, map: this._glowTex, opacity: 0.8, ...add });
      const halo = new THREE.Mesh(new THREE.PlaneGeometry(len + 26, 44), haloM); halo.rotation.x = -Math.PI / 2; halo.position.y = 1.3; bg.add(halo);
      bg.visible = false;                                      // 狀態實體讀到才顯示
      inner.add(bg);
      beams.push({ b, g: bg, mats: [coreM, curtM, haloM], pal: ["#8e8e93"], ph: -1 });
    }
    // everything except the plan shell (slab, walls) and the light glow is "detail" and is hidden in the whole-house view
    const keep = new Set([plan, ...Object.values(decals), ...beams.map((x) => x.g)]);
    const detail = inner.children.filter((c) => !keep.has(c));
    return { group, decals, doors, hinged, sensors, fixtures, chargers, cars, aps, detail, fl, inner, beams };
  }

  // parametric furniture in plan coordinates (x/y = north-west corner, w along x, h along y)
  // V4.5（UI4.5）家具精緻化：圓角（rgeo）、門片縫／把手／踢腳、床墊被子枕頭、沙發座墊靠墊、書本、盆栽葉叢、馬桶／洗手台／淋浴細節等；
  //   大多數家具改在「區域座標」(frameAt) 建模：原點＝家具中心地面、+Z＝正面（face／head／back 推得）、X＝寬度方向。
  //   靜態家具建好後在 _buildFloor 依材質合併（mergeStatic），所以細節變多、繪製呼叫反而比原本少；車子不合併（會動）。
  _furniture(THREE, f, fl, { box, cyl, rbox, rgeo, M, lam, inner, edges, facing, cars }) {
    const { x, y, w, h } = f;
    const onDesk = (fl.furniture || []).some((o) => ["desk", "table"].includes(o.type) && o !== f &&
      x >= o.x - 2 && y >= o.y - 2 && x + w <= o.x + o.w + 2 && y + h <= o.y + o.h + 2);
    const z = onDesk ? 19 : 0;
    const wood = M(0xa47b52), woodDark = M(0x6e4f33), white = M(0xf3f5f8), fabric = M(0x8d97a8);
    const hex = (c, d) => parseInt(String(c || d).replace("#", ""), 16);
    const P = (a, b, c) => new THREE.Vector3(a, b, c);
    const rod = (parent, a, b, r, mat) => {                                   // thin tube between two points (bike frames, ladders)
      const v = new THREE.Vector3().subVectors(b, a);
      const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, Math.max(v.length(), 0.1), 6), mat);
      m.position.copy(a).addScaledVector(v, 0.5);
      m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.normalize());
      parent.add(m);
      return m;
    };
    // ── V4.5 helpers ──
    const chrome = M(0xc9ced6), steel = M(0x9aa0a8), blk = M(0x1e1f22);
    const OPP = { N: "S", S: "N", E: "W", W: "E" };
    const YAW = { S: 0, N: Math.PI, E: Math.PI / 2, W: -Math.PI / 2 };
    const shade = (c, k) => new THREE.Color(c).multiplyScalar(k).getHex();
    const frameAt = (front, z0 = z) => {                                      // local frame: origin = footprint centre on the floor, +Z = front
      const g = new THREE.Group();
      g.position.set(x + w / 2, z0, y + h / 2);
      g.rotation.y = YAW[front] ?? 0;
      inner.add(g);
      const ns = front !== "E" && front !== "W";
      return { g, W: ns ? w : h, D: ns ? h : w, th: g.rotation.y };
    };
    const lb = (g, cx, y0, cz, sw, sh, sd, mat, r = 0, rv = r * 0.4, s = 2) => {   // box in a local frame, bottom at y0; r > 0 = rounded
      sw = Math.max(sw, 0.2); sh = Math.max(sh, 0.12); sd = Math.max(sd, 0.2);
      const geo = r > 0
        ? rgeo(sw, sh, sd, Math.max(0.05, Math.min(r, sw / 2 - 0.02, sd / 2 - 0.02)), Math.max(0.04, Math.min(rv, sh / 2 - 0.02)), s)
        : new THREE.BoxGeometry(sw, sh, sd);
      const m = new THREE.Mesh(geo, mat); m.position.set(cx, y0 + sh / 2, cz); g.add(m); return m;
    };
    const lcy = (g, cx, y0, cz, rt, rb, hh, mat, seg = 18) => {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, Math.max(hh, 0.05), seg), mat); m.position.set(cx, y0 + hh / 2, cz); g.add(m); return m;
    };
    const blob = (g, cx, cy, cz, r, mat, sy = 1, det = 1) => {
      const m = new THREE.Mesh(new THREE.IcosahedronGeometry(r, det), mat); m.scale.y = sy; m.position.set(cx, cy, cz); g.add(m); return m;
    };
    const lE = (m, g) => { edges(m, g); return m; };
    const rnd = (i, k = 1) => { const s = Math.sin((i + 1) * 12.9898 * k + (x * 0.731 + y * 1.137)) * 43758.5453; return s - Math.floor(s); };   // stable per-item noise
    switch (f.type) {
      case "bed": {
        const head = f.head || "N";
        const { g, W, D } = frameAt(OPP[head], 0);                            // +Z = foot end, headboard at -Z
        const hb = 4.5, L = D - hb, zc = (hb) / 2;                             // mattress zone (in front of the headboard)
        const duvetHex = hex(f.color, "#6f8fc4");
        lb(g, 0, 0, zc, W - 8, 2.2, L - 8, M(0x2e2118));                       // dark recessed plinth
        lE(lb(g, 0, 2.2, zc, W, 5.8, L, woodDark), g);                         // bed frame (top 8)
        lb(g, 0, 7.6, zc - 0.4, W - 3, 7.4, L - 3, M(0xf4f2ee), 4, 1.6);       // mattress (top 15)
        const bl = L * 0.64, bz = D / 2 - 0.5 - bl / 2;                        // duvet over the foot end, draping over the sides
        lb(g, 0, 10.2, bz, W - 1.2, 6.4, bl, M(duvetHex), 4.5, 1.8);           // duvet (top 16.6)
        lb(g, 0, 15.4, bz - bl / 2 + 3.2, W - 1.4, 1.9, 6.4, M(0xe9eef7), 3, 0.9);       // folded-back sheet
        lb(g, 0, 16.45, bz + bl * 0.26, W - 0.8, 0.4, bl * 0.2, M(shade(duvetHex, 0.7)), 0.6, 0.15, 1);   // bed runner across the foot
        const two = W >= 110, pw = two ? (W - 14) / 2 : Math.min(W - 12, 60), pd = Math.min(26, L * 0.15);
        for (const i of two ? [-1, 1] : [0]) lb(g, i * (pw / 2 + 2), 14.4, -D / 2 + hb + 2.5 + pd / 2, pw, 3.8, pd, M(0xfbfbf8), 5, 1.6);   // pillows
        if (two) lb(g, 0, 14.6, -D / 2 + hb + 4.5 + pd, Math.min(W * 0.26, 34), 2.6, 8, M(shade(duvetHex, 1.15)), 3.5, 1.1);              // small cushion
        lE(lb(g, 0, 0, -D / 2 + hb / 2, W + 2, 26, hb, woodDark), g);          // headboard
        lb(g, 0, 15.2, -D / 2 + hb + 0.6, W - 8, 9.6, 1.4, M(0xcdbfa9), 1.2, 1.2);   // padded panel
        break;
      }
      case "desk": case "table": case "coffee": {
        const top = f.type === "coffee" ? 10 : 18;
        if (f.round) {
          const cx = x + w / 2, cy = y + h / 2;
          cyl(cx, cy, w / 2, h / 2, top, 2, wood);
          cyl(cx, cy, w / 2 - 1.5, h / 2 - 1.5, top - 0.8, 0.8, woodDark);
          cyl(cx, cy, 2, 2, 1, top - 1.8, woodDark);
          cyl(cx, cy, Math.min(w, h) * 0.22, Math.min(w, h) * 0.22, 0, 1.2, woodDark);
          break;
        }
        const along = w >= h, fr0 = facing(x, y, w, h);
        const front = along ? (fr0 === "N" ? "N" : "S") : (fr0 === "W" ? "W" : "E");
        const { g, W, D } = frameAt(front, 0);                                 // X along the long side
        const marble = f.style === "marble", light = f.style === "light", solid = f.style === "wood";
        const topM = marble ? M(0xe9dcc6) : light ? M(0xc79a63) : solid ? M(0x8a5530) : wood;
        const legM = marble ? M(0x5a3a26) : light ? M(0x2b2b2e) : solid ? M(0x6b3f22) : woodDark;
        const tt = marble ? 2.2 : 2;
        lb(g, 0, top, 0, W, tt, D, topM, 1.2, 0.5, 1);                         // top with eased edges
        if (marble) {                                                          // solid wood box base + recessed plinth + marble veins (photo)
          lE(lb(g, 0, 1.2, 0, W - 6, top - 1.8, D - 6, legM), g);
          lb(g, 0, 0, 0, W - 10, 1.2, D - 10, M(0x2e1f14));
          lb(g, 0, top - 0.6, 0, W - 4, 0.6, D - 4, M(0x4a3020));
          for (let i = 0; i < 5; i++) {
            lb(g, (rnd(i) - 0.5) * W * 0.6, top + tt - 0.02, (rnd(i, 3) - 0.5) * D * 0.6, W * (0.16 + rnd(i, 5) * 0.2), 0.08, 0.45, M(0xcdbfa6)).rotation.y = (rnd(i, 7) - 0.5) * 1.4;
          }
          break;
        }
        const lt = solid ? 4 : light ? 2.6 : 3, ins = solid ? 2 : 1.5, lx = W / 2 - ins - lt / 2, lz = D / 2 - ins - lt / 2;
        for (const sx of [-1, 1]) for (const sz of [-1, 1]) lE(lb(g, sx * lx, 0, sz * lz, lt, top, lt, legM), g);
        for (const sz of [-1, 1]) lb(g, 0, top - 2.2, sz * lz, 2 * lx - lt, 2.2, 0.8, legM);   // aprons
        for (const sx of [-1, 1]) lb(g, sx * lx, top - 2.2, 0, 0.8, 2.2, 2 * lz - lt, legM);
        if (f.type === "coffee") lb(g, 0, 2.5, 0, 2 * lx, 0.8, 2 * lz, topM);   // lower shelf
        if (f.type === "desk" && W >= 150) {                                   // drawer pedestal under the far end
          const pw = Math.min(40, W * 0.18), px = lx - lt / 2 - pw / 2 - 0.6, pdp = D - 2 * ins - 3;
          const pm = light ? M(0xd9b789) : topM, df = light ? M(0xcfa977) : M(shade(0xa47b52, 1.1));
          lE(lb(g, px, 0.6, 0, pw, top - 2.8, pdp, pm), g);
          for (const [i, hz] of [[0, 1.2], [1, 6.6], [2, 12]]) {
            const dh = i === 2 ? 3 : 5;
            lb(g, px, hz, pdp / 2 + 0.25, pw - 1.4, dh, 0.5, df);
            lb(g, px, hz + dh * 0.55, pdp / 2 + 0.75, pw * 0.36, 0.45, 0.5, chrome);
          }
        }
        break;
      }
      case "chair": {
        const face = f.face || "N";
        const { g, W, D } = frameAt(face, 0);                                  // +Z = the way the sitter faces; back rest at -Z
        if (f.style === "office") {                                            // black office chair: 5-star base on casters, gas lift, padded seat, curved back, arms
          const k = Math.min(W, D) / 2 - 1.5, base = M(0x2a2c30);
          for (let i = 0; i < 5; i++) {
            const a = (i / 5) * Math.PI * 2 + 0.3, ex = Math.cos(a) * k, ez = Math.sin(a) * k;
            rod(g, P(0, 1.7, 0), P(ex, 0.9, ez), 0.5, base);
            blob(g, ex, 0.6, ez, 0.75, blk, 0.8, 0);                           // caster
          }
          lcy(g, 0, 1.2, 0, 0.75, 0.9, 7.2, steel, 10);                         // gas lift
          lcy(g, 0, 8.2, 0, 2.4, 1.7, 1, base, 12);                             // seat mechanism
          lb(g, 0, 9.2, 0.6, W - 4, 2.8, D - 5, blk, 3, 1);                     // padded seat (top 12)
          lb(g, 0, 12.2, -D / 2 + 2.6, W - 6, 12, 2.6, blk, 2.5, 1.6).rotation.x = -0.1;   // back (top ≈ 24)
          lb(g, 0, 14.6, -D / 2 + 3.9, W * 0.42, 2.6, 0.7, M(0x3a3c40), 0.3, 0.3).rotation.x = -0.1;   // lumbar band
          for (const sd of [-1, 1]) {
            lb(g, sd * (W / 2 - 2.4), 11.4, -1, 1, 3.6, 1.2, base);
            lb(g, sd * (W / 2 - 2.4), 14.8, -0.2, 2.2, 0.9, D * 0.45, base, 0.8, 0.3);
          }
          break;
        }
        if (f.style === "wood") {                                              // wooden dining chair with slatted back (photo)
          const wd = M(0x8a5530), wdk = M(0x6b3f22);
          for (const sx of [-1, 1]) for (const sz of [-1, 1]) lb(g, sx * (W / 2 - 2), 0, sz * (D / 2 - 2), 1.8, 8.6, 1.8, wdk);
          for (const sz of [-1, 1]) lb(g, 0, 2.4, sz * (D / 2 - 2), W - 4, 0.8, 0.7, wdk);   // stretchers
          for (const sx of [-1, 1]) lb(g, sx * (W / 2 - 2), 2.4, 0, 0.7, 0.8, D - 4, wdk);
          lb(g, 0, 8.6, 0.4, W - 2, 1.6, D - 2.4, wd, 1, 0.4, 1);               // seat
          lb(g, 0, 10.2, 0.9, W - 5, 0.8, D - 5.4, M(0xb08a62), 1.6, 0.35);     // seat pad
          for (const sx of [-1, 1]) lb(g, sx * (W / 2 - 2), 10.2, -D / 2 + 1.5, 1.8, 13.8, 1.8, wdk);   // back posts (top 24)
          for (const hz of [14, 18, 21.8]) lb(g, 0, hz, -D / 2 + 1.5, W - 4.6, 1.6, 1, wd, 0.4, 0.4, 1);  // slats
          break;
        }
        for (const sx of [-1, 1]) for (const sz of [-1, 1]) lcy(g, sx * (W / 2 - 3), 0, sz * (D / 2 - 3), 0.9, 0.7, 8.8, woodDark, 8);
        lb(g, 0, 8.6, 0.6, W - 3, 3.4, D - 4, fabric, 2.4, 1);                // upholstered seat
        lb(g, 0, 11.4, -D / 2 + 2, W - 4, 12.6, 3, fabric, 2, 1.4).rotation.x = -0.08;
        break;
      }
      case "sofa": {
        const b = f.back || "N";
        const { g, W, D, th } = frameAt(OPP[b], 0);                            // +Z = seat front, back rest at -Z
        const beige = f.style === "beige";
        const base = beige ? M(0x5a3a26) : M(0x717a8a), cush = beige ? M(0xe0d4bd) : M(0xaab3c2), cush2 = beige ? M(0xd6c8ae) : M(0x9ea8b8);
        const t = 10, aw = 7;
        // an L-shaped set is two sofa pieces: no arm where the other piece continues
        const cx0 = x + w / 2, cy0 = y + h / 2, ct = Math.cos(th), st = Math.sin(th);
        const joined = (sd) => {
          const lx = sd * (W / 2 + 4), px = cx0 + lx * ct, py = cy0 - lx * st;
          return (fl.furniture || []).some((o) => o.type === "sofa" && px >= o.x - 1 && px <= o.x + o.w + 1 && py >= o.y - 1 && py <= o.y + o.h + 1);
        };
        const arms = [-1, 1].filter((sd) => !joined(sd));
        const sx0 = -W / 2 + (arms.includes(-1) ? aw : 0), sx1 = W / 2 - (arms.includes(1) ? aw : 0), SW = sx1 - sx0;
        for (const sx of [-1, 1]) for (const sz of [-1, 1]) lb(g, sx * (W / 2 - 3), 0, sz * (D / 2 - 3), 2.4, 1.6, 2.4, M(0x2e1f14));   // short feet
        lE(lb(g, 0, 1.6, 0, W, 6, D, base), g);                               // wooden plinth / frame (top 7.6)
        lE(lb(g, 0, 1.6, -D / 2 + t / 2, W, 11, t, base), g);                   // back frame (top 12.6)
        const n = Math.max(1, Math.round(SW / 58)), cw = SW / n;
        for (let i = 0; i < n; i++) {
          const cx = sx0 + cw * (i + 0.5);
          lb(g, cx, 7.4, t / 2 + 0.3, cw - 1, 4.8, D - t - 1.4, cush, 3.2, 1.3);           // seat cushion (top 12.2)
          lb(g, cx, 11.6, -D / 2 + t - 2.2, cw - 1.2, 9.6, 6, cush2, 3, 1.6).rotation.x = -0.12;   // back cushion (top ≈ 21)
        }
        for (const sd of arms) lb(g, sd * (W / 2 - aw / 2), 1.6, 0, aw, 12.6, D, base, 2.2, 1.1);   // arms (top 14.2)
        if (arms.length && SW > 40) {                                          // throw pillow by an arm
          const sd = arms[0];
          lb(g, sd * (SW / 2 - 7) + (sx0 + sx1) / 2, 11.8, -D / 2 + t + 3, 11, 7, 3.4, beige ? M(0x9c7b5b) : M(0x6f8fc4), 2.4, 1.6)
            .rotation.set(-0.35, sd * 0.25, sd * 0.12);
        }
        break;
      }
      case "wardrobe": case "cabinet": case "counter": {
        const H = f.height || (f.type === "wardrobe" ? 33 : f.type === "counter" ? 18 : 15);
        const front = f.face || facing(x, y, w, h);                             // doors open towards the room
        const { g, W, D } = frameAt(front, 0);
        const ward = f.type === "wardrobe", counter = f.type === "counter";
        const bodyHex = f.color ? hex(f.color) : ward ? 0x8b6a4b : 0xa47b52;
        const bodyM = M(shade(bodyHex, 0.74)), doorM = M(bodyHex), kick = M(shade(bodyHex, 0.45)), handle = M(0xd8dde4);   // darker carcass so door reveals read
        const pl = Math.min(1.6, H * 0.1), capH = ward ? 0.7 : counter ? 0 : 0.6, bodyTop = H - capH;
        lE(lb(g, 0, pl, -0.3, W, bodyTop - pl, D - 0.6, bodyM), g);           // carcass
        lb(g, 0, 0, -0.9, W - 0.6, pl, D - 1.8, kick);                        // recessed toe kick
        const n = Math.max(1, Math.round(W / 48)), s = W / n, fz = D / 2 - 0.6;   // fz = carcass front face
        const dTop = bodyTop - 0.4;
        for (let i = 0; i < n; i++) {
          const cx = -W / 2 + s * (i + 0.5);
          if (ward) {                                                          // two tall doors per module, bar pulls at the meeting edge
            for (const sd of [-1, 1]) lE(lb(g, cx + sd * s / 4, pl + 0.3, fz + 0.25, s / 2 - 0.8, dTop - pl - 0.3, 0.5, doorM), g);
            for (const sd of [-1, 1]) lb(g, cx + sd * 1.3, H * 0.42, fz + 0.75, 0.5, H * 0.2, 0.5, handle);
            continue;
          }
          const drw = H >= 12 ? Math.min(4, H * 0.24) : 0;                     // drawer row under the top
          if (drw) {
            lE(lb(g, cx, dTop - drw, fz + 0.25, s - 0.9, drw - 0.3, 0.5, doorM), g);
            lb(g, cx, dTop - drw / 2 - 0.35, fz + 0.75, Math.min(s * 0.3, 12), 0.45, 0.5, handle);
          }
          const dh = dTop - drw - pl - 0.6;
          if (s >= 34) {
            for (const sd of [-1, 1]) lE(lb(g, cx + sd * s / 4, pl + 0.3, fz + 0.25, s / 2 - 0.8, dh, 0.5, doorM), g);
            for (const sd of [-1, 1]) lb(g, cx + sd * 1.6, pl + 0.3 + dh * 0.58, fz + 0.75, 0.5, dh * 0.28, 0.5, handle);
          } else {
            lE(lb(g, cx, pl + 0.3, fz + 0.25, s - 0.9, dh, 0.5, doorM), g);
            lb(g, cx + s / 2 - 3, pl + 0.3 + dh * 0.58, fz + 0.75, 0.5, dh * 0.28, 0.5, handle);
          }
        }
        if (ward) lE(lb(g, 0, bodyTop, -0.2, W + 0.8, capH, D + 0.4, M(shade(bodyHex, 0.85))), g);     // cornice
        else if (counter) lb(g, 0, H, 0.3, W + 0.4, 1.5, D + 1.2, f.top ? M(hex(f.top)) : M(0xe9ecef), 0.7, 0.45, 1);   // worktop, eased front edge
        else lE(lb(g, 0, bodyTop, 0, W + 0.4, capH, D + 0.4, M(shade(bodyHex, 0.92))), g);            // top board
        break;
      }
      case "shelf": {
        const front = f.face || facing(x, y, w, h);
        const { g, W, D } = frameAt(front, 0);
        const H = 29, storage = f.style === "storage" || !!fl.garage_door;     // garage floor: storage rack with bins and cans instead of books
        for (const sd of [-1, 1]) lE(lb(g, sd * (W / 2 - 0.8), 0, 0, 1.6, H, D, woodDark), g);
        lb(g, 0, 0, -D / 2 + 0.3, W - 1.6, H, 0.6, M(0x8a6a4a));              // back panel
        const lv = [0, 9, 18, 27.5];
        for (const hz of lv) lE(lb(g, 0, hz, 0.2, W - 3.2, 1.5, D - 0.4, wood), g);
        const cols = storage ? [0x3d78c4, 0xd35f5f, 0xe0b04a, 0x4f9a6a, 0xd8c3a0, 0x6b6f76] : [0xd35f5f, 0x5f8fd3, 0xe0b04a, 0x4f9a6a, 0xf0ece2, 0x7a5c9e, 0x2f3a4a, 0xc9783f];
        for (let k = 0; k < 3; k++) {
          const base = lv[k] + 1.5, room = lv[k + 1] - base - 0.6;
          let px = -W / 2 + 2.2, i = 0;
          while (px < W / 2 - 3 && i < 120) {
            const r1 = rnd(i + k * 31, 1), r2 = rnd(i + k * 31, 2);
            if (storage) {
              const bw = Math.min(W / 2 - 1.6 - px, 8 + r2 * 10);
              if (bw < 4) break;
              if (r1 < 0.15) { px += bw * 0.6; i++; continue; }
              if (r1 < 0.45) { const cr = Math.min(bw, D - 4) * 0.32; lcy(g, px + cr + 0.3, base, 0, cr, cr, room * 0.6, M(cols[(i + k) % cols.length]), 14); px += cr * 2 + 1; }
              else { lb(g, px + bw / 2, base, 0.4, bw - 0.6, room * (0.55 + r2 * 0.35), D - 3.6, M(cols[(i * 3 + k) % cols.length]), 0.8, 0.4); px += bw + 0.4; }
              i++; continue;
            }
            if (r1 < 0.07) { px += 4 + r2 * 4; i++; continue; }                 // gap
            if (r1 > 0.93 && W / 2 - px > 12) {                                // storage box
              const bw = 8 + r2 * 4; lb(g, px + bw / 2, base, 0, bw, room * 0.7, D - 4, M(0xd8c3a0)); px += bw + 0.6; i++; continue;
            }
            const bw = 1.2 + r2 * 1.6, bh = room * (0.62 + r1 * 0.33);
            lb(g, px + bw / 2, base, 0.5, bw, bh, D * 0.62, M(cols[(i * 7 + k * 3) % cols.length]));
            px += bw + 0.15; i++;
          }
        }
        break;
      }
      case "toilet": {
        const tank = f.tank || "N";
        const { g, W, D } = frameAt(OPP[tank], 0);                             // +Z = bowl front, cistern at -Z
        const tD = D * 0.3, bl = D - tD, bw = W - 2, porcelain = M(0xf6f7f9);
        lb(g, 0, 6.5, -D / 2 + tD / 2, W * 0.84, 11, tD - 0.4, porcelain, 2.2, 1.2);       // cistern (top 17.5)
        lb(g, 0, 17.3, -D / 2 + tD / 2, W * 0.88, 0.8, tD + 0.4, porcelain, 1.6, 0.35);    // lid (top 18.1)
        lcy(g, 0, 18.1, -D / 2 + tD / 2, 1.3, 1.3, 0.3, chrome, 14);                       // flush button
        const bz = -D / 2 + tD + bl / 2 - 0.5;
        const ped = new THREE.Mesh(new THREE.CylinderGeometry(1, 0.62, 9.6, 28), porcelain);  // bowl tapering to the foot
        ped.scale.set(bw / 2 - 0.6, 1, bl / 2 - 0.4); ped.position.set(0, 4.8, bz); g.add(ped);
        const ringGeo = new THREE.TorusGeometry(1, 0.11, 8, 32); ringGeo.rotateX(Math.PI / 2);
        const seat = new THREE.Mesh(ringGeo, f.bidet ? M(0xf1efe9) : porcelain);          // seat ring
        seat.scale.set(bw / 2 - 1.4, f.bidet ? 6.5 : 4, bl / 2 - 1.2); seat.position.set(0, 10.1, bz); g.add(seat);
        const water = new THREE.Mesh(new THREE.CircleGeometry(1, 28), M(0x9fc9e6));
        water.rotation.x = -Math.PI / 2; water.scale.set(bw / 2 - 3.5, bl / 2 - 3.5, 1); water.position.set(0, 9.75, bz + 0.6); g.add(water);
        if (f.bidet) {                                                         // washlet body + side control arm (photo)
          lb(g, 0, 9.6, -D / 2 + tD + 1.4, bw * 0.55, 1.9, 3.4, M(0xe8e4dc), 1, 0.5);
          lb(g, W / 2 - 0.6, 9.2, bz - bl * 0.12, 2, 2.8, 7, M(0xe8e4dc), 0.8, 0.6);
          lb(g, W / 2 + 0.45, 10.4, bz - bl * 0.12, 0.2, 0.8, 4, M(0x5a8fd8));
        }
        break;
      }
      case "sink": {
        if (f.style === "round") {                                             // round stainless basin set into the wooden worktop (5F study photo)
          const host = (fl.furniture || []).find((o) => ["counter", "desk", "table"].includes(o.type)
            && x >= o.x - 2 && y >= o.y - 2 && x + w <= o.x + o.w + 2 && y + h <= o.y + o.h + 2);
          const ht = host ? (host.type === "counter" ? (host.height || 18) + 1.5 : 20) : 19.5;
          const cx = x + w / 2, cy = y + h / 2, r = Math.min(w, h) / 2 - 2;
          const st = new THREE.MeshStandardMaterial({ color: 0xc9ced6, roughness: 0.22, metalness: 0.8 });
          const rim = new THREE.Mesh(new THREE.TorusGeometry(r, 0.35, 8, 40), st); rim.rotation.x = Math.PI / 2; rim.position.set(cx, ht + 0.05, cy); inner.add(rim);
          cyl(cx, cy, r - 0.2, r - 0.2, ht - 0.1, 0.2, M(0x7d858f));          // bowl seen from above (darker = deeper)
          cyl(cx, cy, r * 0.6, r * 0.6, ht - 0.05, 0.2, M(0x9aa1ab));
          cyl(cx, cy, 1, 1, ht + 0.1, 0.12, M(0x3a3f47));                      // drain
          cyl(x + 3, cy, 0.8, 0.8, ht, 0.6, st);                               // faucet
          cyl(x + 3, cy, 0.4, 0.4, ht + 0.6, 4.4, st);
          rod(inner, P(x + 3, ht + 4.8, cy), P(x + 7.5, ht + 4.2, cy), 0.35, st);
          break;
        }
        const front = f.face || facing(x, y, w, h);
        const { g, W, D } = frameAt(front, 0);
        lE(lb(g, 0, 1.2, -0.3, W, 13.8, D - 0.6, wood), g);                   // vanity cabinet
        lb(g, 0, 0, -0.9, W - 0.6, 1.2, D - 1.8, M(0x4a3626));                // toe kick
        const fz = D / 2 - 0.6;
        for (const sd of W >= 30 ? [-1, 1] : [0]) {
          lb(g, sd * W / 4, 1.5, fz + 0.25, sd ? W / 2 - 0.8 : W - 0.8, 12.8, 0.5, M(shade(0xa47b52, 1.08)));
          lb(g, sd ? sd * 1.4 : W / 2 - 3, 9, fz + 0.75, 0.5, 3.4, 0.5, chrome);
        }
        lb(g, 0, 15, 0.2, W + 0.6, 1.5, D + 0.6, white, 0.8, 0.5, 1);         // counter top (top 16.5)
        lb(g, 0, 16.3, 1.2, W * 0.6, 0.35, D * 0.55, M(0xdfe7ee), 2.5, 0.12);  // basin rim
        lb(g, 0, 16.4, 1.3, W * 0.48, 0.35, D * 0.42, M(0xb8c6d6), 2, 0.12);   // basin (darker = deeper)
        const fzb = -D / 2 + 3;
        lcy(g, 0, 16.5, fzb, 0.9, 1.1, 0.8, chrome, 12);                      // faucet
        lcy(g, 0, 17.3, fzb, 0.5, 0.5, 3.4, chrome, 10);
        lb(g, 0, 20.2, fzb + 2.1, 0.9, 0.6, 4.6, chrome, 0.3, 0.25);
        lcy(g, 1.7, 16.5, fzb, 0.45, 0.45, 1.6, chrome, 8);
        break;
      }
      case "shower": {
        rbox(x, y, w, h, 0, 1.8, white, 1.5, 0.5);                            // tray
        rbox(x + 3, y + 3, w - 6, h - 6, 1.75, 0.18, M(0xe3e8ec), 1.5, 0.06);
        const gl = new THREE.MeshBasicMaterial({ color: 0xbfe9ff, transparent: true, opacity: 0.28, depthWrite: false, side: THREE.DoubleSide });
        for (const s of [[x, y, w, 0.6], [x, y + h - 0.6, w, 0.6], [x, y, 0.6, h], [x + w - 0.6, y, 0.6, h]]) box(s[0], s[1], s[2], s[3], 1.8, 29.6, gl, inner, true);
        for (const [px, py] of [[x, y], [x + w - 0.8, y], [x, y + h - 0.8], [x + w - 0.8, y + h - 0.8]]) box(px, py, 0.8, 0.8, 1.8, 29.6, chrome, inner, false);   // frame posts
        for (const s of [[x, y, w, 0.8], [x, y + h - 0.8, w, 0.8], [x, y, 0.8, h], [x + w - 0.8, y, 0.8, h]]) box(s[0], s[1], s[2], s[3], 31.4, 0.5, chrome, inner, false);   // top rail
        cyl(x + 4, y + 4, 0.7, 0.7, 0, 30, chrome);                            // riser pipe in the corner
        rod(inner, P(x + 4, 29.6, y + 4), P(x + 8.5, 29.9, y + 8.5), 0.35, chrome);
        cyl(x + 9, y + 9, 4.5, 4.5, 29.2, 0.6, chrome);                        // rain shower head
        cyl(x + 9, y + 9, 4, 4, 29.1, 0.12, M(0x7d858f));
        box(x + 2, y + 7, 1.4, 3.2, 13, 3, chrome, inner, false);              // mixer valve
        cyl(x + w * 0.5, y + h * 0.5, 2, 2, 1.85, 0.15, M(0x6b7380));          // drain
        box(x + w - 10, y + 1, 9, 4, 12, 0.4, chrome, inner, false);           // corner caddy + bottles
        [[0xe46a8a, 2.8], [0x4f8fd0, 3.4], [0xf2f2ee, 2.4]].forEach(([c, hh], i) => cyl(x + w - 8 + i * 2.6, y + 3, 0.9, 0.9, 12.4, hh, M(c)));
        break;
      }
      case "bathtub": {
        rbox(x, y, w, h, 0, 13, white, 4, 1.2);                               // tub
        rbox(x + 3.5, y + 3.5, w - 7, h - 7, 12.95, 0.25, M(0xe6ebf0), 6, 0.1);   // inner rim
        rbox(x + 5.5, y + 5.5, w - 11, h - 11, 13.05, 0.25, M(0x8fc9e8), 7, 0.1); // water
        cyl(x + w / 2, y + 3, 1, 1, 13, 3.4, chrome);                          // spout
        rod(inner, P(x + w / 2, 16.2, y + 3), P(x + w / 2, 16, y + 8), 0.45, chrome);
        for (const sd of [-1, 1]) cyl(x + w / 2 + sd * 4.5, y + 3, 0.8, 0.8, 13, 1.6, chrome);   // taps
        rbox(x + w - 15, y + h - 5.5, 11, 3.4, 13, 1.6, M(0xb9d3c9), 1.5, 0.7);   // rolled towel on the rim
        break;
      }
      case "car": {
        // soft white "Tesla screen" style car: smooth rounded body, grey glasshouse, front towards f.front
        const alongX = (f.axis || "x") === "x";
        const L = (alongX ? w : h) * 0.92, W = (alongX ? h : w) * 0.62;
        const g = new THREE.Group();
        g.position.set(x + w / 2, 0, y + h / 2);
        const yaw = { E: 0, W: Math.PI, S: -Math.PI / 2, N: Math.PI / 2 }[f.front || (alongX ? "E" : "S")];
        g.rotation.y = yaw;
        inner.add(g);
        const paint = new THREE.MeshStandardMaterial({ color: 0xeceef1, roughness: 0.55, metalness: 0.05 });
        const glassM = new THREE.MeshStandardMaterial({ color: 0x9aa1ab, roughness: 0.3, metalness: 0.1 });
        const ext = (draw, depth, mat, bevel) => {
          const sh = new THREE.Shape(); draw(sh);
          const geo = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 5, curveSegments: 10 });
          geo.translate(0, 0, -depth / 2);
          const m = new THREE.Mesh(geo, mat); g.add(m); return m;
        };
        const X = (t) => t * L;
        ext((sh) => {                                           // body: low nose, smooth hood, tall tail
          sh.moveTo(X(-0.48), 4.5); sh.lineTo(X(0.47), 4.5);
          sh.quadraticCurveTo(X(0.52), 8, X(0.46), 10.5);
          sh.quadraticCurveTo(X(0.32), 12.4, X(0.16), 12.8);
          sh.lineTo(X(-0.4), 13.6);
          sh.quadraticCurveTo(X(-0.51), 12.5, X(-0.48), 4.5);
        }, W - 6, paint, 3);
        ext((sh) => {                                           // glasshouse with raked windscreen and fastback
          sh.moveTo(X(0.17), 12.6);
          sh.quadraticCurveTo(X(0.06), 20.5, X(-0.1), 20.6);
          sh.quadraticCurveTo(X(-0.3), 20.2, X(-0.43), 13.3);
          sh.lineTo(X(0.17), 12.6);
        }, W - 14, glassM, 2.2);
        const tyreM = new THREE.MeshStandardMaterial({ color: 0x5d6168, roughness: 0.8 });
        for (const fx of [-0.31, 0.32]) for (const side of [-1, 1]) {
          const t = new THREE.Mesh(new THREE.CylinderGeometry(6, 6, 4, 24), tyreM);
          t.rotation.x = Math.PI / 2;
          t.position.set(X(fx), 6, side * (W / 2 - 0.5));
          g.add(t);
        }
        if (f.entity && cars) {
          // 車位實體（input_select.garage_slot_*）：標籤、空位虛線框，狀態由 update 迴圈依 HA 實體切換
          // UI4.0：車位標籤改大（畫布 1024×256、字加大加粗、實心白底＋細邊框、標籤放大），縮放時文字不再糊
          const cv = document.createElement("canvas"); cv.width = 1024; cv.height = 256;
          const c2 = cv.getContext("2d");
          const tex = new THREE.CanvasTexture(cv);
          tex.minFilter = THREE.LinearFilter; tex.generateMipmaps = false;
          try { tex.anisotropy = 8; } catch (e) { /* ignore */ }
          const spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false }));
          spr.scale.set(156, 39, 1); spr.position.set(x + w / 2, 56, y + h / 2); spr.renderOrder = 10; inner.add(spr);
          let lastKey = "";
          const setLabel = (text, color) => {
            const key = text + color; if (key === lastKey) return; lastKey = key;
            c2.clearRect(0, 0, 1024, 256);
            c2.fillStyle = "#ffffff";
            c2.beginPath(); if (c2.roundRect) c2.roundRect(8, 12, 1008, 232, 40); else c2.rect(8, 12, 1008, 232); c2.fill();
            c2.lineWidth = 4; c2.strokeStyle = "rgba(0,0,0,.28)"; c2.stroke();
            c2.fillStyle = color; c2.textAlign = "center"; c2.textBaseline = "middle";
            const ls = String(text).split("\n");
            c2.font = "800 78px -apple-system, 'PingFang TC', 'Noto Sans TC', sans-serif"; c2.fillText(ls[0] || "", 512, ls[1] ? 82 : 128, 970);
            if (ls[1]) { c2.fillStyle = "#3a3d44"; c2.font = "700 54px -apple-system, 'PingFang TC', 'Noto Sans TC', sans-serif"; c2.fillText(ls[1], 512, 180, 970); }
            tex.needsUpdate = true;
          };
          const gh = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(L, 20, W)), new THREE.LineBasicMaterial({ color: 0x9aa0a8 }));
          gh.position.set(x + w / 2, 10, y + h / 2); gh.rotation.y = yaw; gh.visible = false; inner.add(gh);
          // 車型：Tesla Model 3（原本那台）、Luxgen N7（休旅轎跑、貫穿式燈條）、房車／休旅車／機車（其他車輛）
          const baseG = new THREE.Group(); g.add(baseG);
          [...g.children].forEach((m) => { if (m !== baseG) g.remove(m); });
          const models = { tesla: { gr: baseG, paint } };
          const mkModel = (kind, color) => {
            const gr = new THREE.Group(); gr.visible = false; g.add(gr);
            const pm = new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.05 });
            models[kind] = { gr, paint: pm }; return { gr, pm };
          };
          const extT = (gr, draw, depth, mat, bevel) => {
            const sh = new THREE.Shape(); draw(sh);
            const geo = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 4, curveSegments: 8 });
            geo.translate(0, 0, -depth / 2); const m = new THREE.Mesh(geo, mat); gr.add(m); return m;
          };
          const tyresT = (gr, xs, r, wd) => {
            for (const fx of xs) for (const side of [-1, 1]) {
              const t = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 4, 20), tyreM);
              t.rotation.x = Math.PI / 2; t.position.set(X(fx), r, side * (wd / 2 - 0.5)); gr.add(t);
            }
          };
          // ── 依實車尺寸畫（公尺換算成這個車位的長度）：Tesla Model 3 4720×1850×1441、Luxgen N7 4695×1895×1625；垂直方向壓到 62%，免得比房子的牆還高
          const sx = L / 4.72, sz = W / 1.85, sy = 0.62 * sx;
          const prof = (gr, cmds, mat, width, bevel) => {
            const sh = new THREE.Shape();
            for (const c of cmds) {
              if (c[0] === "M") sh.moveTo(c[1] * sx, c[2] * sy);
              else if (c[0] === "L") sh.lineTo(c[1] * sx, c[2] * sy);
              else sh.quadraticCurveTo(c[1] * sx, c[2] * sy, c[3] * sx, c[4] * sy);
            }
            const geo = new THREE.ExtrudeGeometry(sh, { depth: width, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 4, curveSegments: 10 });
            geo.translate(0, 0, -width / 2);
            // V4.3.6 擬真：把「側面輪廓擠出」的平板車身捏成車的樣子——前後端在平面上收圓、腰線以上往內收（車窗與車頂比車身窄）、底部微收
            const pa = geo.attributes.position;
            for (let i = 0; i < pa.count; i++) {
              const xm = pa.getX(i) / sx, ym = pa.getY(i) / sy;
              const end = Math.max(0, (Math.abs(xm) - 1.85) / 0.55);
              const fx = 1 - 0.20 * end * end;
              const fy = ym > 0.78 ? 1 - 0.30 * Math.min(1, (ym - 0.78) / 0.85) : (ym < 0.45 ? 1 - 0.07 * Math.min(1, (0.45 - ym) / 0.15) : 1);
              pa.setZ(i, pa.getZ(i) * Math.max(0.5, fx * fy));
            }
            geo.computeVertexNormals();
            const m = new THREE.Mesh(geo, mat); gr.add(m); return m;
          };
          const box3 = (gr, xm, ym, zm, wm, hm, dm, mat) => { const m = new THREE.Mesh(new THREE.BoxGeometry(wm * sx, hm * sy, dm * sz), mat); m.position.set(xm * sx, ym * sy, zm * sz); gr.add(m); return m; };
          const wheels = (gr, rm, xs, track, rimHex = 0xc9ced6) => {
            for (const xm of xs) for (const sd of [-1, 1]) {
              const r = rm * sy * 1.35;
              const t1 = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.24 * sz, 24), tyreM); t1.rotation.x = Math.PI / 2; t1.position.set(xm * sx, r, sd * track * sz); gr.add(t1);
              const rim = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.66, r * 0.66, 0.26 * sz, 18), M(rimHex)); rim.rotation.x = Math.PI / 2; rim.position.set(xm * sx, r, sd * track * sz); gr.add(rim);
              const cap = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.16, r * 0.16, 0.27 * sz, 10), M(0x9aa0a8)); cap.rotation.x = Math.PI / 2; cap.position.set(xm * sx, r, sd * track * sz); gr.add(cap);
            }
          };
          // V4.3.6：照實車照片擬真（深色車窗、黑色下護板與輪圈、燈組形狀），並加上可依 HA 狀態點亮的車燈：
          //   tail＝尾燈（車燈亮時變亮紅）、brake＝第三煞車燈、head＝頭燈、turn＝左側方向燈（偵測到左轉燈時一亮一滅）。車頭朝 +x、左側 = -z
          const darkGlass = new THREE.MeshStandardMaterial({ color: 0x23272d, roughness: 0.18, metalness: 0.35 });
          const trimM = M(0x17191c), plateM = M(0xeef0f2);
          const glowTex = window.__fpCarGlow || (window.__fpCarGlow = (() => {
            const cv2 = document.createElement("canvas"); cv2.width = cv2.height = 64; const cx2 = cv2.getContext("2d");
            const rg = cx2.createRadialGradient(32, 32, 0, 32, 32, 32);
            rg.addColorStop(0, "rgba(255,255,255,1)"); rg.addColorStop(0.35, "rgba(255,255,255,0.45)"); rg.addColorStop(1, "rgba(255,255,255,0)");
            cx2.fillStyle = rg; cx2.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(cv2);
          })());
          const mkLamps = () => ({ tail: new THREE.MeshBasicMaterial({ color: 0x6e1a1a }), brake: new THREE.MeshBasicMaterial({ color: 0x4a1414 }),
            head: new THREE.MeshBasicMaterial({ color: 0xcdd4de }), turn: new THREE.MeshBasicMaterial({ color: 0x6b4a14 }), glow: { tail: [], head: [], turn: [] } });
          const glow = (gr, lp, role, xm, ym, zm, size, color) => {
            const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
            s.scale.set(size, size, 1); s.position.set(xm * sx, ym * sy, zm * sz); s.visible = false; gr.add(s); lp.glow[role].push(s);
          };
          const sideZ = (half) => (half + 0.6) / sz;                    // 車身側面（公尺）：寬度一半再往外一點，放側窗黑框、後照鏡
          { // Tesla Model 3（照片：珍珠白、全景黑玻璃車頂連到後窗、短行李廂＋小鴨尾、左右分開的尾燈、細長頭燈、黑色空力輪圈）
            const lp = mkLamps(); models.tesla.lamps = lp;
            prof(baseG, [["M", -2.33, 0.30], ["L", 2.28, 0.30], ["Q", 2.42, 0.34, 2.42, 0.52], ["Q", 2.40, 0.68, 2.22, 0.73], ["Q", 1.75, 0.84, 1.18, 0.88],
              ["L", -1.52, 0.92], ["Q", -2.00, 0.93, -2.24, 0.93], ["L", -2.31, 0.96], ["Q", -2.40, 0.84, -2.38, 0.62], ["Q", -2.38, 0.36, -2.33, 0.30]], paint, W - 4, 2);
            prof(baseG, [["M", 1.18, 0.88], ["Q", 0.62, 1.30, 0.28, 1.40], ["Q", -0.30, 1.47, -0.85, 1.40], ["Q", -1.30, 1.22, -1.56, 0.93], ["L", 1.18, 0.88]], darkGlass, W - 9, 1.6);
            for (const sd of [-1, 1]) {
              box3(baseG, 1.0, 0.98, sd * sideZ((W - 4) / 2) * 0.93, 0.16, 0.10, 0.14, paint);                 // 後照鏡（白色）
              box3(baseG, -2.34, 0.86, sd * 0.52, 0.06, 0.08, 0.36, lp.tail);                                    // 左右分開的尾燈（延伸到行李廂蓋）
              box3(baseG, -2.36, 0.80, sd * 0.66, 0.04, 0.05, 0.10, sd < 0 ? lp.turn : M(0x5a3a10));             // 尾燈外側方向燈段（左側會閃）
              box3(baseG, 2.30, 0.68, sd * 0.54, 0.12, 0.05, 0.34, lp.head);                                    // 細長頭燈
              box3(baseG, 2.33, 0.60, sd * 0.70, 0.05, 0.04, 0.10, sd < 0 ? lp.turn : M(0x5a3a10));             // 前方向燈
              glow(baseG, lp, "tail", -2.44, 0.86, sd * 0.52, 26, 0xff2a2a);
              glow(baseG, lp, "head", 2.46, 0.68, sd * 0.54, 30, 0xf2f6ff);
            }
            box3(baseG, -1.58, 0.97, 0, 0.04, 0.03, 0.30, lp.brake);                                             // 第三煞車燈（後窗上緣）
            glow(baseG, lp, "tail", -1.62, 1.0, 0, 18, 0xff2a2a);
            for (const xm of [-2.42, 2.40]) glow(baseG, lp, "turn", xm, xm < 0 ? 0.80 : 0.60, xm < 0 ? -0.66 : -0.70, 24, 0xffb000);
            box3(baseG, -2.38, 0.60, 0, 0.03, 0.12, 0.34, plateM);                                               // 後車牌
            box3(baseG, -2.28, 0.37, 0, 0.10, 0.10, 1.25, trimM);                                                // 後下擾流
            box3(baseG, 0, 0.33, 0, 3.4, 0.07, 1.84, trimM);                                                     // 側裙
            wheels(baseG, 0.335, [-1.4375, 1.4375], 0.81, 0x1f2226);                                             // 黑色空力輪圈
          }
          { // Luxgen N7（照片：白色跨界休旅、溜背、車頭貫穿式細燈條＋LUXGEN 字樣、黑色下格柵與輪拱飾板、車尾貫穿燈條＋兩側燈組、黑色多幅輪圈）
            const { gr, pm } = mkModel("luxgen", 0xf3f5f7);
            const lp = mkLamps(); models.luxgen.lamps = lp;
            prof(gr, [["M", -2.30, 0.30], ["L", 2.26, 0.30], ["Q", 2.38, 0.34, 2.38, 0.56], ["Q", 2.37, 0.78, 2.16, 0.86], ["Q", 1.62, 0.98, 1.05, 1.03],
              ["L", -1.92, 1.06], ["Q", -2.22, 1.06, -2.30, 1.0], ["Q", -2.38, 0.82, -2.36, 0.56], ["Q", -2.36, 0.34, -2.30, 0.30]], pm, W - 2, 2);
            prof(gr, [["M", 1.05, 1.03], ["Q", 0.52, 1.46, 0.20, 1.56], ["Q", -0.50, 1.63, -1.25, 1.55], ["Q", -1.80, 1.40, -2.10, 1.10], ["L", -1.92, 1.06], ["L", 1.05, 1.03]], darkGlass, W - 8, 1.6);
            prof(gr, [["M", 0.24, 1.55], ["Q", -0.5, 1.66, -1.30, 1.56], ["L", -1.28, 1.52], ["Q", -0.5, 1.61, 0.22, 1.51], ["L", 0.24, 1.55]], pm, W - 6, 1.2);   // 白色車頂
            box3(gr, -2.12, 1.14, 0, 0.18, 0.04, 1.30, pm);                                                     // 尾翼
            box3(gr, 0, 0.40, 0, 3.7, 0.22, 1.92, trimM);                                                        // 黑色下護板（輪拱飾板、側裙）
            box3(gr, 2.33, 0.46, 0, 0.06, 0.18, 1.10, trimM);                                                    // 車頭下方黑色格柵
            box3(gr, 2.39, 0.60, 0, 0.03, 0.10, 0.33, plateM);                                                   // 前車牌（n7）
            box3(gr, 2.34, 0.82, 0, 0.04, 0.02, 1.12, lp.head);                                                  // 車頭貫穿式細燈條
            box3(gr, 2.345, 0.79, 0, 0.045, 0.02, 0.56, trimM);                                                   // LUXGEN 字樣黑帶
            box3(gr, -2.31, 1.00, 0, 0.05, 0.035, 1.12, lp.tail);                                                // 車尾貫穿燈條
            box3(gr, -2.36, 0.62, 0, 0.03, 0.11, 0.34, plateM);                                                  // 後車牌
            box3(gr, -2.30, 0.42, 0, 0.08, 0.16, 1.40, trimM);                                                   // 後下保桿（黑）
            box3(gr, -2.08, 1.52, 0, 0.04, 0.025, 0.40, lp.brake);                                               // 第三煞車燈（尾翼上）
            glow(gr, lp, "tail", -2.12, 1.55, 0, 18, 0xff2a2a);
            for (const sd of [-1, 1]) {
              box3(gr, 0.98, 1.12, sd * sideZ((W - 2) / 2) * 0.93, 0.17, 0.11, 0.15, pm);                       // 後照鏡（白色）
              box3(gr, -2.31, 0.97, sd * 0.56, 0.07, 0.09, 0.32, lp.tail);                                       // 車尾兩側燈組
              box3(gr, -2.33, 0.92, sd * 0.72, 0.04, 0.05, 0.10, sd < 0 ? lp.turn : M(0x5a3a10));                // 尾燈外側方向燈
              box3(gr, 2.29, 0.84, sd * 0.56, 0.14, 0.06, 0.32, lp.head);                                        // 兩側尖型頭燈
              box3(gr, 2.29, 0.80, sd * 0.73, 0.05, 0.04, 0.10, sd < 0 ? lp.turn : M(0x5a3a10));                 // 前方向燈
              glow(gr, lp, "tail", -2.40, 0.97, sd * 0.56, 28, 0xff2a2a);
              glow(gr, lp, "head", 2.44, 0.84, sd * 0.56, 30, 0xf2f6ff);
            }
            for (const xm of [-2.42, 2.38]) glow(gr, lp, "turn", xm, xm < 0 ? 0.92 : 0.80, xm < 0 ? -0.72 : -0.73, 24, 0xffb000);
            wheels(gr, 0.37, [-1.46, 1.46], 0.85, 0x1b1d20);                                                     // 黑色輪圈
          }
          { // 其他：房車（三廂）
            const { gr, pm } = mkModel("sedan", 0xa7b0ba);
            const lp = mkLamps(); models.sedan.lamps = lp;
            extT(gr, (sh) => { sh.moveTo(X(-0.49), 4.5); sh.lineTo(X(0.49), 4.5); sh.quadraticCurveTo(X(0.53), 8, X(0.47), 10.5); sh.lineTo(X(0.2), 12); sh.lineTo(X(-0.3), 12.4); sh.lineTo(X(-0.49), 12); sh.lineTo(X(-0.49), 4.5); }, W - 6, pm, 2.5);
            extT(gr, (sh) => { sh.moveTo(X(0.16), 12); sh.lineTo(X(0.04), 19.5); sh.lineTo(X(-0.2), 19.7); sh.lineTo(X(-0.3), 12.2); sh.lineTo(X(0.16), 12); }, W - 14, glassM, 2);
            for (const sd of [-1, 1]) {
              box3(gr, -2.28, 0.85, sd * 0.52, 0.06, 0.08, 0.34, lp.tail);
              box3(gr, -2.30, 0.79, sd * 0.66, 0.04, 0.05, 0.10, sd < 0 ? lp.turn : M(0x5a3a10));
              box3(gr, 2.26, 0.68, sd * 0.54, 0.10, 0.06, 0.32, lp.head);
              box3(gr, 2.28, 0.60, sd * 0.68, 0.05, 0.04, 0.10, sd < 0 ? lp.turn : M(0x5a3a10));
              glow(gr, lp, "tail", -2.38, 0.85, sd * 0.52, 26, 0xff2a2a);
              glow(gr, lp, "head", 2.40, 0.68, sd * 0.54, 30, 0xf2f6ff);
            }
            box3(gr, -1.52, 1.02, 0, 0.04, 0.03, 0.30, lp.brake);
            glow(gr, lp, "tail", -1.56, 1.05, 0, 18, 0xff2a2a);
            for (const xm of [-2.36, 2.34]) glow(gr, lp, "turn", xm, xm < 0 ? 0.79 : 0.60, xm < 0 ? -0.66 : -0.68, 24, 0xffb000);
            tyresT(gr, [-0.31, 0.32], 6, W);
          }
          { // 其他：休旅車（方正、車頂高）
            const { gr, pm } = mkModel("suv", 0x8b98a6);
            const lp = mkLamps(); models.suv.lamps = lp;
            extT(gr, (sh) => { sh.moveTo(X(-0.49), 5); sh.lineTo(X(0.49), 5); sh.quadraticCurveTo(X(0.52), 9, X(0.47), 13); sh.lineTo(X(0.22), 14.2); sh.lineTo(X(-0.49), 14.6); sh.lineTo(X(-0.49), 5); }, W - 6, pm, 2.5);
            extT(gr, (sh) => { sh.moveTo(X(0.2), 14.2); sh.lineTo(X(0.12), 30); sh.lineTo(X(-0.47), 30); sh.lineTo(X(-0.49), 14.6); sh.lineTo(X(0.2), 14.2); }, W - 12, glassM, 2);
            for (const sd of [-1, 1]) {
              box3(gr, -2.28, 1.00, sd * 0.56, 0.07, 0.09, 0.34, lp.tail);
              box3(gr, -2.30, 0.92, sd * 0.70, 0.04, 0.05, 0.10, sd < 0 ? lp.turn : M(0x5a3a10));
              box3(gr, 2.26, 0.84, sd * 0.56, 0.12, 0.07, 0.32, lp.head);
              box3(gr, 2.28, 0.78, sd * 0.72, 0.05, 0.04, 0.10, sd < 0 ? lp.turn : M(0x5a3a10));
              glow(gr, lp, "tail", -2.38, 1.00, sd * 0.56, 28, 0xff2a2a);
              glow(gr, lp, "head", 2.40, 0.84, sd * 0.56, 30, 0xf2f6ff);
            }
            box3(gr, -2.18, 1.56, 0, 0.04, 0.03, 0.38, lp.brake);
            glow(gr, lp, "tail", -2.22, 1.58, 0, 18, 0xff2a2a);
            for (const xm of [-2.36, 2.34]) glow(gr, lp, "turn", xm, xm < 0 ? 0.92 : 0.78, xm < 0 ? -0.70 : -0.72, 24, 0xffb000);
            tyresT(gr, [-0.31, 0.32], 7, W);
          }
          { // 其他：機車（比汽車短，雙輪＋龍頭）
            const { gr, pm } = mkModel("moto", 0x3d4b5c);
            const lp = mkLamps(); models.moto.lamps = lp;
            const ML = L * 0.45, dark = M(0x23262b);
            for (const fx of [-0.38, 0.38]) { const t = new THREE.Mesh(new THREE.CylinderGeometry(7, 7, 3, 20), tyreM); t.rotation.x = Math.PI / 2; t.position.set(ML * fx, 7, 0); gr.add(t); }
            const frame = new THREE.Mesh(new THREE.BoxGeometry(ML * 0.55, 3, 4), dark); frame.position.set(0, 10, 0); gr.add(frame);
            const tank = new THREE.Mesh(new THREE.BoxGeometry(ML * 0.22, 5, 7), pm); tank.position.set(ML * 0.08, 14, 0); gr.add(tank);
            const seat = new THREE.Mesh(new THREE.BoxGeometry(ML * 0.26, 2.5, 6.5), dark); seat.position.set(-ML * 0.17, 13.5, 0); gr.add(seat);
            const fork = new THREE.Mesh(new THREE.BoxGeometry(1.5, 13, 1.5), dark); fork.position.set(ML * 0.36, 14, 0); fork.rotation.z = -0.25; gr.add(fork);
            const bars = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.5, 22), dark); bars.position.set(ML * 0.33, 21, 0); gr.add(bars);
            const lamp = new THREE.Mesh(new THREE.SphereGeometry(2.2, 10, 8), lp.head); lamp.position.set(ML * 0.4, 17, 0); gr.add(lamp);
            const tailM = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.8, 4.2), lp.tail); tailM.position.set(-ML * 0.34, 14.2, 0); gr.add(tailM);
            for (const sd of [-1, 1]) {
              const tm = sd < 0 ? lp.turn : M(0x5a3a10);
              const ft = new THREE.Mesh(new THREE.SphereGeometry(1.1, 8, 6), tm); ft.position.set(ML * 0.36, 16.5, sd * 6); gr.add(ft);
              const rt = new THREE.Mesh(new THREE.SphereGeometry(1.1, 8, 6), tm); rt.position.set(-ML * 0.34, 13.6, sd * 5.5); gr.add(rt);
            }
            glow(gr, lp, "tail", -0.82, 0.80, 0, 22, 0xff2a2a);
            glow(gr, lp, "head", 0.95, 0.96, 0, 26, 0xf2f6ff);
            glow(gr, lp, "turn", -0.82, 0.77, -0.24, 18, 0xffb000);
            glow(gr, lp, "turn", 0.86, 0.93, -0.26, 18, 0xffb000);
          }
          cars[f.entity] = { g, paint, f, baseYaw: yaw, ghost: gh, setLabel, spr, models, L, W };
          this._queueCarModels(models, L, sx, sy);      // V4.3.7：有真車模（models/*.glb）就換上去，載入失敗沿用上面的程式車模
        }
        break;
      }
      case "washer": {                                                         // top-loading washer (1F laundry corner)
        const front = f.face || facing(x, y, w, h);
        const { g, W, D } = frameAt(front, 0);
        lb(g, 0, 0, 0, W - 3, 1.2, D - 3, steel);                             // feet / base
        lb(g, 0, 1.2, 0, W - 2, 19.8, D - 2, white, 1.8, 0.8);                // cabinet (top 21)
        lb(g, 0, 20.6, -D / 2 + 5, W - 2.6, 1.6, 6.5, M(0xe7eaee), 1.2, 0.6); // control console at the back (top 22.2)
        const disp = new THREE.Mesh(new THREE.PlaneGeometry(W * 0.22, 0.9), new THREE.MeshBasicMaterial({ color: 0x2f9bff }));
        disp.position.set(-W * 0.12, 21.5, -D / 2 + 8.3); disp.rotation.x = -0.6; g.add(disp);
        lcy(g, W * 0.25, 22.1, -D / 2 + 5, 1.6, 1.6, 0.5, chrome, 18);         // program knob
        lb(g, 0, 20.9, 3, W - 6, 0.35, D - 12, M(0xf7f8fa), 2.2, 0.12);        // lid
        const lidM = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 0.3, 28), lam(0x5e7a96, { transparent: true, opacity: 0.85 }));
        lidM.scale.set(Math.min(W, D) * 0.26, 1, Math.min(W, D) * 0.26); lidM.position.set(0, 21.35, 3); g.add(lidM);   // smoked glass window
        lb(g, 0, 20.9, D / 2 - 2.6, W * 0.3, 0.55, 1.2, chrome, 0.4, 0.2);     // lid handle
        lb(g, 0, 3, D / 2 - 0.95, W - 6, 0.15, 0.1, M(0xd5d9de));              // front seam
        break;
      }
      case "appliance": {
        rbox(x, y, w, h, 0, 14, M(0xd8dde4), 1.2, 0.5);
        rbox(x + 2, y + 2, w - 4, h - 4, 14, 0.5, M(0x2b2f36), 1, 0.2);
        box(x + w - 5, y + 2.5, 2, 1, 14.5, 0.12, new THREE.MeshBasicMaterial({ color: 0x3ad17a }), inner, false);
        break;
      }
      case "stove": {
        box(x, y, w, h, 0, 18, wood);
        box(x + 2, y + 2, w - 4, h - 4, 18, 0.8, M(0x1d2026), inner, false);
        for (const [fx, fy] of [[0.3, 0.25], [0.7, 0.25], [0.3, 0.75], [0.7, 0.75]]) {
          cyl(x + w * fx, y + h * fy, 5, 5, 18.8, 0.25, M(0x3a3d42));
          const ring = new THREE.Mesh(new THREE.TorusGeometry(3.4, 0.3, 4, 20), M(0x6b6f76)); ring.rotation.x = Math.PI / 2; ring.position.set(x + w * fx, 19.2, y + h * fy); inner.add(ring);
        }
        break;
      }
      case "computer": {
        const back = f.back || "N";
        const g = new THREE.Group();
        g.position.set(x + w / 2, z, y + h / 2);
        inner.add(g);
        const span = (back === "N" || back === "S" ? w : h) * 0.9, depth = back === "N" || back === "S" ? h : w;
        const n = f.dual ? 2 : 1, mw = f.dual ? span / 2 - 1 : Math.max(w, h) * 0.85;
        const bezel = M(0x16181c), shell = M(0x2a2d33), scrM = new THREE.MeshBasicMaterial({ color: 0x3d8bff });
        for (let i = 0; i < n; i++) {                                          // dual: two widescreens side by side, toed in slightly
          const sx = n === 1 ? 0 : (i ? 1 : -1) * (mw / 2 + 0.6);
          const unit = new THREE.Group();
          unit.position.set(sx, 0, -depth * 0.25);
          if (n === 2) unit.rotation.y = (i ? -1 : 1) * 0.22;
          lb(unit, 0, 0, -0.8, Math.min(mw * 0.32, 9), 0.5, 5, shell, 1.4, 0.2);   // foot
          lb(unit, 0, 0.5, -1.5, 1.8, 6, 0.9, shell);                              // neck
          lb(unit, 0, 6, -1, mw * 0.5, 7.5, 1, shell, 0.4, 0.4, 1);                // rear housing
          lb(unit, 0, 4.3, 0, mw, 12.6, 1.1, bezel, 0.5, 0.5, 1);                  // slim panel
          const screen = new THREE.Mesh(new THREE.PlaneGeometry(mw - 1.2, 11.4), scrM);
          screen.position.set(0, 4.3 + 6.45, 0.57); unit.add(screen);
          g.add(unit);
        }
        const kw = f.dual ? Math.min(mw * 0.9, 34) : mw * 0.8;
        lb(g, 0, 0, depth * 0.18, kw, 0.7, 6, M(0x2f343c), 0.6, 0.25, 1);       // keyboard
        lb(g, -kw * 0.06, 0.7, depth * 0.18 + 0.3, kw * 0.8, 0.1, 4.4, M(0x4a505a));   // key field
        lb(g, kw * 0.5 + 4, 0, depth * 0.18, 7, 0.12, 6, M(0x3a3f47));          // mouse pad
        const mouse = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), M(0x2f343c));
        mouse.scale.set(1.1, 0.5, 1.7); mouse.position.set(kw * 0.5 + 4, 0.6, depth * 0.18); g.add(mouse);
        g.rotation.y = ({ N: 0, S: Math.PI, E: -Math.PI / 2, W: Math.PI / 2 }[back]) - ((f.rot || 0) * Math.PI) / 180;
        if (z > 0) {                                                            // PC tower under the desk
          rbox(x + w + 0.5, y + h / 2 - 7.5, 7, 15, 0, 16, M(0x1f2329), 0.8, 0.5);
          const fr = OPP[back], led = new THREE.MeshBasicMaterial({ color: 0x3d8bff });
          if (fr === "S" || fr === "N") box(x + w + 3.7, fr === "S" ? y + h / 2 + 7.45 : y + h / 2 - 7.65, 0.6, 0.2, 2, 12, led, inner, false);
          else box(fr === "E" ? x + w + 7.45 : x + w + 0.35, y + h / 2 - 0.3, 0.2, 0.6, 2, 12, led, inner, false);
        }
        break;
      }
      case "printer": {
        const front = f.face || facing(x, y, w, h);
        const { g, W, D } = frameAt(front, z);
        lb(g, 0, 0, 0, W - 4, 7.6, D - 4, M(0xe4e7eb), 1.4, 0.6);             // body
        lb(g, 0, 7.6, -0.5, W - 4.4, 1.4, D - 5.4, M(0xd5d9de), 1.2, 0.4);     // scanner lid
        lb(g, 0, 9, -0.5, W - 9, 0.1, D - 10, M(0xc4c9cf));
        lb(g, 0, 3.4, D / 2 - 2.2, W * 0.6, 0.3, 4.4, M(0xfafafa));            // output paper
        lb(g, 0, 4.2, D / 2 - 1.95, W * 0.55, 0.6, 0.3, M(0x2b2f36));           // output slot
        const scr = new THREE.Mesh(new THREE.PlaneGeometry(W * 0.18, 1.3), new THREE.MeshBasicMaterial({ color: 0x2f9bff }));
        scr.position.set(W * 0.25, 6.4, D / 2 - 1.98); g.add(scr);
        lb(g, 0, 7.2, -D / 2 + 2.6, W * 0.5, 3.4, 0.4, M(0xfafafa)).rotation.x = -0.4;   // paper in the rear feeder
        break;
      }
      case "plant": {
        const r = Math.min(Math.min(w, h) / 2, 24), cx = x + w / 2, cy = y + h / 2, small = !!f.small;
        const ph = small ? 3 : 8, pr = r * 0.45, potM = M(small ? 0xe9e4da : 0x8a5a3c);
        const pot = new THREE.Mesh(new THREE.CylinderGeometry(pr, pr * 0.78, ph, 22), potM); pot.position.set(cx, z + ph / 2, cy); inner.add(pot);
        const rim = new THREE.Mesh(new THREE.TorusGeometry(pr, Math.max(0.3, pr * 0.07), 6, 22), potM); rim.rotation.x = Math.PI / 2; rim.position.set(cx, z + ph, cy); inner.add(rim);
        cyl(cx, cy, pr * 0.92, pr * 0.92, z + ph - 0.45, 0.4, M(0x4a3626));   // soil
        const greens = [0x3f9d5c, 0x4fae66, 0x2f8a4c, 0x5db870];
        const R0 = r * (small ? 0.7 : 0.85), cyc = z + ph + R0 * 0.62;
        blob(inner, cx, cyc, cy, R0 * 0.7, M(greens[0]), 0.85, 1);             // crown
        const nb = small ? 4 : 6;
        for (let i = 0; i < nb; i++) {                                         // clumps around it, stems from the soil
          const a = (i / nb) * Math.PI * 2 + rnd(i) * 0.6, d = R0 * (0.45 + rnd(i, 2) * 0.15), hh = cyc + (rnd(i, 3) - 0.45) * R0 * 0.6;
          blob(inner, cx + Math.cos(a) * d, hh, cy + Math.sin(a) * d, R0 * (0.36 + rnd(i, 4) * 0.14), M(greens[(i + 1) % greens.length]), 0.85, 1);
          if (!small && i % 2 === 0) rod(inner, P(cx, z + ph, cy), P(cx + Math.cos(a) * d * 0.7, hh - R0 * 0.2, cy + Math.sin(a) * d * 0.7), 0.25, M(0x5a7a3a));
        }
        break;
      }
      case "tv_unit": {
        box(x, y + h * 0.35, w, h * 0.65, 1.2, 8.8, woodDark);
        for (const fx of [x + 1, x + w - 3]) box(fx, y + h * 0.35 + 1, 2, h * 0.65 - 2, 0, 1.2, M(0x2e2118), inner, false);
        for (const t of [0.25, 0.75]) box(x + w * t - 5, y + h - 0.1, 10, 0.5, 6, 0.5, M(0xd8dde4), inner, false);
        const tvw = w * 0.62;
        box(x + w / 2 - 6, y + h * 0.18 - 1, 12, 6, 10, 0.8, M(0x1d2026), inner, false);   // stand foot
        box(x + w / 2 - 1, y + h * 0.18 - 1, 2, 2, 10.8, 4, M(0x1d2026), inner, false);
        box(x + (w - tvw) / 2, y + h * 0.18, tvw, 1.6, 14, 30, M(0x111317));   // TV stands taller than the cabinets
        const scr = new THREE.Mesh(new THREE.PlaneGeometry(tvw - 1.6, 28.6), new THREE.MeshBasicMaterial({ color: 0x2a3d5c }));
        scr.position.set(x + w / 2, 29, y + h * 0.18 + 1.65);
        inner.add(scr);
        break;
      }
      case "tv_wall": {                       // photo 1: low dark-wood media console, big TV hung on the wall above it, split AC higher up
        const dw = M(0x4a3020), dark = M(0x2a1a10);
        const depth = Math.min(h * 0.28, 20);                                   // shallow console against the wall
        box(x, y, w, depth, 1, 8, dw);                                          // console body
        box(x + 2, y, w - 4, depth - 1, 0, 1, dark, inner, false);              // recessed plinth
        rbox(x - 1, y - 0.5, w + 2, depth + 1, 9, 1.2, M(0x5a3a24), 0.6, 0.4);  // console top
        for (const dx of [0.33, 0.66]) box(x + w * dx, y + depth - 0.6, 0.8, 0.8, 1, 8, dark, inner, false);   // open-shelf dividers
        for (let i = 0; i < 4; i++) {                                           // gear on the shelves: AV boxes
          box(x + w * (0.08 + i * 0.24), y + depth - 3, w * 0.14, 3, 2.5, 3, M(i % 2 ? 0x1c1d21 : 0x6d717a), inner, false);
          box(x + w * (0.08 + i * 0.24) + 1, y + depth - 0.05, 1.2, 0.1, 4.5, 0.3, new THREE.MeshBasicMaterial({ color: i % 2 ? 0x3ad17a : 0x3d8bff }), inner, false);
        }
        const pw = Math.min(w * 0.86, 190);                                     // dark wood frame on the wall (outline only)
        const px = x + (w - pw) / 2;
        for (const fx of [px, px + pw - 2]) box(fx, y - 0.2, 2, 1, 12, 17, dark, inner, false);   // frame sides
        box(px, y - 0.2, pw, 1, 28.5, 1.8, dark, inner, false);                // frame top
        const tvw = pw * 0.34;                                                  // TV well inside the frame (photo)
        rbox(x + (w - tvw) / 2, y + 1.5, tvw, 2.5, 13.5, 13, M(0x232529), 0.5, 0.4);
        const scr = new THREE.Mesh(new THREE.PlaneGeometry(tvw - 1.6, 11.6), new THREE.MeshBasicMaterial({ color: 0x2c4a73 }));
        scr.position.set(x + w / 2, 20, y + 4.05);
        inner.add(scr);
        const glare = new THREE.Mesh(new THREE.PlaneGeometry(tvw * 0.3, 11.6), new THREE.MeshBasicMaterial({ color: 0x4b6c99, transparent: true, opacity: 0.5 }));
        glare.position.set(x + w / 2 - tvw * 0.25, 20, y + 4.1);
        inner.add(glare);
        rbox(x + w / 2 - tvw * 0.36, y + 1.5, tvw * 0.72, 2.6, 10.25, 1.3, M(0x1c1d21), 0.6, 0.5);   // soundbar on the console
        if (f.ac) {                                                             // split AC just above the frame, over the right half of the TV (photo)
          rbox(x + w / 2 - 15, y + 0.6, 50, 6, 30.4, 3.4, M(0xf4f2ee), 1.6, 0.9);
          box(x + w / 2 - 13, y + 6.5, 46, 0.3, 30.7, 0.6, M(0x8f959c), inner, false);   // louver slot
          box(x + w / 2 + 28, y + 6.62, 1.2, 0.1, 32.6, 0.35, new THREE.MeshBasicMaterial({ color: 0x5ad18a }), inner, false);
        }
        break;
      }
      case "floor_patch": {                   // tiled / timber floor area (5F roof terrace photo: beige tiles)
        box(x, y, w, h, 0, 0.5, M(parseInt(String(f.color || "#d8cfb8").replace("#", ""), 16)), inner, false);
        if (f.grid) for (let gx = x + f.grid; gx < x + w; gx += f.grid) box(gx - 0.25, y, 0.5, h, 0.5, 0.15, M(0x8f8676), inner, false);
        if (f.grid) for (let gy = y + f.grid; gy < y + h; gy += f.grid) box(x, gy - 0.25, w, 0.5, 0.5, 0.15, M(0x8f8676), inner, false);
        break;
      }
      case "pots": {                          // row of terracotta planter troughs with shrubs and a few flowers (roof terrace)
        const along = w >= h, n = Math.max(1, Math.round((along ? w : h) / 22));
        const gm = [0x7a6b45, 0x5e6b3a, 0x4f7a3f, 0x6b8a4a], flo = [0xe85d75, 0xf2c94c, 0xf4f1e8];
        for (let i = 0; i < n; i++) {
          const L = (along ? w : h) / n;
          const px = along ? x + i * L + 1 : x, py = along ? y : y + i * L + 1, pw = along ? L - 2 : w, pd = along ? h : L - 2;
          rbox(px, py, pw, pd, 0, 5.4, M(0xb5583c), 1.2, 0.5);                 // trough
          rbox(px - 0.4, py - 0.4, pw + 0.8, pd + 0.8, 5.2, 0.9, M(0xa34d33), 1.2, 0.3);   // rim
          box(px + 1, py + 1, pw - 2, pd - 2, 5.9, 0.3, M(0x4a3626), inner, false);       // soil
          const s = Math.min(pw, pd), cx = px + pw / 2, cy = py + pd / 2;
          for (let k = 0; k < 3; k++) {
            const ox = along ? (k - 1) * pw * 0.28 : 0, oy = along ? 0 : (k - 1) * pd * 0.28;
            blob(inner, cx + ox, 8 + rnd(i * 3 + k, 2) * 2.5, cy + oy, s * (0.32 + rnd(i * 3 + k) * 0.12), M(gm[(i + k) % gm.length]), 0.85, 1);
          }
          if (rnd(i, 9) > 0.5) for (let k = 0; k < 3; k++) {
            blob(inner, cx + (rnd(i * 5 + k, 4) - 0.5) * pw * 0.6, 11 + rnd(i * 5 + k, 5) * 2, cy + (rnd(i * 5 + k, 6) - 0.5) * pd * 0.6, s * 0.08, M(flo[(i + k) % 3]), 1, 0);
          }
        }
        break;
      }
      case "curtain_line": {                  // free-standing curtain on a ceiling track (sheer room divider / partition)
        const along = w >= h, len = along ? w : h, folds = Math.max(4, Math.round(len / 6));
        const mat = new THREE.MeshLambertMaterial({ color: parseInt(String(f.color || "#e9dfcc").replace("#", ""), 16), transparent: true, opacity: f.sheer ? 0.45 : 0.95, side: THREE.DoubleSide, depthWrite: !f.sheer });
        for (let i = 0; i < folds; i++) {
          const t = (i + 0.5) / folds, zz = i % 2 ? 1.2 : -1.2;
          const m = new THREE.Mesh(new THREE.BoxGeometry(along ? len / folds + 0.4 : 0.8, 31, along ? 0.8 : len / folds + 0.4), mat);
          m.position.set(along ? x + w * t : x + w / 2 + zz, 16, along ? y + h / 2 + zz : y + h * t);
          inner.add(m);
        }
        box(x, y, w, h, 33.4, 0.8, M(0xe8e8e8), inner, false);
        break;
      }
      case "wall_shelf": {                    // open cubby shelf hung on the wall, a few things in the cubbies
        const along = w >= h, n = Math.max(2, Math.round((along ? w : h) / 14));
        for (const hz of [20, 26, 32]) box(x, y, w, h, hz, 0.8, wood);
        for (let i = 0; i <= n; i++) {
          const t = i / n;
          box(along ? x + w * t - 0.4 : x, along ? y : y + h * t - 0.4, along ? 0.8 : w, along ? h : 0.8, 20, 12, wood, inner, false);
        }
        const cols = [0xd35f5f, 0x5f8fd3, 0xe0b04a, 0x4f9a6a, 0xf0ece2];
        for (let i = 0; i < n; i++) for (const lvl of [20.8, 26.8]) {
          const q = rnd(i * 2 + (lvl > 21 ? 1 : 0));
          if (q < 0.35) continue;
          const t0 = (i + 0.5) / n, cw = (along ? w : h) / n;
          if (q < 0.7) for (let k = 0; k < 3; k++) {                            // books
            const o = (k - 1) * cw * 0.18;
            box(along ? x + w * t0 + o - 0.7 : x + 1, along ? y + 1 : y + h * t0 + o - 0.7, along ? 1.4 : w - 2, along ? h - 2 : 1.4, lvl, 3.6 + rnd(k, i) * 1.2, M(cols[(i + k) % cols.length]), inner, false);
          }
          else { const cx2 = along ? x + w * t0 : x + w / 2, cy2 = along ? y + h / 2 : y + h * t0; cyl(cx2, cy2, cw * 0.18, Math.min(along ? h : w, cw) * 0.18, lvl, 2, M(0xe9e4da)); blob(inner, cx2, lvl + 3.4, cy2, cw * 0.2, M(0x4fae66), 0.8, 1); }
        }
        break;
      }
      case "metal_cabinet": {                 // green steel drawer cabinet
        const front = f.face || facing(x, y, w, h);
        const { g, W, D } = frameAt(front, 0);
        lE(lb(g, 0, 0, 0, W, 17, D, M(0x2f5a45)), g);
        const cols = Math.max(1, Math.round(W / 45)), cw = W / cols, rows = 4, rh = 16 / rows;
        for (let c = 0; c < cols; c++) for (let r2 = 0; r2 < rows; r2++) {
          const cx = -W / 2 + cw * (c + 0.5), y0 = 0.6 + r2 * rh;
          lb(g, cx, y0, D / 2 + 0.2, cw - 1, rh - 0.5, 0.4, M(0x335f4a));
          lb(g, cx, y0 + rh * 0.55, D / 2 + 0.6, cw * 0.32, 0.5, 0.5, M(0xb0b4b8));   // pull
          lb(g, cx, y0 + rh * 0.18, D / 2 + 0.45, cw * 0.16, 0.7, 0.1, M(0xeae6da));  // label card
        }
        break;
      }
      case "chest": {                         // white drawer chest on wooden legs (5F room photo)
        const front = f.face || facing(x, y, w, h);
        const { g, W, D } = frameAt(front, 0);
        for (const sx of [-1, 1]) for (const sz of [-1, 1]) lcy(g, sx * (W / 2 - 1.5), 0, sz * (D / 2 - 1.5), 0.7, 0.45, 3, wood, 8);
        lE(lb(g, 0, 3, 0, W, 17, D, M(0xf2efe8)), g);
        lb(g, 0, 20, 0, W + 1, 1, D + 1, wood, 0.8, 0.35, 1);                  // wooden top
        const rows = 4, rh = 16 / rows;
        for (let r2 = 0; r2 < rows; r2++) {
          const y0 = 3.5 + r2 * rh;
          lb(g, 0, y0, D / 2 + 0.2, W - 1.2, rh - 0.5, 0.4, M(0xf8f6f1));
          for (const sd of W > 45 ? [-1, 1] : [0]) lcy(g, sd * W * 0.25, y0 + rh / 2 - 0.75, D / 2 + 0.7, 0.55, 0.55, 1, wood, 8).rotation.x = Math.PI / 2;
        }
        break;
      }
      case "cube_shelf": {                    // white cube bookshelf: open cubes with books and fabric bins
        const front = f.face || facing(x, y, w, h);
        const { g, W, D } = frameAt(front, 0);
        const wt = M(0xf4f2ee), H = 22, t = 0.9;
        lb(g, 0, 0, -D / 2 + 0.3, W, H, 0.6, M(0xe4e0d8));                    // back
        for (const sx of [-1, 1]) lE(lb(g, sx * (W / 2 - t / 2), 0, 0, t, H, D, wt), g);
        const cols = Math.max(1, Math.round(W / 16)), rows = 3, cw = (W - t) / cols, rh = (H - t) / rows;
        for (let r2 = 0; r2 <= rows; r2++) lb(g, 0, r2 * rh, 0, W, t, D, wt);
        for (let c = 1; c < cols; c++) lb(g, -W / 2 + t / 2 + c * cw, 0, 0, t, H, D, wt);
        const bc = [0xd35f5f, 0x5f8fd3, 0xe0b04a, 0x4f9a6a, 0x7a5c9e, 0x2f3a4a];
        for (let r2 = 0; r2 < rows; r2++) for (let c = 0; c < cols; c++) {
          const cx = -W / 2 + t / 2 + c * cw + cw / 2, y0 = r2 * rh + t, k = r2 * 7 + c, q = rnd(k);
          if (q < 0.3) lb(g, cx, y0, 0.5, cw - 2.4, rh - t - 1.2, D - 3, M(q < 0.15 ? 0xc8b08a : 0x9aa7b3), 1.2, 0.5);   // fabric bin
          else if (q < 0.85) {
            let px = cx - cw / 2 + 1.4;
            for (let i = 0; px < cx + cw / 2 - 2.4 && i < 12; i++) {
              const bw = 1 + rnd(k * 9 + i, 2) * 1.2;
              lb(g, px + bw / 2, y0, 0.5, bw, (rh - t) * (0.6 + rnd(k * 9 + i, 3) * 0.3), D * 0.6, M(bc[(k + i) % bc.length]));
              px += bw + 0.12;
            }
          }
        }
        break;
      }
      case "ac_unit": {                       // wall split AC: rounded body, louver slot, status LED
        const front = f.face || facing(x, y, w, h);
        const { g, W, D } = frameAt(front, 0);
        lb(g, 0, 28, 0, W, 4, D, M(0xf4f2ee), 1.6, 0.9);
        lb(g, 0, 28.3, D / 2 - 0.1, W - 4, 0.7, 0.3, M(0x8f959c), 0.1, 0.1);
        lb(g, W * 0.32, 30.8, D / 2 + 0.02, 1.2, 0.35, 0.1, new THREE.MeshBasicMaterial({ color: 0x5ad18a }));
        break;
      }
      case "whiteboard": {                    // glass whiteboard with aluminium frame and a marker tray
        const front = f.face || facing(x, y, w, h);
        const { g, W, D } = frameAt(front, 0);
        const al = M(0xb8bdc4);
        lb(g, 0, 14, 0, W, 11, D, new THREE.MeshStandardMaterial({ color: 0xdfe8e4, roughness: 0.1, metalness: 0.2 }));
        for (const hz of [13.7, 25]) lb(g, 0, hz, 0.2, W + 0.4, 0.35, D + 0.4, al);
        for (const sd of [-1, 1]) lb(g, sd * W / 2, 13.7, 0.2, 0.4, 11.6, D + 0.4, al);
        lb(g, 0, 13.3, D / 2 + 1, W * 0.5, 0.4, 2.2, al);
        [0x2f6fd0, 0xd04a3a, 0x222222].forEach((c, i) => lb(g, -4 + i * 2.6, 13.7, D / 2 + 1, 2, 0.35, 0.6, M(c)));
        break;
      }
      case "deck": {                          // timber deck boards (front balcony photo)
        const n = Math.max(4, Math.round(w / 9));
        for (let i = 0; i < n; i++) box(x + (i * w) / n + 0.3, y, w / n - 0.6, h, 0, 1.2, M(i % 2 ? 0x6b4a2e : 0x765233), inner, false);
        break;
      }
      case "garden_table": {                  // white cast-iron bistro table
        const wt = M(0xf4f4f2), cx = x + w / 2, cy = y + h / 2;
        cyl(cx, cy, w / 2, h / 2, 16, 1.1, wt);
        cyl(cx, cy, w / 2 - 2.5, h / 2 - 2.5, 15.4, 0.6, wt);                  // apron
        cyl(cx, cy, 0.9, 0.9, 3, 12.5, wt);
        for (let i = 0; i < 3; i++) {
          const a = (i / 3) * Math.PI * 2, mx = cx + Math.cos(a) * w * 0.18, my = cy + Math.sin(a) * h * 0.18;
          rod(inner, P(cx, 4, cy), P(mx, 1.6, my), 0.45, wt);
          rod(inner, P(mx, 1.6, my), P(cx + Math.cos(a) * w * 0.3, 0.2, cy + Math.sin(a) * h * 0.3), 0.45, wt);
        }
        break;
      }
      case "garden_chair": {                  // white cast-iron chair with round lattice back
        const wt = M(0xf4f4f2), face = f.face || "N";
        const { g, W, D } = frameAt(face, 0);
        const seat = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 24), wt); seat.scale.set(W / 2 - 1, 1, D / 2 - 1); seat.position.set(0, 9.5, 0); g.add(seat);
        for (const sx of [-1, 1]) for (const sz of [-1, 1]) rod(g, P(sx * (W / 2 - 3), 9, sz * (D / 2 - 3)), P(sx * (W / 2 - 1.6), 0, sz * (D / 2 - 1.6)), 0.5, wt);
        const bk = new THREE.Mesh(new THREE.TorusGeometry(1, 0.08, 6, 24), wt); bk.scale.set(W / 2 - 3, 6, 1.5); bk.position.set(0, 16, -D / 2 + 1.5); g.add(bk);
        const lat = new THREE.Mesh(new THREE.CircleGeometry(1, 24), lam(0xf4f4f2, { transparent: true, opacity: 0.55 })); lat.scale.set(W / 2 - 3, 6, 1); lat.position.copy(bk.position); g.add(lat);
        for (const sx of [-1, 1]) rod(g, P(sx * (W / 2 - 4.5), 9.6, -D / 2 + 1.5), P(sx * (W / 2 - 4.5), 12.4, -D / 2 + 1.5), 0.4, wt);
        break;
      }
      case "planter": {                       // raised stone planter (coping, stone courses) with a tree
        box(x, y, w, h, 0, 13, M(0xb9b2a5));
        box(x - 1, y - 1, w + 2, h + 2, 13, 1.2, M(0xa8a194));
        box(x + 2, y + 2, w - 4, h - 4, 14.2, 0.3, M(0x4a3626), inner, false);
        for (const hz of [4.3, 8.6]) box(x - 0.1, y - 0.1, w + 0.2, h + 0.2, hz, 0.25, M(0x9c9588), inner, false);
        const cx = x + w / 2, cy = y + h / 2, s = Math.min(w, h), bark = M(0x6b4f35);
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.8, 16, 10), bark); trunk.position.set(cx, 22, cy); inner.add(trunk);
        for (const [a, l] of [[0.5, 0.25], [2.4, 0.22], [4.2, 0.24]]) rod(inner, P(cx, 26, cy), P(cx + Math.cos(a) * s * l, 30, cy + Math.sin(a) * s * l), 0.5, bark);
        for (const [dx, dz, rr, hh, c] of [[0, 0, 0.42, 34, 0x3f8a4f], [-0.22, 0.1, 0.3, 31, 0x4a9a58], [0.2, -0.12, 0.32, 32, 0x357a44], [0.05, 0.25, 0.28, 30, 0x4f9a5a], [-0.1, -0.24, 0.28, 30.5, 0x3a8048]]) {
          blob(inner, cx + dx * s, hh, cy + dz * s, s * rr, M(c), 0.8, 1);
        }
        break;
      }
      case "purifier": {
        rbox(x + 2, y + 2, w - 4, h - 4, 0, 18, M(0xf5f5f3), 3, 1.2);
        cyl(x + w / 2, y + h / 2, w / 2 - 4, h / 2 - 4, 18, 0.4, M(0x9aa0a8));     // top grille
        cyl(x + w / 2, y + h / 2, w / 2 - 5.5, h / 2 - 5.5, 18.3, 0.2, M(0x6b7178));
        const fr = facing(x, y, w, h), d = { N: [0, -1], S: [0, 1], E: [1, 0], W: [-1, 0] }[fr] || [0, 1];
        const disp = new THREE.Mesh(new THREE.CircleGeometry(1.4, 16), new THREE.MeshBasicMaterial({ color: 0x5ab0ff }));
        disp.position.set(x + w / 2 + d[0] * (w / 2 - 1.95), 14, y + h / 2 + d[1] * (h / 2 - 1.95)); disp.rotation.y = YAW[fr] ?? 0; inner.add(disp);
        break;
      }
      case "kitchen_run": {                   // glossy black base units, white worktop, wine-red uppers on the wall side (photos)
        const along = w >= h;
        const blkK = new THREE.MeshStandardMaterial({ color: 0x1c1416, roughness: 0.25, metalness: 0.1 });
        const red = new THREE.MeshStandardMaterial({ color: 0x7a1f2b, roughness: 0.25, metalness: 0.1 });
        const seam = M(0x0c0a0b), steelH = M(0xc9ced6);
        box(x, y, w, h, 1.4, 15.6, blkK);
        box(x + (along ? 0 : 1.2), y, w - (along ? 0 : 1.2), h - (along ? 1.2 : 0), 0, 1.4, M(0x0e0b0c), inner, false);   // toe kick recessed on the room side
        box(x - (along ? 0 : 0.6), y, w + (along ? 0 : 0.6), h + (along ? 0.6 : 0), 17, 1.5, M(0xf3f3f1));                 // worktop, small overhang
        const L = along ? w : h, n = Math.max(2, Math.round(L / 30));
        for (let i = 0; i < n; i++) {                                         // doors: drawer line, split, handles on the room side
          const c = (i + 0.5) / n;
          if (along) box(x + w * c - 6, y + h, 12, 0.8, 13, 0.8, steelH, inner, false);
          else box(x - 0.8, y + h * c - 6, 0.8, 12, 13, 0.8, steelH, inner, false);
          if (along) box(x + w * c - w / n / 2 + 0.6, y + h - 0.05, w / n - 1.2, 0.2, 11.6, 0.2, seam, inner, false);
          else box(x - 0.15, y + h * c - h / n / 2 + 0.6, 0.2, h / n - 1.2, 11.6, 0.2, seam, inner, false);
          if (i) { if (along) box(x + (w * i) / n - 0.15, y + h - 0.05, 0.3, 0.2, 1.6, 15.2, seam, inner, false); else box(x - 0.15, y + (h * i) / n - 0.15, 0.2, 0.3, 1.6, 15.2, seam, inner, false); }
        }
        const ud = Math.min(along ? h : w, 14);                               // upper cabinets against the wall, left open where a window is
        const wallAt = along ? y : x + w;
        let segs = [[along ? x : y, along ? x + w : y + h]];
        for (const s of this._winSpans || []) {
          if (s.hz !== along || Math.abs(s.line - wallAt) > 20) continue;
          segs = segs.flatMap(([a, b]) => (s.b + 2 <= a || s.a - 2 >= b ? [[a, b]] : [[a, s.a - 2], [s.b + 2, b]]).filter(([p, q]) => q - p > 4));
        }
        for (const [a, b] of segs) {
          if (along) box(a, y, b - a, ud, 25, 9, red); else box(x + w - ud, a, ud, b - a, 25, 9, red);
          const m2 = Math.max(1, Math.round((b - a) / 22));
          for (let i = 0; i < m2; i++) {
            const mid = a + ((b - a) * (i + 0.5)) / m2, t = a + ((b - a) * i) / m2;
            if (i) { if (along) box(t - 0.15, y + ud - 0.05, 0.3, 0.2, 25.2, 8.6, seam, inner, false); else box(x + w - ud - 0.15, t - 0.15, 0.2, 0.3, 25.2, 8.6, seam, inner, false); }
            if (along) box(mid - 3, y + ud, 6, 0.6, 25.6, 0.6, steelH, inner, false); else box(x + w - ud - 0.6, mid - 3, 0.6, 6, 25.6, 0.6, steelH, inner, false);
          }
        }
        if (f.sink_at != null) {
          const c = f.sink_at, sw = 22;
          const sx = along ? x + w * c - sw / 2 : x + 4, sy = along ? y + 4 : y + h * c - sw / 2;
          const bw = along ? sw : w - 8, bd = along ? h - 8 : sw;
          box(sx - 0.6, sy - 0.6, bw + 1.2, bd + 1.2, 18.5, 0.15, M(0xb8bfc8), inner, false);   // steel rim
          box(sx, sy, bw, bd, 18.55, 0.15, M(0x7d858f), inner, false);                         // basin
          const fx = along ? x + w * c : x + w - 5, fy = along ? y + 3 : y + h * c;
          cyl(fx, fy, 0.9, 0.9, 18.5, 0.6, steelH);                                            // gooseneck faucet
          cyl(fx, fy, 0.45, 0.45, 19, 5.5, steelH);
          rod(inner, P(fx, 24.4, fy), P(along ? fx : fx - 6, 23.2, along ? fy + 6 : fy), 0.4, steelH);
        }
        if (f.cooktop_at != null) {
          const c = f.cooktop_at, cw = 30;
          const cx0 = along ? x + w * c - cw / 2 : x + 3, cy0 = along ? y + 3 : y + h * c - cw / 2;
          box(cx0, cy0, along ? cw : w - 6, along ? h - 6 : cw, 18.6, 0.5, M(0x111214), inner, false);
          for (const [u, v, rr] of [[0.28, 0.3, 4], [0.72, 0.3, 3.2], [0.28, 0.72, 3.2], [0.72, 0.72, 4]]) {
            const bx = along ? cx0 + cw * u : cx0 + (w - 6) * v, by = along ? cy0 + (h - 6) * v : cy0 + cw * u;
            const ring = new THREE.Mesh(new THREE.TorusGeometry(rr, 0.22, 4, 20), M(0x55595f)); ring.rotation.x = Math.PI / 2; ring.position.set(bx, 19.15, by); inner.add(ring);
          }
          if (f.hood) {
            const hm = new THREE.MeshStandardMaterial({ color: 0xc4c9cf, roughness: 0.3, metalness: 0.7 });
            box(along ? cx0 : x + w - 18, along ? y : cy0, along ? cw : 18, along ? 18 : cw, 26, 2, hm);
            box(along ? cx0 + cw / 2 - 4 : x + w - 10, along ? y + 2 : cy0 + cw / 2 - 4, 8, 8, 28, 6, hm);
          }
        }
        break;
      }
      case "hutch": {                         // dark wood hutch: base + worktop + frosted sliding glass upper (photo 3)
        const dk = M(0x3b2618), seam = M(0x1e130b);
        box(x, y, w, h, 1.2, 15.8, dk);
        box(x + 0.5, y, w - 1, h - 1, 0, 1.2, seam, inner, false);
        box(x - 0.3, y, w + 0.6, h + 0.6, 17, 1.2, M(0xf3f3f1));
        box(x, y, w, h * 0.6, 24, 10, dk);
        box(x + 2, y + h * 0.6, w - 4, 0.6, 25, 8, lam(0xdfe6ea, { transparent: true, opacity: 0.8 }), inner, false);
        box(x + w / 2 - 0.3, y + h * 0.6, 0.6, 0.9, 25, 8, dk, inner, false);                // glass meeting rail
        box(x + w / 2 - 0.15, y + h - 0.05, 0.3, 0.2, 1.6, 15, seam, inner, false);           // base door split
        for (const sd of [-1, 1]) box(x + w / 2 + sd * 2 - 0.3, y + h + 0.05, 0.6, 0.6, 9, 4, M(0xc9ced6), inner, false);   // handles
        break;
      }
      case "fridge": {                        // photo 4: big black French-door fridge, a little lower than the tall pantry behind it
        const m = new THREE.MeshStandardMaterial({ color: 0x1a1214, roughness: 0.2, metalness: 0.2 });
        const H = 30;
        rbox(x, y, w, h, 0, H, m, 1.2, 0.6);
        const line = M(0x55595f), front = f.front || "N", ns = front === "N" || front === "S";
        const L = ns ? w : h;                                                        // door width
        const fx = front === "E" ? x + w - 0.2 : x - 0.4, fy = front === "S" ? y + h - 0.2 : y - 0.4;
        const slab = (off, len, z0, hz, th = 0.6, mat = line) => ns
          ? box(x + off, fy, len, th, z0, hz, mat, inner, false)
          : box(fx, y + off, th, len, z0, hz, mat, inner, false);
        slab(L / 2 - 0.2, 0.4, 14, 15);                                              // French-door split
        slab(1, L - 2, 13.5, 0.4);                                                   // freezer / fridge split
        for (const hz of [6, 10]) slab(1, L - 2, hz, 0.4);                           // drawer lines
        for (const ho of [L / 2 - 3, L / 2 + 2]) slab(ho, 1, 15, 10, 0.9);           // handles
        slab(4, L * 0.35, 22, 5, 0.5);                                               // calendar magnets on the door
        slab(L * 0.62, L * 0.2, 19, 5, 0.5, M(0x0b0b0c));                            // water / ice dispenser
        break;
      }
      case "pantry": {                        // tall black cabinet reaching the ceiling, behind the fridge
        const m = new THREE.MeshStandardMaterial({ color: 0x1c1416, roughness: 0.25 });
        box(x, y, w, h, 0, 34, m);
        for (const hz of [11, 22]) box(x + 1, y + h - 0.3, w - 2, 0.6, hz, 0.4, M(0x55595f), inner, false);
        box(x + w / 2 - 0.15, y + h - 0.25, 0.3, 0.5, 1, 32.5, M(0x0c0a0b), inner, false);  // door split
        for (const sd of [-1, 1]) box(x + w / 2 + sd * 1.8 - 0.25, y + h, 0.5, 0.6, 14, 6, M(0x55595f), inner, false);
        break;
      }
      case "pedestal_sink": {                 // white pedestal basin + faucet (photo 5)
        const cx = x + w / 2, cy = y + h / 2;
        const ped = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 3.2, 13, 18), white); ped.position.set(cx, 6.5, cy); inner.add(ped);
        const bowl = new THREE.Mesh(new THREE.CylinderGeometry(1, 0.78, 3, 28), white); bowl.scale.set(w / 2 - 2, 1, h / 2 - 3); bowl.position.set(cx, 14.5, cy); inner.add(bowl);
        cyl(cx, cy, w / 2 - 5, h / 2 - 6, 15.6, 0.5, M(0xb8c6d6));
        const d = { N: [0, -1], S: [0, 1], E: [1, 0], W: [-1, 0] }[f.back || "E"] || [1, 0];
        const fx = cx + d[0] * (w / 2 - 4), fy = cy + d[1] * (h / 2 - 4);
        cyl(fx, fy, 0.5, 0.5, 16, 3.5, chrome);
        rod(inner, P(fx, 19.3, fy), P(fx - d[0] * 4, 19, fy - d[1] * 4), 0.35, chrome);
        break;
      }
      case "mirror": {
        const vert = h > w;                                                    // thin along x → mirror faces E / W
        box(x, y, w, h, 17.6, 12.8, M(0xb8bdc4), inner, false);               // frame
        box(vert ? x - 0.1 : x + 0.6, vert ? y + 0.6 : y - 0.1, vert ? w + 0.2 : w - 1.2, vert ? h - 1.2 : h + 0.2, 18.2, 11.6,
          new THREE.MeshStandardMaterial({ color: 0xcfe3ec, roughness: 0.05, metalness: 0.9 }), inner, false);
        break;
      }
      // V4.2.3 photo details: plan units are ~49/m across but ~13/m in height, so round parts are squashed vertically
      case "bike": {                          // 1F garage photo: bicycles parked along the wall
        const alongX = w >= h, L = alongX ? w : h;
        const g = new THREE.Group();
        g.position.set(x + w / 2, 0, y + h / 2);
        g.rotation.y = alongX ? 0 : -Math.PI / 2;
        inner.add(g);
        const frame = M(hex(f.color, "#2f6fb0")), dark = M(0x1b1d22), alu = M(0xb8bec6);
        const R = L * 0.19, V = 5.2;
        for (const s of [-1, 1]) {
          const t = new THREE.Mesh(new THREE.TorusGeometry(1, 0.11, 6, 28), dark);
          t.scale.set(R, V, 1); t.position.set(s * L * 0.31, V + 0.4, 0); g.add(t);
          const rimR = new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.03, 4, 28), alu);
          rimR.scale.set(R, V, 1); rimR.position.set(s * L * 0.31, V + 0.4, 0); g.add(rimR);
          rod(g, P(s * L * 0.31, 0.4, -0.8), P(s * L * 0.31, 0.4 + 2 * V, -0.8), 0.15, alu);
          const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 2, 8), alu); hub.rotation.x = Math.PI / 2; hub.position.set(s * L * 0.31, V + 0.4, 0); g.add(hub);
        }
        const rear = P(-L * 0.31, V + 0.4, 0), front = P(L * 0.31, V + 0.4, 0), bb = P(-L * 0.04, 4, 0);
        const seat = P(-L * 0.13, 10.5, 0), head = P(L * 0.2, 11.5, 0);
        for (const [a, b] of [[rear, bb], [rear, seat], [seat, bb], [bb, head], [seat, head], [head, front]]) rod(g, a, b, 0.55, frame);
        rod(g, seat, P(-L * 0.15, 12.8, 0), 0.4, alu);
        const saddle = new THREE.Mesh(new THREE.BoxGeometry(L * 0.1, 1, 3), dark); saddle.position.set(-L * 0.16, 13.2, 0); g.add(saddle);
        rod(g, head, P(L * 0.18, 13.6, 0), 0.4, alu);
        rod(g, P(L * 0.18, 13.6, -6), P(L * 0.18, 13.6, 6), 0.45, dark);              // handlebar across
        for (const s of [-1, 1]) { const gr = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 2.4, 8), M(0x2b2b2e)); gr.rotation.x = Math.PI / 2; gr.position.set(L * 0.18, 13.6, s * 5.2); g.add(gr); }
        const ring = new THREE.Mesh(new THREE.TorusGeometry(1.4, 0.22, 5, 18), alu); ring.scale.y = 1.2; ring.position.set(bb.x, bb.y, 1); g.add(ring);   // chainring
        rod(g, P(bb.x, bb.y + 1.2, 1), P(rear.x, rear.y + 0.6, 1), 0.12, dark);        // chain
        rod(g, P(bb.x, bb.y - 1.2, 1), P(rear.x, rear.y - 0.6, 1), 0.12, dark);
        for (const s of [-1, 1]) {                                                    // cranks + pedals
          const pe = P(bb.x + s * 2.4, bb.y - s * 1.6, s * 2.2);
          rod(g, P(bb.x, bb.y, s * 1.1), pe, 0.3, dark);
          const pd = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.5, 1.6), dark); pd.position.copy(pe).add(P(0, 0, s * 0.9)); g.add(pd);
        }
        break;
      }
      case "shoe_rack": {                     // 1F photo: chrome wire shoe rack with shoes on every level
        const chromeS = new THREE.MeshStandardMaterial({ color: 0xc9ced6, roughness: 0.3, metalness: 0.8 });
        const H = f.height || 16, lv = 4;
        for (const [px, py] of [[x, y], [x + w - 0.8, y], [x, y + h - 0.8], [x + w - 0.8, y + h - 0.8]]) box(px, py, 0.8, 0.8, 0, H, chromeS, inner, false);
        const along = w >= h, n = Math.max(2, Math.round((along ? w : h) / 9));
        const shoe = [0x2b2f36, 0xd9d4ca, 0x8a5530, 0x3d5a80, 0xb33a3a, 0x6b6f76];
        for (let k = 0; k < lv; k++) {
          const z0 = 1 + k * (H / lv);
          for (const t of [0.15, 0.5, 0.85]) box(along ? x : x + w * t - 0.25, along ? y + h * t - 0.25 : y, along ? w : 0.5, along ? 0.5 : h, z0, 0.3, chromeS, inner, false);
          for (let i = 0; i < n; i++) {
            if ((i * 7 + k * 3) % 5 === 4) continue;                            // a few gaps, like the photo
            const s = (along ? w : h) / n, sm = M(shoe[(i + k * 2) % shoe.length]);
            for (const half of [0, 1]) {                                        // a pair: two rounded shoes
              const o = half * (s - 1.6) / 2;
              rbox(along ? x + i * s + 0.8 + o : x + 1, along ? y + 1 : y + i * s + 0.8 + o, along ? (s - 1.6) / 2 - 0.2 : w - 2, along ? h - 2 : (s - 1.6) / 2 - 0.2, z0 + 0.3, 2.2, sm, 0.9, 0.7);
            }
          }
        }
        break;
      }
      case "boxes": {                         // stacked cartons (on top of the 1F wardrobe, on a stool, ...)
        const z0 = f.z ?? z, cols = [0xb08a5a, 0xc49a66, 0x9c7748, 0xd8c3a0];
        const along = w >= h, n = Math.max(1, Math.round((along ? w : h) / 22)), s = (along ? w : h) / n;
        for (let i = 0; i < n; i++) {
          const bh = 5 + ((i * 5) % 3) * 1.6, bx = along ? x + i * s + 0.4 : x + 0.6, by = along ? y + 0.6 : y + i * s + 0.4;
          const bw = along ? s - 0.8 : w - 1.2, bd = along ? h - 1.2 : s - 0.8;
          box(bx, by, bw, bd, z0, bh, M(cols[i % cols.length]));
          box(along ? bx + bw / 2 - 0.6 : bx, along ? by : by + bd / 2 - 0.6, along ? 1.2 : bw, along ? bd : 1.2, z0 + bh, 0.1, M(0x8f7a55), inner, false);   // tape over the flaps
          box(along ? bx + bw / 2 - 0.05 : bx + 0.5, along ? by + 0.5 : by + bd / 2 - 0.05, along ? 0.1 : bw - 1, along ? bd - 1 : 0.1, z0 + bh + 0.1, 0.05, M(0x6b5a3e), inner, false);   // flap seam
          if (i % 2 === 0) {
            const tw = along ? s * 0.6 : w * 0.6, td = along ? h * 0.6 : s * 0.6, th2 = 3.5;
            box(bx + 1, by + 1, tw, td, z0 + bh, th2, M(cols[(i + 2) % cols.length]));
            box(along ? bx + 1 + tw / 2 - 0.5 : bx + 1, along ? by + 1 : by + 1 + td / 2 - 0.5, along ? 1 : tw, along ? td : 1, z0 + bh + th2, 0.1, M(0x8f7a55), inner, false);
          }
        }
        break;
      }
      case "bucket": {                        // plastic bucket / bin (1F: blue + green buckets, orange tap bucket, red bin)
        const r = Math.min(w, h) / 2, H = f.height || 7, cm = M(hex(f.color, "#2f7fd0"));
        const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.8, H, 20, 1, true), cm);
        m.position.set(x + w / 2, z + H / 2, y + h / 2); inner.add(m);
        cyl(x + w / 2, y + h / 2, r * 0.8, r * 0.8, z, 0.4, cm);
        const rim = new THREE.Mesh(new THREE.TorusGeometry(r, 0.35, 5, 20), cm);
        rim.rotation.x = Math.PI / 2; rim.position.set(x + w / 2, z + H, y + h / 2); inner.add(rim);
        for (const hz of [H * 0.35, H * 0.7]) { const rb = new THREE.Mesh(new THREE.TorusGeometry(r * (0.8 + 0.2 * hz / H), 0.18, 4, 20), cm); rb.rotation.x = Math.PI / 2; rb.position.set(x + w / 2, z + hz, y + h / 2); inner.add(rb); }   // ribs
        if (f.lid) cyl(x + w / 2, y + h / 2, r + 0.4, r + 0.4, z + H, 1, M(hex(f.lid, "#333")));
        else {                                                                  // wire handle
          const hd = new THREE.Mesh(new THREE.TorusGeometry(r * 0.95, 0.16, 4, 16, Math.PI), M(0x8a9098));
          hd.scale.y = 0.45; hd.rotation.y = 0.5; hd.position.set(x + w / 2, z + H, y + h / 2); inner.add(hd);
        }
        break;
      }
      case "drying_rack": {                   // back patio photo: steel clothes-drying rack with laundry hanging
        const chromeD = M(0xc4c9cf), along = w >= h, L = along ? w : h;
        for (const e of [0, 1]) {
          const ex = along ? x + e * (w - 1) : x, ey = along ? y : y + e * (h - 1);
          box(ex, ey, along ? 1 : w, along ? h : 1, 0, 0.8, chromeD, inner, false);
          box(along ? ex : x + w / 2 - 0.5, along ? y + h / 2 - 0.5 : ey, 1, 1, 0, 22, chromeD, inner, false);
        }
        for (const t of [0.2, 0.5, 0.8]) box(along ? x : x + w * t - 0.3, along ? y + h * t - 0.3 : y, along ? w : 0.6, along ? 0.6 : h, 21, 0.6, chromeD, inner, false);
        const cloth = [0xf2f2ef, 0x6f8fc4, 0xd88b8b, 0x9bbf8a, 0xe8d38a, 0x3a3f4a];
        const n = Math.max(3, Math.round(L / 9));
        for (let i = 0; i < n; i++) {
          const t = (i + 0.5) / n, len = 7 + (i % 3) * 2.5, bar = [0.2, 0.5, 0.8][i % 3];
          box(along ? x + w * t - 2.5 : x + w * bar - 0.3, along ? y + h * bar - 0.3 : y + h * t - 2.5, along ? 5 : 0.6, along ? 0.6 : 5, 21 - len, len, M(cloth[i % cloth.length]), inner, false);
          box(along ? x + w * t - 0.2 : x + w * bar - 0.15, along ? y + h * bar - 0.15 : y + h * t - 0.2, along ? 0.4 : 0.3, along ? 0.3 : 0.4, 21, 0.9, M(0xe0b04a), inner, false);   // peg
        }
        break;
      }
      case "ladder": {                        // aluminium A-frame step ladder
        const alu = new THREE.MeshStandardMaterial({ color: 0xc9ced6, roughness: 0.35, metalness: 0.7 });
        const alongX = w >= h, L = alongX ? w : h, W = alongX ? h : w;
        const g = new THREE.Group(); g.position.set(x + w / 2, 0, y + h / 2); g.rotation.y = alongX ? 0 : -Math.PI / 2; inner.add(g);
        const top = 24;
        for (const s of [-1, 1]) for (const k of [-1, 1]) {
          rod(g, P(s * L / 2, 0, k * W / 2 * 0.8), P(0, top, k * W / 2 * 0.6), 0.5, alu);
          const foot = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.6, 1.4), M(0x2b2b2e)); foot.position.set(s * L / 2, 0.3, k * W / 2 * 0.8); g.add(foot);
        }
        for (let i = 1; i < 5; i++) { const hz = (top * i) / 5, dx = (L / 2) * (1 - i / 5); const st = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.5, W * 0.76), alu); st.position.set(dx, hz, 0); g.add(st); }
        const cap = new THREE.Mesh(new THREE.BoxGeometry(4, 1, W * 0.7), M(0x3a3f47)); cap.position.set(0, top + 0.5, 0); g.add(cap);
        break;
      }
      case "stool": {                         // plastic stool (1F back door: stacked with boxes)
        const col = hex(f.color, "#d64541"), c = M(col), r = Math.min(w, h) / 2, cx = x + w / 2, cy = y + h / 2;
        const top = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.96, 1.2, 24), c); top.position.set(cx, 10.6, cy); inner.add(top);
        cyl(cx, cy, r * 0.22, r * 0.22, 11.15, 0.1, M(shade(col, 0.6)));       // handle hole
        for (let i = 0; i < 4; i++) {
          const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
          rod(inner, P(cx + Math.cos(a) * r * 0.55, 10, cy + Math.sin(a) * r * 0.55), P(cx + Math.cos(a) * r * 0.85, 0, cy + Math.sin(a) * r * 0.85), 0.75, c);
        }
        const band = new THREE.Mesh(new THREE.TorusGeometry(r * 0.74, 0.3, 4, 24), c); band.rotation.x = Math.PI / 2; band.position.set(cx, 3.5, cy); inner.add(band);
        break;
      }
      case "noren": {                         // 1F photo: split Japanese door curtain (blue, lucky-cat print) over the bathroom doorway
        const along = w >= h, L = along ? w : h;
        const cloth = new THREE.MeshLambertMaterial({ color: hex(f.color, "#2f5f9e"), side: THREE.DoubleSide });
        for (const k of [0, 1]) {
          const a = k * (L / 2 + 0.4);
          box(along ? x + a : x, along ? y : y + a, along ? L / 2 - 0.4 : w, along ? h : L / 2 - 0.4, 17, 15, cloth, inner, false);
          const dot = new THREE.Mesh(new THREE.CircleGeometry(2.6, 18), M(0xf4f1e8));      // white motif on both faces
          for (const sd of [-1, 1]) {
            const d2 = dot.clone();
            d2.position.set(along ? x + a + L / 4 : x + w / 2 + sd * (w / 2 + 0.05), 25, along ? y + h / 2 + sd * (h / 2 + 0.05) : y + a + L / 4);
            d2.rotation.y = along ? (sd > 0 ? 0 : Math.PI) : (sd > 0 ? Math.PI / 2 : -Math.PI / 2);
            inner.add(d2);
          }
        }
        box(along ? x - 1 : x + w / 2 - 0.4, along ? y + h / 2 - 0.4 : y - 1, along ? L + 2 : 0.8, along ? 0.8 : L + 2, 32, 0.8, M(0x6b4f35), inner, false);   // rod
        break;
      }
      case "fan": {                           // white standing fan (2F / 5F photos): base with buttons, pole, motor, blades behind the grille
        const wt = M(0xf4f4f2), cx = x + w / 2, cy = y + h / 2;
        cyl(cx, cy, w / 2, h / 2, 0, 1.2, wt);
        cyl(cx, cy, w / 2 - 2, h / 2 - 2, 1.2, 0.4, M(0xe6e8ea));
        cyl(cx, cy, 0.8, 0.8, 1, 15, wt);
        const face = f.face || "S", yaw = YAW[face] ?? 0;
        const g = new THREE.Group(); g.position.set(cx, 19, cy); g.rotation.y = yaw; inner.add(g);
        const R = Math.max(w, h) * 0.55;
        const cage = new THREE.Mesh(new THREE.TorusGeometry(1, 0.06, 6, 28), wt); cage.scale.set(R, 4.5, 1); g.add(cage);
        const grill = new THREE.Mesh(new THREE.CircleGeometry(1, 28), new THREE.MeshLambertMaterial({ color: 0xdfe3e8, transparent: true, opacity: 0.5, side: THREE.DoubleSide }));
        grill.scale.set(R, 4.5, 1); g.add(grill);
        const hub = new THREE.Group(); hub.scale.set(R, 4.5, 1); hub.position.z = -0.5; g.add(hub);
        for (let i = 0; i < 3; i++) {
          const bl = new THREE.Mesh(new THREE.CircleGeometry(1, 14), M(0xdfe6ee));
          bl.scale.set(0.42, 0.2, 1); bl.rotation.z = i * 2.094; bl.position.set(Math.cos(i * 2.094) * 0.45, Math.sin(i * 2.094) * 0.45, 0); hub.add(bl);
        }
        const cap = new THREE.Mesh(new THREE.CircleGeometry(1.4, 16), M(0xd8dde4)); cap.scale.y = 0.6; cap.position.z = 0.1; g.add(cap);
        const motor = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 4, 12), wt); motor.rotation.x = Math.PI / 2; motor.position.z = -2.4; g.add(motor);
        const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 1.2, 8), wt); knob.position.set(0, 1.6, -3.2); g.add(knob);
        break;
      }
      case "heater": {                        // 2F photo: round kerosene heater, dark body with a glowing grille
        const cx = x + w / 2, cy = y + h / 2, r = Math.min(w, h) / 2;
        cyl(cx, cy, r, r, 0, 2, M(0x2b2f36));
        cyl(cx, cy, r * 0.85, r * 0.85, 2, 8, new THREE.MeshBasicMaterial({ color: 0xff8a3d, transparent: true, opacity: 0.75 }));
        for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; rod(inner, P(cx + Math.cos(a) * r * 0.88, 2, cy + Math.sin(a) * r * 0.88), P(cx + Math.cos(a) * r * 0.88, 10, cy + Math.sin(a) * r * 0.88), 0.25, M(0x3a3f47)); }   // guard bars
        cyl(cx, cy, r * 0.9, r * 0.9, 10, 1.5, M(0x3a3f47));
        cyl(cx, cy, r * 0.5, r * 0.5, 11.5, 0.3, M(0x6b7178));
        const handle = new THREE.Mesh(new THREE.TorusGeometry(r * 0.6, 0.25, 5, 16, Math.PI), M(0x9aa0a8)); handle.position.set(cx, 11.5, cy); inner.add(handle);
        break;
      }
      case "spin_bike": {                     // 2F photo: black exercise spin bike with a red flywheel
        const alongX = w >= h, L = alongX ? w : h;
        const g = new THREE.Group(); g.position.set(x + w / 2, 0, y + h / 2); g.rotation.y = alongX ? 0 : -Math.PI / 2; inner.add(g);
        const bk = M(0x1e1f22), red = M(0xb3262e);
        for (const s of [-1, 1]) { const ft = new THREE.Mesh(new THREE.BoxGeometry(2, 1, Math.max(w, h) * 0.35), bk); ft.position.set(s * L * 0.38, 0.5, 0); g.add(ft); }
        rod(g, P(-L * 0.38, 1, 0), P(L * 0.38, 1, 0), 0.7, bk);
        const fw = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 2.2, 24), red); fw.rotation.x = Math.PI / 2; fw.scale.set(L * 0.17, 1, 4.2); fw.position.set(L * 0.25, 5.5, 0); g.add(fw);
        const fwHub = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 2.4, 16), M(0xc9ced6)); fwHub.rotation.x = Math.PI / 2; fwHub.scale.set(L * 0.05, 1, 1.3); fwHub.position.set(L * 0.25, 5.5, 0); g.add(fwHub);
        rod(g, P(-L * 0.15, 1, 0), P(-L * 0.12, 12, 0), 0.8, bk);
        rod(g, P(L * 0.1, 1, 0), P(L * 0.22, 14, 0), 0.8, bk);
        const seat = new THREE.Mesh(new THREE.BoxGeometry(L * 0.14, 1.2, 4), bk); seat.position.set(-L * 0.13, 12.8, 0); g.add(seat);
        rod(g, P(L * 0.22, 14, -4), P(L * 0.22, 14, 4), 0.5, bk);
        rod(g, P(L * 0.22, 14, 0), P(L * 0.32, 15, 0), 0.5, bk);
        for (const s of [-1, 1]) { const gr = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 2, 8), M(0x3a3c40)); gr.rotation.x = Math.PI / 2; gr.position.set(L * 0.22, 14, s * 3.4); g.add(gr); }
        const scr = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.2, 2.6), M(0x2a2c30)); scr.position.set(L * 0.27, 15.2, 0); g.add(scr);   // console
        break;
      }
      case "pendant": {                       // 5F photo (circled): striped cylinder pendants hanging near the AC corner
        const n = f.n || 2, metal = M(0x9aa3b0), glowM = new THREE.MeshBasicMaterial({ color: 0xffe9c2 });
        const stripeA = M(hex(f.color, "#d9d4ca")), stripeB = M(0x3a3f47);
        for (let i = 0; i < n; i++) {
          const t = (i + 0.5) / n, cx = w >= h ? x + w * t : x + w / 2, cy = w >= h ? y + h / 2 : y + h * t;
          const drop = 6 + (i % 2) * 4, r = Math.min(w / (w >= h ? n : 1), h / (w >= h ? 1 : n)) * 0.38;
          cyl(cx, cy, 0.12, 0.12, 34 - drop, drop, metal);
          const top = 34 - drop;
          for (let k = 0; k < 5; k++) cyl(cx, cy, r, r, top - (k + 1) * 1.4, 1.4, k % 2 ? stripeB : stripeA);
          cyl(cx, cy, r * 0.85, r * 0.85, top - 7.3, 0.3, glowM);
        }
        break;
      }
      case "picture": {                       // framed picture / painting on a wall (face = side it looks into)
        const face = f.face || facing(x, y, w, h), vert = face === "E" || face === "W";
        const z0 = f.z ?? 16, H = f.height || 10;
        box(x, y, w, h, z0, H, M(hex(f.frame, "#3b2a1c")), inner, false);
        const off = (k) => [x + w / 2 + (face === "E" ? w / 2 + k : face === "W" ? -w / 2 - k : 0), y + h / 2 + (face === "S" ? h / 2 + k : face === "N" ? -h / 2 - k : 0)];
        const mat = new THREE.Mesh(new THREE.PlaneGeometry((vert ? h : w) - 1.6, H - 1.6), M(0xf2eee4));     // passe-partout
        const [mx, my] = off(0.04); mat.position.set(mx, z0 + H / 2, my); mat.rotation.y = YAW[face] ?? 0; inner.add(mat);
        const art = new THREE.Mesh(new THREE.PlaneGeometry((vert ? h : w) - 4, H - 3.6), M(hex(f.color, "#7d9cb0")));
        const [ax, ay] = off(0.08); art.position.set(ax, z0 + H / 2, ay); art.rotation.y = YAW[face] ?? 0; inner.add(art);
        break;
      }
      default: box(x, y, w, h, 0, 10, M(0x8a93a3));
    }
  }

  _applyFloor() {
    if (!this._ready) return;
    const T = this._T;
    const all = this._floor === "全棟";
    // V4.1.6: the whole-house view shows the names (phone too) unless the user explicitly toggled the names button
    try {
      if (sessionStorage.getItem("floorplan_v4_labels") === null) {
        this._labels = true;                // V4.2.2：手機也預設顯示名稱（原本寬度 < 768 只有全棟才顯示）
      }
    } catch (_) {}
    const names = Object.keys(this._cfg.floors).filter((n) => this._groups[n]);
    names.forEach((n, i) => {
      const g = this._groups[n].group;
      g.visible = all || n === this._floor;
      g.position.y = all ? i * FLOOR_GAP : 0;
      for (const c of this._groups[n].detail || []) c.visible = !all;       // whole-house = light shell only
      if (g.userData.ground) g.userData.ground.visible = !all || i === 0;   // V4.3.6：全棟時只留最底層的陰影地面（上面樓層的會浮在半空）
    });
    this._fitSun();
    this._rebuildSpots();
    this._syncTools?.();
    this.shadowRoot.querySelectorAll(".tabs button").forEach((b) => b.classList.toggle("on", b.dataset.f === this._floor));
    this._zone = null;
    const whole = this._floor === "全棟";
    // V4.1.6: the tools row (restore default view / names) stays available in the whole-house view; only the per-floor bars are hidden
    for (const q of [".filter", ".zones", ".scn"]) { const e = this.shadowRoot.querySelector(q); if (e) e.style.visibility = whole ? "hidden" : ""; }
    { const e = this.shadowRoot.querySelector(".tools"); if (e) e.style.visibility = ""; }
    // V4.2.1：全棟／單層用同一個解析度（原本全棟 1.2、單層 1.65，每次切換都要重新配置整個畫布，iPad 上會頓一下）
    if (this._renderer && this._renderer.getPixelRatio() !== this._dpr) this._renderer.setPixelRatio(this._dpr);
    this._renderScenes();
    this._expanded = null;
    this._focus = null;
    this._renderZones();
    this._hasInteracted = false;
    this._frame();
    this._sync();
    this._renderer?.render(this._scene, this._cam);
    this._syncPins?.();
    this._dirty = true;
  }

  _makePin(cat, extra = "") {
    const el = document.createElement("div");
    el.className = `pin ${cat} ${extra}`;
    el.dataset.cat = cat;
    el.innerHTML = `<div class="dot"></div>
      <div class="tag"><span class="ic"><ha-icon></ha-icon></span><span class="tx"><b class="nm"></b><small class="ty"></small></span></div>`;
    return el;
  }
  _inZone(x, y) {
    const z = this._zone;
    return !z || (x >= z.x && x <= z.x + z.w && y >= z.y && y <= z.y + z.h);
  }
  _applyCats() {
    for (const sp of this._spots || []) {
      if (sp.badge || sp.always) { sp.el.classList.remove("hide"); continue; }
      const grouped = sp.group ? this._expanded === sp.group : (sp.d._group && this._expanded !== sp.d._group && !sp.d._alert);
      sp.el.classList.toggle("hide", !this._cats.has(sp.cat) || !this._inZone(sp.d.x, sp.d.y) || !!grouped);
    }
    for (const pr of this._persons || []) pr.el.classList.toggle("hide", !this._cats.has("people"));
  }
  _renderScenes() {
    const host = this.shadowRoot.querySelector(".scn");
    const sc = this._cfg.floors[this._floor]?.scenes || [];
    host.innerHTML = sc.map((x, i) => `<button data-i="${i}"><ha-icon icon="${x.icon}"></ha-icon>${x.name}</button>`).join("");
    host.onclick = (e) => {
      const b = e.target.closest("button");
      if (!b || !this._hass) return;
      try { navigator.vibrate?.(20); } catch (_) {}
      this.dispatchEvent(new CustomEvent("haptic", { bubbles: true, composed: true, detail: "light" }));
      const x = sc[+b.dataset.i];
      this._hass.callService("input_boolean", "turn_on", { entity_id: x.entity });   // scene triggers reset themselves
    };
    this._syncScenes();
  }
  _syncScenes() {
    const st = this._hass?.states;
    const sc = this._cfg.floors[this._floor]?.scenes || [];
    this.shadowRoot.querySelectorAll(".scn button").forEach((b) => b.classList.toggle("on", st?.[sc[+b.dataset.i]?.entity]?.state === "on"));
  }
  _renderZones() {
    this._barDirty = true;
    const host = this.shadowRoot.querySelector(".zones");
    const zones = this._cfg.floors[this._floor]?.zones || [];
    this.shadowRoot.querySelector(".hint").style.display = zones.length || this._expanded ? "none" : "";
    host.innerHTML = (zones.length ? [`<button data-z="">整層</button>`, ...zones.map((z, i) => `<button data-z="${i}">${z.name}</button>`)] : [])
      .concat(this._expanded ? [`<button data-z="collapse">← 收合群組</button>`] : []).join("");
    host.querySelectorAll("button").forEach((b) => b.classList.toggle("on", (b.dataset.z === "" && !this._zone) || zones[b.dataset.z] === this._zone));
    host.onclick = (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      try { navigator.vibrate?.(15); } catch (_) {}
      this.dispatchEvent(new CustomEvent("haptic", { bubbles: true, composed: true, detail: "selection" }));
      if (b.dataset.z === "collapse") { this._expanded = null; this._focus = null; }
      else { this._zone = b.dataset.z === "" ? null : zones[+b.dataset.z]; this._expanded = null; this._focus = null; }
      this._frame();
      this._applyCats();
      this._renderZones();
      this._dirty = true;
    };
  }
  _frame() {
    const names = Object.keys(this._cfg.floors).filter((n) => this._groups[n]);
    const all = this._floor === "全棟";
    const span = all ? (names.length - 1) * FLOOR_GAP : 0;
    const ref = this._groups[all ? names[0] : this._floor]?.fl || { width: 900, height: 560 };
    if (this._focus && !all) { const f = this._focus; return this._frameRect(f.x, f.y, f.w, f.h, ref, 0); }
    if (this._zone && !all) { const z = this._zone; return this._frameRect(z.x, z.y, z.w, z.h, ref, 0); }
    this._frameRect(0, 0, ref.width, ref.height, ref, span);
  }
  // place the camera so a plan rectangle fills the view between the top and bottom button bars
  _frameRect(x, y, w, h, ref, span) {
    const T = this._T;
    const wrap = this.shadowRoot.querySelector(".wrap");
    const aspect = (wrap.clientWidth || 800) / (wrap.clientHeight || 600);
    const vf = (this._cam.fov * Math.PI) / 360;                 // half vertical fov
    const hf = Math.atan(Math.tan(vf) * aspect);
    const usable = 0.8;                                         // leave room for the button bars
    // tall (phone) view: turn the plan so its long side runs up the screen and fill the height
    const turn = aspect < 0.95 && w > h * 1.15;
    const ew = turn ? h : w, eh = turn ? w : h;                 // extents along screen x / screen y
    const distW = (ew / 2) / Math.tan(hf) * 1.06;
    const distH = ((eh * (turn ? 0.78 : 0.62) + span) / 2) / (Math.tan(vf) * usable) * 1.06;
    let dist = Math.max(distW, distH, 160);
    const cx = x + w / 2 - ref.width / 2, cz = y + h / 2 - ref.height / 2;
    const dir = (turn ? new T.Vector3(0.85, 1.15, 0.35) : new T.Vector3(0.3, 0.86, 0.75)).normalize();
    this._controls.target.copy(new T.Vector3(cx, span / 2, cz + (turn ? 0 : h * 0.04)));
    this._cam.position.copy(this._controls.target).addScaledVector(dir, dist);
    // refine numerically: project the box corners, then scale/shift until they fill the usable area
    const W = wrap.clientWidth || 800, H = wrap.clientHeight || 600;
    const corners = [];
    for (const px of [x, x + w]) for (const pz of [y, y + h]) for (const py of [0, 38]) {
      corners.push(new T.Vector3(px - ref.width / 2, py + span * 0 , pz - ref.height / 2));
    }
    if (span) for (const c of [...corners]) corners.push(new T.Vector3(c.x, c.y + span, c.z));
    const top = (aspect < 0.95 ? 0.12 : 0.15) * H, bottom = (aspect < 0.95 ? 0.78 : 0.85) * H, usableH = bottom - top, usableW = 0.91 * W;
    for (let it = 0; it < 8; it++) {
      this._cam.lookAt(this._controls.target);
      this._cam.updateMatrixWorld(); this._cam.updateProjectionMatrix();
      let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
      for (const c of corners) {
        const v = c.clone().project(this._cam);
        const sx = ((v.x + 1) / 2) * W, sy = ((1 - v.y) / 2) * H;
        x0 = Math.min(x0, sx); x1 = Math.max(x1, sx); y0 = Math.min(y0, sy); y1 = Math.max(y1, sy);
      }
      const scale = Math.max((x1 - x0) / usableW, (y1 - y0) / usableH);
      const cxs = (x0 + x1) / 2, cys = (y0 + y1) / 2;
      const dx = (cxs - W / 2) / W, dy = (cys - (top + bottom) / 2) / H;   // how far the box is off-centre
      const d0 = this._cam.position.distanceTo(this._controls.target);
      const right = new T.Vector3().setFromMatrixColumn(this._cam.matrixWorld, 0);
      const up = new T.Vector3().setFromMatrixColumn(this._cam.matrixWorld, 1);
      const unit = 2 * d0 * Math.tan(vf);                                   // world height seen at the target
      this._controls.target.addScaledVector(right, dx * unit * aspect).addScaledVector(up, -dy * unit);
      this._cam.position.copy(this._controls.target).addScaledVector(dir, d0 * Math.min(2, Math.max(0.5, scale)));
      dist = d0 * scale;
    }
    this._cam.lookAt(this._controls.target);
    this._controls.minDistance = dist * 0.25;
    this._controls.maxDistance = dist * 2.8;
    this._controls.saveState?.();
    this._controls.update();
    this._dirty = true;
  }
  _rebuildSpots() {
    const host = this.shadowRoot.querySelector(".spots");
    host.replaceChildren();
    this._links = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    this._links.setAttribute("class", "links");
    host.appendChild(this._links);
    this._spots = [];
    const all = this._floor === "全棟";
    const order = Object.keys(this._cfg.floors);
    const stairSeen = new Set();                         // whole-house: each stair light once (shared lights sit on two floors)
    Object.entries(this._groups).forEach(([n, g]) => {
      if (!all && n !== this._floor) return;
      if (all) {                                           // whole-house view: one badge per floor, tap = open that floor
        const el = this._makePin("stair", "floorbadge");
        el.querySelector("ha-icon").setAttribute("icon", "mdi:layers-outline");
        el.querySelector(".nm").textContent = n;
        const tag = el.querySelector(".tag");
        let moved = false, startX = 0, startY = 0;
        tag.addEventListener("pointerdown", (e) => {
          moved = false; startX = e.clientX; startY = e.clientY;
        });
        tag.addEventListener("pointermove", (e) => {
          if (Math.hypot(e.clientX - startX, e.clientY - startY) > 12) moved = true;
        });
        tag.addEventListener("pointerup", (e) => {
          e.stopPropagation();
          if (!moved) { this._floor = n; setFloor(n); this._applyFloor(); }
        });
        host.appendChild(el);
        this._spots.push({ el, ic: el.querySelector("ha-icon"), nm: el.querySelector(".nm"), ty: el.querySelector(".ty"), tag,
          d: { x: g.fl.width / 2, y: g.fl.height / 2, z: 36, kind: "badge" }, floor: n, g, cat: "badge", badge: n });
        for (const d of g.fl.devices) {                  // stair lights stay visible and tappable in the whole-house view
          if (catOf(d) !== "light" || !/樓梯燈/.test(d.name || "") || stairSeen.has(d.entity)) continue;
          stairSeen.add(d.entity);
          const sel = this._makePin("light", d.kind);
          this._bindSpot(sel, d, n);
          host.appendChild(sel);
          this._spots.push({ el: sel, ic: sel.querySelector("ha-icon"), nm: sel.querySelector(".nm"), ty: sel.querySelector(".ty"),
            tag: sel.querySelector(".tag"), d, floor: n, g, cat: "light", always: true });
        }
        return;
      }
      for (const d of g.fl.devices) {
        const cat = catOf(d);
        const el = this._makePin(cat, `${d.kind}${d.kind === "camera" ? " cam" : ""}`);
        this._bindSpot(el, d, n);
        host.appendChild(el);
        this._spots.push({ el, ic: el.querySelector("ha-icon"), nm: el.querySelector(".nm"), ty: el.querySelector(".ty"),
          tag: el.querySelector(".tag"), d, floor: n, g, cat });
      }
      // cluster lights of one room that are close together
      const lights = g.fl.devices.filter((d) => catOf(d) === "light");
      const clusters = [];
      for (const d of lights) {
        const c = clusters.find((k) => k.room === (d.zone || d.room || "") && k.items.some((o) => Math.hypot(o.x - d.x, o.y - d.y) < 110));
        if (c) c.items.push(d); else clusters.push({ room: d.zone || d.room || "", items: [d] });
      }
      clusters.filter((c) => c.items.length >= 2).forEach((c, ci) => {
        const key = `${n}|${ci}`;
        const xs = c.items.map((d) => d.x), ys = c.items.map((d) => d.y);
        const box = { x: Math.min(...xs) - 70, y: Math.min(...ys) - 70, w: Math.max(...xs) - Math.min(...xs) + 140, h: Math.max(...ys) - Math.min(...ys) + 140 };
        for (const d of c.items) d._group = key;
        const el = this._makePin("light", "group");
        const tag = el.querySelector(".tag");
        let timer = null, held = false, moved = false, startX = 0, startY = 0;
        tag.addEventListener("pointerdown", (e) => {
          held = false; moved = false;
          startX = e.clientX; startY = e.clientY;
          timer = setTimeout(() => {                         // long press: all on / all off
            held = true;
            const anyOn = c.items.some((d) => this._hass?.states[d.entity]?.state === "on");
            if (this._hass) switchLights(this._hass, c.items.map((d) => d.entity), !anyOn);
            this.dispatchEvent(new CustomEvent("haptic", { bubbles: true, composed: true, detail: "medium" }));
            try { navigator.vibrate?.(40); } catch (_) {}
          }, 400);
        });
        tag.addEventListener("pointermove", (e) => {
          if (Math.hypot(e.clientX - startX, e.clientY - startY) > 12) {
            moved = true;
            if (timer) { clearTimeout(timer); timer = null; }
          }
        });
        const endCluster = (e) => {
          e.stopPropagation();
          if (timer) { clearTimeout(timer); timer = null; }
          if (e.type === "pointerup" && !held && !moved) {
            this._expanded = key; this._focus = box;           // tap: zoom in and show every light
            this._frame(); this._applyCats(); this._renderZones();
          }
        };
        tag.addEventListener("pointerup", endCluster);
        tag.addEventListener("pointercancel", endCluster);
        host.appendChild(el);
        const d = { x: xs.reduce((a, b) => a + b, 0) / xs.length, y: ys.reduce((a, b) => a + b, 0) / ys.length, kind: "group", z: 6 };
        this._spots.push({ el, ic: el.querySelector("ha-icon"), nm: el.querySelector(".nm"), ty: el.querySelector(".ty"),
          tag, d, floor: n, g, cat: "light", group: key, items: c.items, room: c.room });
      });
      // multi-sensor devices: group by device name prefix ("廚房環境感測器 廚房 CO2" -> 廚房環境感測器)
      const sgroups = {};
      for (const d of g.fl.devices) {
        if (!["temp", "hum", "value", "safety"].includes(d.kind)) continue;
        const nm = this._hass?.states[d.entity]?.attributes?.friendly_name || d.name || "";
        const prefix = nm.includes(" ") ? nm.split(" ")[0] : "";
        if (prefix.length >= 2) (sgroups[prefix] = sgroups[prefix] || []).push(d);
      }
      Object.entries(sgroups).filter(([, items]) => items.length >= 2).forEach(([prefix, items]) => {
        const key = `${n}|s|${prefix}`;
        const xs = items.map((d) => d.x), ys = items.map((d) => d.y);
        const box = { x: Math.min(...xs) - 60, y: Math.min(...ys) - 60, w: Math.max(...xs) - Math.min(...xs) + 120, h: Math.max(...ys) - Math.min(...ys) + 120 };
        for (const d of items) d._group = key;
        const el = this._makePin("env", "group sgroup");
        const tag = el.querySelector(".tag");
        let moved = false, startX = 0, startY = 0;
        tag.addEventListener("pointerdown", (e) => {
          moved = false; startX = e.clientX; startY = e.clientY;
        });
        tag.addEventListener("pointermove", (e) => {
          if (Math.hypot(e.clientX - startX, e.clientY - startY) > 12) moved = true;
        });
        tag.addEventListener("pointerup", (e) => {
          e.stopPropagation();
          if (!moved) {
            this._expanded = key; this._focus = box;           // tap: zoom in and list every reading
            this._frame(); this._applyCats(); this._renderZones();
            if (/廚房/.test(prefix)) { this._airInfoOpen = true; this._renderAirInfo(); }     // V4.1.6: indoor air-quality details
          }
        });
        host.appendChild(el);
        const d = { x: xs.reduce((a, b) => a + b, 0) / xs.length, y: ys.reduce((a, b) => a + b, 0) / ys.length, kind: "sgroup", z: 6 };
        this._spots.push({ el, ic: el.querySelector("ha-icon"), nm: el.querySelector(".nm"), ty: el.querySelector(".ty"),
          tag, d, floor: n, g, cat: "env", group: key, items, sname: prefix.replace(/感測器|傳感器/, "") });
      });
      for (const st of g.fl.stairs || []) {               // stair badges: tap to go to the connected floor
        const target = order[order.indexOf(n) + (st.h1 > 0 ? 1 : -1)];
        if (!target || st.badge === false) continue;
        const el = this._makePin("stair");
        el.querySelector("ha-icon").setAttribute("icon", st.h1 > 0 ? "mdi:stairs-up" : "mdi:stairs-down");
        el.querySelector(".nm").textContent = `${st.h1 > 0 ? "上" : "下"} ${target}`;
        el.querySelector(".ty").remove();
        let moved = false, startX = 0, startY = 0;
        el.querySelector(".tag").addEventListener("pointerdown", (e) => {
          moved = false; startX = e.clientX; startY = e.clientY;
        });
        el.querySelector(".tag").addEventListener("pointermove", (e) => {
          if (Math.hypot(e.clientX - startX, e.clientY - startY) > 12) moved = true;
        });
        el.querySelector(".tag").addEventListener("pointerup", (e) => {
          e.stopPropagation();
          if (!moved) { this._floor = target; setFloor(target); this._applyFloor(); }
        });
        host.appendChild(el);
        // anchor at the top step (up) or the entry (down)
        const top = st.dir > 0 ? 0.85 : 0.15;
        const d = { x: st.axis === "x" ? st.x + st.w * top : st.x + st.w / 2, y: st.axis === "y" ? st.y + st.h * top : st.y + st.h / 2,
          z: st.h1 > 0 ? 30 : 2, kind: "stair" };
        this._spots.push({ el, tag: el.querySelector(".tag"), d, floor: n, g, stair: true, cat: "stair" });
      }
    });
    this._persons = (all ? [] : this._cfg.people || []).map((p, i) => {
      const el = this._makePin("people", "person");
      el.querySelector(".ic").textContent = p.name.slice(0, 1);
      el.querySelector(".ic").style.background = p.color;
      el.querySelector(".nm").textContent = p.name;
      el.style.display = "none";
      host.appendChild(el);
      return { el, p, i, cur: null, tag: el.querySelector(".tag") };
    });
    this._applyCats();
  }

  _bindSpot(el, d, floor) {
    let timer = null, held = false, drag = false, moved = false;
    let startX = 0, startY = 0;
    const tag = el.querySelector(".tag");
    el.addEventListener("pointerdown", (e) => {
      if (this._edit) {
        e.stopPropagation();
        drag = true;
        this._controls.enabled = false;
        e.target.setPointerCapture?.(e.pointerId);
        return;
      }
      startX = e.clientX;
      startY = e.clientY;
      moved = false;
      held = false;
      if (tag) tag.classList.add("tapping");
      timer = setTimeout(() => {
        held = true;
        if (tag) tag.classList.remove("tapping");
        this._moreInfo(d.entity);
        this.dispatchEvent(new CustomEvent("haptic", { bubbles: true, composed: true, detail: "medium" }));
        try { navigator.vibrate?.(40); } catch (_) {}
      }, 400);
    });
    el.addEventListener("pointermove", (e) => {
      if (drag) {
        const p = this._planPoint(e, floor);
        if (p) { d.x = Math.round(p.x * 10) / 10; d.y = Math.round(p.y * 10) / 10; this._moveDecal(floor, d); this._dirty = true; }
        return;
      }
      if (Math.hypot(e.clientX - startX, e.clientY - startY) > 12) {
        moved = true;
        if (tag) tag.classList.remove("tapping");
        if (timer) { clearTimeout(timer); timer = null; }
      }
    });
    const end = (e) => {
      if (tag) setTimeout(() => tag.classList.remove("tapping"), 60);
      if (timer) { clearTimeout(timer); timer = null; }
      e.stopPropagation();
      if (drag) {
        drag = false;
        this._controls.enabled = true;
        this._ovr[`${floor}|${d.entity}`] = [d.x, d.y];
        this._saveOverrides();
        return;
      }
      if (e.type === "pointerup" && !held && !moved) this._tap(d);
    };
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);
  }
  _planPoint(e, floor) {
    const T = this._T, g = this._groups[floor];
    const r = this.shadowRoot.querySelector(".wrap").getBoundingClientRect();
    const ndc = new T.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    this._ray.setFromCamera(ndc, this._cam);
    const plane = new T.Plane(new T.Vector3(0, 1, 0), -(g.group.position.y + 8));
    const hit = new T.Vector3();
    if (!this._ray.ray.intersectPlane(plane, hit)) return null;
    return { x: hit.x + g.fl.width / 2, y: hit.z + g.fl.height / 2 };
  }
  _tap(d) {
    if (!this._hass) return;
    try { navigator.vibrate?.(25); } catch (_) {}
    this.dispatchEvent(new CustomEvent("haptic", { bubbles: true, composed: true, detail: "light" }));
    if (d.kind === "doorlock") return this._moreInfo(d.entity);       // never toggle a door lock by accident

    const sp = this._spots?.find((s) => s.d?.entity === d.entity);

    // Debounce / duplicate click prevention
    if (this._pendingOps && this._pendingOps.has(d.entity)) {
      try { navigator.vibrate?.([20, 40, 20]); } catch (_) {}
      this.dispatchEvent(new CustomEvent("haptic", { bubbles: true, composed: true, detail: "warning" }));
      return;
    }

    if (TOGGLE_KINDS.includes(d.kind)) {
      if (!this._pendingOps) this._pendingOps = new Map();

      if (sp) {
        sp.el.classList.add("pending");
        if (d.kind === "cover" && sp.ty) {
          sp._origTy = sp.ty.textContent;
          const curState = this._hass.states[d.entity]?.state;
          sp.ty.textContent = curState === "open" ? "關閉中… ⏳" : "開啟中… ⏳";
        }
      }

      const timer = setTimeout(() => {
        if (this._pendingOps?.has(d.entity)) {
          this._pendingOps.delete(d.entity);
          if (sp) {
            sp.el.classList.remove("pending");
            if (sp._origTy && sp.ty) {
              sp.ty.textContent = sp._origTy;
              sp._origTy = null;
            }
          }
        }
      }, 3500);

      this._pendingOps.set(d.entity, {
        timer,
        origState: this._hass.states[d.entity]?.state,
        sp
      });

      if (ANIM_RE.test(d.entity) && this._hass.states[d.entity]?.state !== "on") this._hass.callService("script", "light_group_on", { entities: [d.entity] });
      else this._hass.callService("homeassistant", "toggle", { entity_id: d.entity });
    } else {
      this._moreInfo(d.entity);
    }
  }
  // V4.1.6: kitchen indoor air quality panel (PM1.0 / PM2.5 / PM10 + gases) with a plain-language verdict
  _renderAirInfo() {
    const root = this.shadowRoot, box = root.querySelector(".airinfo"), bk = root.querySelector(".airbk");
    if (!box || !bk) return;
    const close = () => { this._airInfoOpen = false; box.hidden = true; bk.hidden = true; };
    if (!this._airInfoOpen || !this._hass) return close();
    const st = this._hass.states, K = "sensor.chu_fang_chu_fang_huan_jing_gan_ce_qi_chu_fang";
    const ROWS = [["PM1.0", "_pm1_0", "μg/m³", 15, 35, 0], ["PM2.5", "_pm2_5", "μg/m³", 15, 35, 0], ["PM10", "_pm10", "μg/m³", 54, 125, 0],
      ["二氧化碳", "_co2", "ppm", 1000, 2000, 0], ["總揮發性有機物", "_tvoc", "ppb", 220, 600, 0], ["甲醛", "_jia_quan_ch2o", "mg/m³", 0.05, 0.08, 3], ["一氧化碳", "_yi_yang_hua_tan_co", "ppm", 9, 35, 1]];
    const COL = ["#43a047", "#f9a825", "#e53935"], TXT = ["優良", "普通", "偏高"];
    let worst = 0, worstP = 0, html = "";
    for (const [name, suf, unit, a, b, dec] of ROWS) {
      const v = parseFloat(st[K + suf]?.state);
      if (isNaN(v)) continue;
      const lv = v <= a ? 0 : v <= b ? 1 : 2;
      worst = Math.max(worst, lv);
      if (/^PM/.test(name)) worstP = Math.max(worstP, lv);
      html += `<div class="rw"><span>${name}</span><span class="v">${dec ? v.toFixed(dec) : Math.round(v)}<small>${unit}</small></span><span class="g" style="background:${COL[lv]}">${TXT[lv]}</span></div>`;
    }
    const t = parseFloat(st[K + "_wen_du"]?.state), hm = parseFloat(st[K + "_shi_du"]?.state);
    const oq = st["sensor.outdoor_air_quality"];
    const oLv = parseInt(oq?.attributes?.level, 10) || 0;
    const verdict = worst === 0 ? "室內空氣品質優良，不需要處理。" : worst === 1 ? "室內空氣品質普通，建議開啟空氣清淨機並適度通風。" : "室內空氣品質偏高，請開啟空氣清淨機，並確認是否有烹飪、煙霧或粉塵來源。";
    const hint = worstP > 0 && oLv >= 3 ? "戶外空氣品質也不佳（" + oq.state + "），請先關閉門窗，再開空氣清淨機。" : "";
    const upd = st[K + "_pm2_5"]?.last_updated ? new Date(st[K + "_pm2_5"].last_updated).toLocaleTimeString("zh-TW", { hour: "2-digit", minute: "2-digit", hour12: false }) : "";
    box.innerHTML = `<div class="hd"><span class="tt">廚房室內空氣品質</span><span class="vd" style="background:${COL[worst]}">${TXT[worst]}</span><button class="x" aria-label="關閉">✕</button></div>${html || "<div class='sm'>目前沒有感測器資料</div>"}
      <div class="ad" style="border-left:4px solid ${COL[worst]}">${verdict}${hint ? "<br>" + hint : ""}</div>
      <div class="sm">${isNaN(t) ? "" : `溫度 ${t.toFixed(1)}°C`}${isNaN(hm) ? "" : `　濕度 ${Math.round(hm)}%`}${oq && !["unknown", "unavailable"].includes(oq.state) ? `<br>戶外：${oq.state}（AQI ${oq.attributes.aqi ?? "--"}　PM2.5 ${oq.attributes.pm25 ?? "--"}）` : ""}${upd ? `<br>更新 ${upd}` : ""}</div>`;
    box.hidden = false; bk.hidden = false;
    box.querySelector(".x").onclick = close;
    bk.onclick = close;
  }
  _moreInfo(entityId) {
    if (!entityId) return;
    this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId, entity_id: entityId } }));
  }

  _sync() {
    const T = this._T, st = this._hass?.states;
    if (!st) return;

    if (this._pendingOps && this._pendingOps.size > 0) {
      for (const [entityId, op] of Array.from(this._pendingOps.entries())) {
        const curState = st[entityId]?.state;
        if (curState && curState !== op.origState) {
          clearTimeout(op.timer);
          this._pendingOps.delete(entityId);
          if (op.sp) {
            op.sp.el.classList.remove("pending");
            op.sp._origTy = null;
          }
        }
      }
    }
    let alertChanged = false;
    for (const sp of this._spots.filter((x) => x.group && x.d.kind === "sgroup")) {
      const val = (k) => sp.items.filter((d) => d.kind === k).map((d) => parseFloat(st[d.entity]?.state)).filter((v) => !isNaN(v));
      const parts = [];
      const t = val("temp"), hm = val("hum");
      if (t.length) parts.push(`${t[0].toFixed(1)}°`);
      if (hm.length) parts.push(`${Math.round(hm[0])}%`);
      for (const d of sp.items.filter((x) => x.kind === "value")) {
        const s = st[d.entity];
        if (s && !isNaN(parseFloat(s.state))) parts.push(`${(s.attributes.friendly_name || "").split(" ").pop()} ${Math.round(parseFloat(s.state))}`);
      }
      const alerts = sp.items.filter((d) => d.kind === "safety" && st[d.entity]?.state === "on");
      for (const d of sp.items) {
        const a = alerts.includes(d);
        if (!!d._alert !== a) { d._alert = a; alertChanged = true; }   // an abnormal reading is shown on its own
      }
      const type = alerts.length ? `⚠ 異常 ${alerts.length} 項` : `正常 · ${parts.slice(0, 3).join(" · ")}`;
      if (sp._type !== type) { sp.nm.textContent = sp.sname; sp.ty.textContent = type; sp._type = type; sp.tw = 0; sp.fullW = 0; }
      if (!sp._icon) { sp.ic.setAttribute("icon", "mdi:air-filter"); sp._icon = 1; }
      sp.el.classList.toggle("alert", alerts.length > 0);
      if (!alerts.length && t.length) { const col = tempColor(t[0]); if (sp._col !== col) { sp.el.querySelector(".ic").style.background = col; sp.el.querySelector(".ic").style.color = "#111"; sp._col = col; } }
    }
    if (alertChanged) this._applyCats();
    for (const sp of this._spots.filter((x) => x.group && x.d.kind !== "sgroup")) {
      const on = sp.items.filter((d) => st[d.entity]?.state === "on").length;
      const name = `${sp.room || ""}燈光`, type = `${sp.items.length} 盞 · 開 ${on}`;
      if (sp._type !== type) { sp.nm.textContent = name; sp.ty.textContent = type; sp._type = type; sp.tw = 0; sp.fullW = 0; }
      if (!sp._icon) { sp.ic.setAttribute("icon", "mdi:lightbulb-group"); sp._icon = 1; }
      sp.el.classList.toggle("on", on > 0);
    }
    this._syncScenes?.();
    for (const sp of this._spots.filter((x) => x.badge)) {
      const fl = sp.g.fl;
      const lights = fl.devices.filter((d) => d.kind === "light" || (d.kind === "switch" && d.light));
      const on = lights.filter((d) => st[d.entity]?.state === "on").length;
      const trig = fl.devices.filter((d) => ["motion", "person"].includes(d.kind) && st[d.entity]?.state === "on").length;
      const people = (this._cfg.people || []).filter((p) => {
        const m = st[`binary_sensor.at_home_${p.id}`]?.state === "on" && this._cfg.locations?.[st[`sensor.at_home_${p.id}_location`]?.state];
        return m && m.floor === sp.badge;
      }).map((p) => p.name.slice(0, 1));
      const type = `燈 ${on}/${lights.length}${people.length ? " · " + people.join("") : ""}${trig ? " · 偵測 " + trig : ""}`;
      if (sp._type !== type) { sp.ty.textContent = type; sp._type = type; sp.tw = 0; sp.fullW = 0; }
      sp.el.classList.toggle("on", on > 0);
      sp.el.classList.toggle("trig", trig > 0);
    }
    const cand = this._spots.filter((sp) => !sp.stair && !sp.group && !sp.badge && st[sp.d.entity]).map((sp) => {
      const base = cleanName(st[sp.d.entity], sp.d);
      return { sp, base, short: stripFloor(base) };
    });
    const count = (key) => cand.reduce((m, c) => (m[c[key]] = (m[c[key]] || 0) + 1, m), {});
    const shortN = count("short");
    for (const c of cand) c.final = shortN[c.short] > 1 ? c.base : c.short;
    const finalN = count("final");
    for (const c of cand) {
      if (finalN[c.final] > 1 && c.sp.d.room && !c.final.includes(c.sp.d.room)) c.final = `${c.sp.d.room}${c.final}`;
      c.sp._label = clip(c.final);
    }
    for (const sp of this._spots) {
      const { el, ic, d, stair } = sp;
      if (stair || sp.group || sp.badge) continue;
      const s = st[d.entity];
      el.classList.toggle("missing", !s);
      if (!s) continue;
      const name = sp._label || cleanName(s, d);
      let type = typeText(s, d);
      let icon = iconFor(s, d);
      if (VALUE_KINDS.includes(d.kind)) {
        const v = parseFloat(s.state);
        const unit = d.kind === "temp" ? "°C" : d.kind === "hum" ? "%" : ` ${s.attributes.unit_of_measurement || ""}`;
        const label = d.kind === "temp" ? "溫度" : d.kind === "hum" ? "濕度" : "數值";
        type = `${label} ${isNaN(v) ? "--" : (d.kind === "temp" ? v.toFixed(1) : Math.round(v))}${unit}`;
        icon = d.kind === "hum" ? "mdi:water-percent" : d.kind === "temp" ? "mdi:thermometer" : (icon === "mdi:circle-small" ? "mdi:molecule" : icon);
        if (!isNaN(v) && (d.kind === "temp" || d.kind === "hum")) {          // colour by comfort band
          const col = d.kind === "temp" ? tempColor(v) : humColor(v);
          if (sp._col !== col) { sp.el.querySelector(".ic").style.background = col; sp.el.querySelector(".ic").style.color = "#111"; sp.ty.style.color = col; sp._col = col; }
        }
      }
      if (d.kind === "doorlock") icon = s.state === "on" ? "mdi:lock-open-variant" : "mdi:lock";
      if (d.kind === "printer") {
        const ink = ["black", "cyan", "magenta", "yellow"].map((c, i) => `${"KCMY"[i]}${Math.round(parseFloat(st[`${d.entity}_${c}`]?.state) || 0)}`).join(" ");
        type = `${({ idle: "待機", printing: "列印中", unavailable: "離線", unknown: "未知" })[s.state] || s.state} · ${ink}%`;
        icon = "mdi:printer";
      }
      if (d.kind === "ap") {
        const up = s.state === "connected";
        icon = /switch/.test(d.entity) ? (up ? "mdi:switch" : "mdi:lan-disconnect") : up ? "mdi:wifi" : "mdi:wifi-off";
        const col = up ? "#2f8cff" : "#ff5a4f";                              // blue wifi badge, red when down
        if (sp._col !== col) { const ic0 = sp.el.querySelector(".ic"); ic0.style.background = col; ic0.style.color = "#fff"; sp._col = col; }
        type = `${/udm/.test(d.entity) ? "主機" : /switch/.test(d.entity) ? "交換器" : "分享器"} · ${up ? "已連線" : ({ disconnected: "離線", heartbeat_missed: "失聯", upgrading: "更新中" })[s.state] || s.state}`;
      }
      if (d.kind === "charger") {
        icon = "mdi:ev-station";
        const ci = chargerInfo(st);
        type = `充電樁 · ${ci.label}${ci.power}`;
      }
      const op = this._pendingOps?.get(d.entity);
      if (sp._name !== name || (sp._type !== type && !op)) {
        sp.nm.textContent = name;
        if (!op) sp.ty.textContent = type;
        sp._name = name;
        sp._type = type;
        sp.tw = 0;
        sp.fullW = 0;
      }
      if (sp._icon !== icon) { ic.setAttribute("icon", icon); sp._icon = icon; }
      const on = d.kind === "charger" ? ["charging", "done", "plugged"].includes(chargerInfo(st).key)
        : d.kind === "ap" ? s.state === "connected"
        : ["on", "open", "opening", "unlocked", "heat", "cool", "playing"].includes(s.state);
      const sensorKind = ["motion", "person", "safety", "doorlock", "ap"].includes(d.kind);
      el.classList.toggle("on", on && !sensorKind);
      el.classList.toggle("trig", on && (d.kind === "motion" || d.kind === "person" || d.kind === "doorlock"));
      el.classList.toggle("alert", on && d.kind === "safety");
    }
    Object.values(this._groups).forEach((g) => {
      for (const [eid, door] of Object.entries(g.doors || {})) {
        const s = st[eid];
        const pos = s?.attributes?.current_position;
        const open = pos != null ? pos / 100 : ["open", "opening"].includes(s?.state) ? 1 : 0;
        door.userData.target = Math.max(0.1, 1 - open * 0.9);          // animated in _tickFlow
        if (door.userData.cur == null) door.userData.cur = door.scale.y = door.userData.target;
      }
      for (const [eid, h] of Object.entries(g.hinged || {})) {
        h.target = st[eid]?.state === h.when ? h.theta * 0.94 : 0;
      }
      for (const [eid, sn] of Object.entries(g.sensors || {})) {
        const on = st[eid]?.state === "on" || st[eid]?.state === "recording";
        sn.g.visible = !!st[eid];
        if (sn.fan) {
          sn.fan.visible = !!st[eid];
          if (sn.d.kind === "motion") {                      // grey while nothing is detected, red only when triggered
            sn.fan.material.color.setHex(on ? 0xff3b30 : 0x8a8f98);
            sn.fan.material.opacity = on ? 0.38 : 0.1;
            sn.arrowMat?.color.setHex(on ? 0xff3b30 : 0x8a8f98);
          }
        }
      }
      for (const [eid, ap] of Object.entries(g.aps || {})) {
        const up = st[eid]?.state === "connected";
        ap.up = up;
        ap.led.color.setHex(up ? 0x3d9bff : 0xff3b30);
        ap.wifi.visible = up;
      }
      for (const [eid, ch] of Object.entries(g.chargers || {})) {
        const cs = st["input_select.garage_charging_slot"]?.state;
        const ce = (cs === "front" || cs === "back") ? Object.entries(g.cars || {}).find(([k]) => k.endsWith("_" + cs)) : null;
        if (ce && ch.route) {
          const slotCar = st[ce[0]]?.state, inside = !!ce[1].f.facing_entity && st[ce[1].f.facing_entity]?.state === "inside";
          ch.setTarget(`${cs}|${slotCar}|${inside}|${ce[1].models?.tesla?.port ? 1 : 0}${ce[1].models?.luxgen?.port ? 1 : 0}`, ch.route(ce[1], slotCar, inside));
        } else if (ch.setTarget) ch.setTarget("none", null);
        const ci = chargerInfo(st);
        const color = ci.key === "error" ? 0xe53935 : ci.key === "done" ? 0x4caf50 : ci.key === "charging" ? 0x2f9bff
          : ci.key === "plugged" ? 0x5ec8e8 : 0x777c85;                      // red / green / blue / light blue / grey
        ch.cableMat.color.setHex(color);
        ch.led.color.setHex(color);
        const plugged = ci.plugged || ci.key === "charging" || ci.key === "done" || ci.key === "plugged";
        const show = plugged || ci.key === "error";
        if (ch.cabPlug) ch.cabPlug.visible = show && !!ch.curve;
        if (ch.portDot) ch.portDot.visible = show;
        ch.cabHang.visible = !show || !ch.curve;
        ch.flowing = ci.key === "charging" && !!ch.curve;
        for (const p of ch.pulses) p.visible = ch.flowing;
      }
      for (const [eid, c] of Object.entries(g.cars || {})) {
        const slot = st[eid]?.state || "unknown";
        const facingSt = c.f.facing_entity ? (st[c.f.facing_entity]?.state || "unknown") : "unknown";
        const CARS = { luxgen_n7: ["Luxgen N7｜休旅車", "luxgen", "EAK8030"], tesla_model3: ["Tesla Model 3｜房車", "tesla", "EBH8030"], sedan: ["未知車輛｜房車", "sedan"], suv: ["未知車輛｜休旅車", "suv"], motorcycle: ["未知車輛｜機車", "moto"] };
        const info = CARS[slot], isEmpty = slot === "empty", inside = facingSt === "inside", unk = !info && !isEmpty;
        const kind = info ? info[1] : "sedan";                    // 認不出是哪種車：半透明的通用房車模型
        c.g.visible = !isEmpty; c.ghost.visible = false; c.spr.visible = !isEmpty;      // 沒車：不顯示模型、虛線框與標籤
        for (const [k, m] of Object.entries(c.models || {})) {
          m.gr.visible = k === kind && !this._carHold;      // V4.1.1：真車模準備好前不顯示程式替代車模
          m.paint.transparent = unk; m.paint.opacity = unk ? 0.65 : 1;
        }
        c.models.tesla.paint.color.setHex(slot === "tesla_model3" ? 0xd5dae1 : 0xd3d6db);      // 珍珠白／銀（照實車）
        c.g.rotation.y = c.baseYaw + (inside ? Math.PI : 0);      // 車頭朝內（倒車入庫）＝車模轉 180°
        const dep = st["input_boolean.garage_depart_candidate"]?.state === "on" && st["input_text.garage_depart_car"]?.state === slot && !isEmpty;
        for (const m of Object.values(c.models || {})) m.paint.emissive.setHex(dep ? 0x7a4a00 : 0x000000);
        // V4.3.6 車燈：車庫分析的「車燈亮」（input_boolean.garage_lamp_<車位>）→ 尾燈／第三煞車燈／頭燈點亮；
        //   左方向燈偵測（input_datetime.garage_turn_seen_<車位>）30 秒內 → 左側方向燈一亮一滅（_tickFlow 動畫）
        const sk = eid.replace(/^.*_(front|back)$/, "$1");
        const lampOn = !isEmpty && st["input_boolean.garage_lamp_" + sk]?.state === "on";
        const tsRaw = st["input_datetime.garage_turn_seen_" + sk]?.attributes?.timestamp;
        c.turnUntil = !isEmpty && tsRaw ? tsRaw * 1000 + 30000 : 0;
        const lp = c.models?.[kind]?.lamps;
        if (lp) {
          carLamp(lp.tail, lampOn, 0xff2424, 0x6e1a1a);
          carLamp(lp.brake, lampOn, 0xff1a1a, 0x4a1414);
          carLamp(lp.head, lampOn, 0xffffff, 0xcdd4de);
          for (const s of lp.glow.tail) s.visible = lampOn;
          for (const s of lp.glow.head) s.visible = lampOn;
        }
        c.activeLamps = lp || null;
        const away = ["luxgen_n7", "tesla_model3"].filter((k) => !Object.values(g.cars).some((o) => (st[o.f.entity]?.state) === k)).map((k) => CARS[k][0]);
        const pos = c.f.slot_name || "";
        const faceTxt = facingSt === "inside" ? "車頭朝內" : facingSt === "door" ? "車頭朝鐵門" : "";
        const chgSlot = st["input_select.garage_charging_slot"]?.state;
        const chg = !isEmpty && chgSlot && eid.endsWith("_" + chgSlot);      // 充電樁判斷（功率比例＋充電線）這個車位的車正在充電
        const text = isEmpty ? ""
          : `${info ? info[0] : "未知車輛"}\n${info && info[2] ? info[2] + "｜" : ""}${pos}${faceTxt ? "｜" + faceTxt : ""}${chg ? "｜⚡充電中" : ""}${dep ? "｜準備出門" : ""}`;
        c.setLabel(text, dep ? "#d9730d" : isEmpty ? "#6b7078" : "#1d1d1f");
      }
      for (const [eid, mat] of Object.entries(g.fixtures || {})) {
        const s = st[eid], on = s?.state === "on", a = s?.attributes || {};
        let hex = 0xffd9a0;
        if (on && a.rgb_color) hex = (a.rgb_color[0] << 16) | (a.rgb_color[1] << 8) | a.rgb_color[2];
        mat.emissive.setHex(on ? hex : 0x000000);
        mat.color.setHex(on ? 0xffffff : 0x9aa0a8);
      }
      for (const [eid, mesh] of Object.entries(g.decals)) {
        const s = st[eid];
        const on = s && s.state === "on";
        const a = s?.attributes || {};
        let hex = 0xffd9a0, op = on ? 0.85 : 0;
        if (on && a.rgb_color) hex = (a.rgb_color[0] << 16) | (a.rgb_color[1] << 8) | a.rgb_color[2];
        else if (on && a.hs_color) {
          const c = new T.Color(); c.setHSL(a.hs_color[0] / 360, 1, 1 - a.hs_color[1] / 200); hex = c.getHex();
        }
        if (on && a.brightness != null) op = 0.25 + 0.75 * (a.brightness / 255);
        mesh.material.color.setHex(hex);
        mesh.material.opacity = op;
      }
      for (const bm of g.beams || []) {                            // V4.2.6 五樓保全燈光
        const s = st[bm.b.entity];
        bm.g.visible = !!s;
        if (!s) continue;
        bm.pal = secPalette(s);
        bm.ph = -1;                                                 // 下一幀由 _tickFlow 套色（單色也一樣）
        for (const m of bm.mats) m.color.set(bm.pal[0]);
      }
    });
    for (const pr of this._persons || []) {
      const home = st[`binary_sensor.at_home_${pr.p.id}`]?.state === "on";
      const loc = st[`sensor.at_home_${pr.p.id}_location`]?.state;
      const m = home && this._cfg.locations?.[loc];
      pr.cur = m ? { floor: m.floor, x: m.x + (pr.i - 1.5) * 26, y: m.y + (pr.i % 2) * 20 } : null;
      const t = home ? (loc && !["unknown", "unavailable"].includes(loc) ? loc : "在家") : "離家";
      if (pr._t !== t) { pr.el.querySelector(".ty").textContent = t; pr._t = t; pr.tw = 0; }
    }
    this._dirty = true;
  }

  _tickFlow() {
    const t = performance.now() / 1000;
    const dt = Math.min(0.1, t - (this._tPrev || t)); this._tPrev = t;
    for (const g of Object.values(this._groups)) {
      if (!g.group.visible) continue;
      for (const door of Object.values(g.doors || {})) {            // roller door rolls up / down over ~1.5 s
        const u = door.userData;
        if (u.target == null || Math.abs(u.cur - u.target) < 0.002) continue;
        u.cur += Math.sign(u.target - u.cur) * Math.min(Math.abs(u.target - u.cur), dt * 0.6);
        door.scale.y = u.cur; this._dirty = true;
      }
      for (const h of Object.values(g.hinged || {})) {              // front door swings
        if (Math.abs(h.cur - h.target) < 0.002) continue;
        h.cur += (h.target - h.cur) * Math.min(1, dt * 3.2);
        h.leaf.rotation.y = h.cur; this._dirty = true;
      }
    }
    for (const g of Object.values(this._groups)) {
      if (!g.group.visible) continue;
      for (const ch of Object.values(g.chargers || {})) {
        if (!ch.flowing) continue;
        ch.pulses.forEach((p, i) => p.position.copy(ch.curve.getPoint((t * 0.4 + i / ch.pulses.length) % 1)));
        this._dirty = true;
      }
      for (const c of Object.values(g.cars || {})) {                // V4.3.6：左方向燈一亮一滅（約 1.5 Hz，和實車頻率差不多）
        const lp = c.activeLamps;
        if (!lp) continue;
        const blinking = Date.now() < (c.turnUntil || 0);
        const on = blinking && (t * 1.5) % 1 < 0.5;
        if (on === lp._turnOn) continue;
        lp._turnOn = on;
        carLamp(lp.turn, on, 0xffb000, 0x6b4a14);
        for (const s of lp.glow.turn) s.visible = on;
        this._dirty = true;
      }
      for (const bm of g.beams || []) {                            // V4.2.6 五樓保全燈光：兩色時約每 0.35 秒交替
        if (!bm.g.visible) continue;
        const ph = bm.pal.length > 1 ? Math.floor(t / 0.35) % 2 : 0;
        if (ph === bm.ph) continue;
        bm.ph = ph;
        for (const m of bm.mats) m.color.set(bm.pal[ph]);
        this._dirty = true;
      }
    }
  }

  _resize() {
    if (!this._ready) return;
    const wrap = this.shadowRoot.querySelector(".wrap");
    const w = wrap.clientWidth, h = wrap.clientHeight;
    if (!w || !h) return;
    const isPhone = w < 600;
    wrap.classList.toggle("phone", isPhone);                 // phone: icon-only filter buttons, smaller tags
    if (isPhone !== this._phone) {                           // tag size changes -> forget the cached widths
      this._phone = isPhone;
      for (const sp of this._spots || []) { sp.tw = 0; sp.fullW = 0; }
      for (const pr of this._persons || []) { pr.tw = 0; pr.fullW = 0; }
      this._barDirty = true;
    }
    const small = w < 900;                                   // e.g. iPad mini landscape: smaller labels and buttons
    if (small !== this._small) {
      this._small = small;
      wrap.classList.toggle("sm", small);
      for (const sp of this._spots || []) { sp.tw = 0; sp.fullW = 0; }
      for (const pr of this._persons || []) { pr.tw = 0; pr.fullW = 0; }
      this._barDirty = true;
    }
    try {
      if (sessionStorage.getItem("floorplan_v4_labels") === null) {
        const wantLabels = true;            // V4.2.2：不再依寬度切換（手機也預設顯示名稱）
        if (this._labels !== wantLabels) {
          this._labels = wantLabels;
          this._syncTools?.();
        }
      }
    } catch (_) {}
    this._renderer.setSize(w, h, false);
    this._cam.aspect = w / h;
    this._cam.updateProjectionMatrix();
    if (!this._hasInteracted) {
      this._frame();
    }
    this._renderer?.render(this._scene, this._cam);
    this._syncPins?.();
    this._dirty = true;
  }

  _loop() {
    if (this._looping) { this._stop = false; return; }     // 迴圈還在跑：只取消待處理的停止
    this._looping = true;
    this._stop = false;
    const tick = () => {
      if (this._stop) { this._looping = false; return; }
      requestAnimationFrame(tick);
      this._controls.update();
      this._tickFlow();
      if (!this._dirty) return;
      this._dirty = false;
      this._renderer.render(this._scene, this._cam);
      this._syncPins();
    };
    tick();
  }

  _syncPins() {
    const wrap = this.shadowRoot.querySelector(".wrap");
    if (!wrap) return;
    const w = wrap.clientWidth, h = wrap.clientHeight;
    if (w < 100 || h < 100) return;
    if (!this._topBar || this._barDirty) {
      const bars = [".tools", ".zones"].map((q) => this.shadowRoot.querySelector(q)).filter((e) => e && e.style.visibility !== "hidden" && e.offsetHeight);
      const wr = wrap.getBoundingClientRect();
      this._topBar = Math.max(54, ...bars.map((e) => e.getBoundingClientRect().bottom - wr.top + 8));
      this._barDirty = false;
    }
    const v = new this._T.Vector3();
    const items = [];
    for (const sp of this._spots || []) {
      if (sp.el.classList.contains("hide") || sp.el.classList.contains("missing")) continue;
      const hz = sp.d.z ?? (sp.d.kind === "camera" ? 34 : sp.d.kind === "motion" && sp.d.yaw != null ? 28 : 4);
      v.set(sp.d.x - sp.g.fl.width / 2, hz, sp.d.y - sp.g.fl.height / 2).add(sp.g.group.position).project(this._cam);
      if (v.z >= 1) { sp.el.style.display = "none"; continue; }
      sp.el.style.display = "";
      items.push({ sp, x: ((v.x + 1) / 2) * w, y: ((1 - v.y) / 2) * h });
    }
    const allFloors = this._floor === "全棟";
    for (const pr of this._persons || []) {
      const g = pr.cur && this._groups[pr.cur.floor];
      if (!g || !(allFloors || pr.cur.floor === this._floor) || pr.el.classList.contains("hide") ||
        !this._inZone(pr.cur.x, pr.cur.y)) { pr.el.style.display = "none"; continue; }
      v.set(pr.cur.x - g.fl.width / 2, 20, pr.cur.y - g.fl.height / 2).add(g.group.position).project(this._cam);
      pr.el.style.display = v.z < 1 ? "" : "none";
      if (v.z < 1) items.push({ sp: pr, x: ((v.x + 1) / 2) * w, y: ((1 - v.y) / 2) * h });
    }
    const isInteracting = !!this._isDragging;
    if (isInteracting) {
      this._dragFrame = (this._dragFrame || 0) + 1;
      if (this._links) this._links.style.visibility = "hidden";          // connectors would lag behind the moving points
      if (this._dragFrame % 4 !== 0) {
        for (const it of items) {
          it.sp.el.style.left = `${it.x}px`; it.sp.el.style.top = `${it.y}px`;
        }
        return;
      }
    } else {
      this._dragFrame = 0;
      if (this._links) this._links.style.visibility = "";
    }
    items.sort((a, b) => b.y - a.y);
    const placed = [];
    const hit = (r) => placed.some((p) => r.x < p.x + p.w && r.x + r.w > p.x && r.y < p.y + p.h && r.y + r.h > p.y);
    const lines = [];
    const topLimit = this._topBar || 54;
    if (allFloors) {
      const cols = { L: items.filter((it) => it.sp.badge), R: items.filter((it) => it.sp.always) };
      for (const [side, col] of Object.entries(cols)) {
        const STAIR_ORDER = [/頂樓/, /^四樓/, /三四樓/, /^三樓/, /二三樓/, /車庫/];
        const rank = (it) => side === "L" ? -Object.keys(this._cfg.floors).indexOf(it.sp.badge)
          : (((i) => (i < 0 ? 99 : i))(STAIR_ORDER.findIndex((re) => re.test(it.sp.d.name || ""))));
        col.sort((a, b) => rank(a) - rank(b) || a.y - b.y);
        const boxes = col.map((it) => {
          const sp = it.sp;
          if (!sp.tw) { sp.el.classList.remove("compact"); sp.tw = sp.tag.offsetWidth || 90; sp.th = sp.tag.offsetHeight || 36; }
          // V4.1.6: the cached width can be stale/too small (measured while hidden, or the 90px fallback) -> the right-hand tags (stair lights) stuck out past
          // the card edge. Re-measure every pass while the tag is visible, and never place a tag where it would be clipped.
          if (this._labels) { const ow = sp.tag.offsetWidth; if (ow >= 60) { sp.tw = ow; sp.th = sp.tag.offsetHeight || sp.th || 36; } }
          const compact = !this._labels;
          if (sp.el.classList.contains("compact") !== compact) sp.el.classList.toggle("compact", compact);
          // never let a tag be wider than its half of the card (long names get cut with an ellipsis instead of running off the edge)
          const maxTw = Math.max(80, w / 2 - 16);
          if (!compact && sp.tw > maxTw) { sp.tag.style.maxWidth = `${maxTw}px`; sp.tag.style.overflow = "hidden"; sp.tag.style.textOverflow = "ellipsis"; }
          else if (sp.tag.style.maxWidth) { sp.tag.style.maxWidth = ""; sp.tag.style.overflow = ""; sp.tag.style.textOverflow = ""; }
          return { it, tw: compact ? 36 : Math.min(sp.tw, maxTw), th: compact ? 36 : sp.th };
        });
        let y = topLimit;
        for (const b of boxes) { b.y = Math.max(y, b.it.y - b.th / 2); y = b.y + b.th + 6; }
        const over = y - 6 - (h - 8);
        if (over > 0) for (const b of boxes) b.y = Math.max(topLimit, b.y - over);
        for (const b of boxes) {
          const { it, tw, th } = b, sp = it.sp;
          const lx = side === "L" ? 8 : Math.max(8, w - tw - 12);
          placed.push({ x: lx - 3, y: b.y - 3, w: tw + 6, h: th + 6 });
          sp.el.style.left = `${it.x}px`; sp.el.style.top = `${it.y}px`;
          sp.tag.style.transform = `translate(${lx - it.x}px, ${b.y - it.y}px)`;
          const ly = b.y + th / 2, ex = side === "L" ? lx + tw : lx, mx = (it.x + ex) / 2;
          lines.push(`<polyline points="${it.x},${it.y} ${mx},${it.y} ${mx},${ly} ${ex},${ly}"/>`);
        }
      }
      for (let i = items.length - 1; i >= 0; i--) if (items[i].sp.badge || items[i].sp.always) items.splice(i, 1);
    }
    const estimateTagW = (sp) => {
      const n = (sp.nm?.textContent || "").length;
      const t = (sp.ty?.textContent || "").length;
      return Math.max(120, 48 + Math.max(n * 13, t * 10.5));
    };
    for (const it of items) {
      const sp = it.sp;
      const realW = !sp.el.classList.contains("compact") ? sp.tag.offsetWidth : 0;
      if (realW && realW >= 60) {
        sp.fullW = realW;
        sp.th = sp.tag.offsetHeight || 36;
      } else if (!sp.fullW) {
        sp.fullW = estimateTagW(sp);
        sp.th = 36;
      }
      sp.tw = sp.fullW;
      const tryPlace = (tw, th, levels) => {
        const step = tw + 12;
        for (const lvl of levels) for (const k of [0, 1, -1, 2, -2, 3, -3, 4, -4]) {
          const dy = lvl >= 0 ? 18 + lvl * (th + 8) : -(th + 14 + (-lvl - 1) * (th + 8));
          const dx = k * step;
          const r = { x: it.x + dx - tw / 2 - 4, y: it.y - dy - th - 4, w: tw + 8, h: th + 8 };
          if (r.x < 2 || r.x + r.w > w - 2 || r.y < topLimit || r.y + r.h > h - 8) continue;
          if (!hit(r)) return { dx, dy, r };
        }
        return null;
      };
      const labelsOn = this._labels;
      let best = labelsOn ? tryPlace(sp.tw, sp.th, [0, 1, 2, 3, 4, -1, -2]) : null;
      let compact = !best;
      if (!best) best = tryPlace(36, 36, [0, 1, 2, 3, 4, -1, -2]);
      if (!best) {
        const dy = -(36 + 10);
        best = { dx: 0, dy, r: { x: it.x - 18, y: it.y + 10, w: 36, h: 36 } };
        compact = true;
      }
      if (sp.el.classList.contains("compact") !== compact) sp.el.classList.toggle("compact", compact);
      const tw = compact ? 36 : sp.tw, th = compact ? 36 : sp.th;
      placed.push(best.r);
      sp.el.style.left = `${it.x}px`; sp.el.style.top = `${it.y}px`;
      sp.tag.style.transform = `translate(${best.dx - tw / 2}px, ${-best.dy - th}px)`;
      const ly = it.y - best.dy - th / 2;
      const pts = best.dx === 0 ? `${it.x},${it.y} ${it.x},${it.y - best.dy}`
        : `${it.x},${it.y} ${it.x},${ly} ${it.x + best.dx + (best.dx > 0 ? -tw / 2 : tw / 2)},${ly}`;
      lines.push(`<polyline points="${pts}"/>`);
    }
    if (this._links) this._links.innerHTML = lines.join("");
  }
}

const escHtml = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
function showAqaraAlarmModal(hass, origin) {
  const existing = document.getElementById("aqara-alarm-modal");
  if (existing) existing.remove();

  const h = hass || document.querySelector("home-assistant")?.hass || window.hass;
  const al = h?.states?.["alarm_control_panel.54ef44cf58f9_alarm"];
  const st = al?.state || "unknown";

  const AL = {
    disarmed: { text: "已解除 (Disarmed)", color: "#34C759", bg: "rgba(52,199,89,.18)", svg: "M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2m-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" },
    armed_home: { text: "在家警戒 (Armed Home)", color: "#0A84FF", bg: "rgba(10,132,255,.18)", svg: "M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-1 6h2v2h-2V7zm0 4h2v6h-2v-6z" },
    armed_away: { text: "離家警戒 (Armed Away)", color: "#0A84FF", bg: "rgba(10,132,255,.18)", svg: "M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-1 6h2v2h-2V7zm0 4h2v6h-2v-6z" },
    armed_night: { text: "夜間警戒 (Armed Night)", color: "#AF52DE", bg: "rgba(175,82,222,.18)", svg: "M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-1 6h2v2h-2V7zm0 4h2v6h-2v-6z" },
    triggered: { text: "🚨 警報觸發中！(Triggered)", color: "#FF453A", bg: "rgba(255,69,58,.25)", svg: "M12 2L1 21h22L12 2zm1 14h-2v-2h2v2zm0-4h-2V8h2v4z" },
    pending: { text: "倒數警戒中 (Pending)", color: "#FF9F0A", bg: "rgba(255,159,10,.18)", svg: "M12 2a10 10 0 1010 10A10 10 0 0012 2zm1 15h-2v-2h2zm0-4h-2V7h2z" },
    arming: { text: "啟動警戒中 (Arming)", color: "#FF9F0A", bg: "rgba(255,159,10,.18)", svg: "M12 2a10 10 0 1010 10A10 10 0 0012 2zm1 15h-2v-2h2zm0-4h-2V7h2z" }
  };
  const info = AL[st] || { text: st, color: "#8E8E93", bg: "rgba(142,142,147,.18)", svg: "M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" };

  const overlay = document.createElement("div");
  overlay.id = "aqara-alarm-modal";
  overlay.style.cssText = `
    position: fixed; inset: 0; z-index: 99999;
    background: rgba(0,0,0,0.65); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);
    display: flex; align-items: center; justify-content: center; padding: 20px;
    animation: aqaraFadeIn 0.2s ease-out;
  `;

  overlay.innerHTML = `
    <style>
      @keyframes aqaraFadeIn { from { opacity: 0; } to { opacity: 1; } }
      @keyframes aqaraPopUp { from { transform: scale(0.92); opacity: 0; } to { transform: scale(1); opacity: 1; } }
      .aqara-card {
        background: var(--card-background-color, #1c1c1e);
        border: 1px solid rgba(255,255,255,0.14);
        border-radius: 24px; width: 100%; max-width: 380px; padding: 24px 20px;
        box-shadow: 0 16px 40px rgba(0,0,0,0.55); color: var(--primary-text-color, #fff);
        font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif;
        box-sizing: border-box; animation: aqaraPopUp 0.25s cubic-bezier(0.16, 1, 0.3, 1);
      }
      .aqara-header { display: flex; align-items: center; gap: 14px; margin-bottom: 20px; }
      .aqara-icon {
        width: 44px; height: 44px; border-radius: 14px; background: ` + info.bg + `;
        color: ` + info.color + `; display: flex; align-items: center; justify-content: center;
        flex-shrink: 0;
      }
      .aqara-title { font-size: 19px; font-weight: 700; color: var(--primary-text-color, #fff); }
      .aqara-subtitle { font-size: 12px; color: var(--secondary-text-color, #8e8e93); margin-top: 2px; }
      .aqara-status-box {
        background: rgba(120,120,128,0.12); border-radius: 16px; padding: 14px 16px;
        margin-bottom: 20px; display: flex; align-items: center; justify-content: space-between;
      }
      .aqara-status-lbl { font-size: 14px; color: var(--secondary-text-color, #8e8e93); font-weight: 500; }
      .aqara-status-val { font-size: 15px; font-weight: 700; color: ` + info.color + `; }
      .aqara-btn {
        width: 100%; border: none; border-radius: 14px; padding: 14px;
        font-size: 15px; font-weight: 600; cursor: pointer; display: flex;
        align-items: center; justify-content: center; gap: 8px; margin-bottom: 10px;
        transition: transform 0.1s ease, filter 0.1s ease;
      }
      .aqara-btn:active { transform: scale(0.97); }
      .aqara-btn-danger {
        background: #FF453A; color: #fff;
        box-shadow: 0 4px 14px rgba(255,69,58,0.35);
      }
      .aqara-btn-primary {
        background: rgba(10,132,255,0.18); color: #0A84FF; border: 1px solid rgba(10,132,255,0.3);
      }
      .aqara-btn-secondary {
        background: rgba(120,120,128,0.16); color: var(--primary-text-color, #fff);
      }
    </style>
    <div class="aqara-card" onclick="event.stopPropagation()">
      <div class="aqara-header">
        <div class="aqara-icon">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
            <path d="` + info.svg + `"/>
          </svg>
        </div>
        <div>
          <div class="aqara-title">保全系統</div>
          <div class="aqara-subtitle">網關警報控制</div>
        </div>
      </div>

      <div class="aqara-status-box">
        <span class="aqara-status-lbl">目前狀況</span>
        <span class="aqara-status-val">` + escHtml(info.text) + `</span>
      </div>

      <button class="aqara-btn aqara-btn-danger" id="aqara-disarm-btn">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
          <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2zm-2 1H8v-6c0-2.48 1.51-4.5 4-4.5s4 2.02 4 4.5v6z"/>
        </svg>
        解除網關警報
      </button>

      <button class="aqara-btn aqara-btn-primary" id="aqara-nav-gw-btn">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
          <path d="M4 1h16a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1zm0 8h16a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1zm0 8h16a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1zM6 3v2h2V3H6zm0 8v2h2v-2H6zm0 8v2h2v-2H6z"/>
        </svg>
        查看多功能網關2卡片
      </button>

      <button class="aqara-btn aqara-btn-secondary" id="aqara-close-btn" style="margin-top: 4px; margin-bottom: 0;">
        關閉
      </button>
    </div>
  `;

  overlay.onclick = () => overlay.remove();
  overlay.querySelector("#aqara-close-btn").onclick = () => overlay.remove();

  const disarmBtn = overlay.querySelector("#aqara-disarm-btn");
  disarmBtn.onclick = () => {
    disarmBtn.disabled = true;
    disarmBtn.innerHTML = `已發送解除指令`;
    disarmBtn.style.background = "#34C759";
    try {
      h.callService("input_boolean", "turn_on", { entity_id: "input_boolean.jie_chu_wang_guan_jing_bao" });
    } catch (err) {
      console.error(err);
    }
    setTimeout(() => overlay.remove(), 1200);
  };

  const navBtn = overlay.querySelector("#aqara-nav-gw-btn");
  navBtn.onclick = () => {
    overlay.remove();
    setTimeout(() => {
      const entityId = "alarm_control_panel.54ef44cf58f9_alarm";
      const ev = new CustomEvent("hass-more-info", {
        bubbles: true,
        cancelable: false,
        composed: true,
        detail: { entityId: entityId, entity_id: entityId }
      });
      if (origin?.isConnected) { origin.dispatchEvent(ev); return; }      // composed event from inside the dashboard reaches HA's more-info handler once
      const targets = [
        document.querySelector("home-assistant"),
        document.querySelector("home-assistant")?.shadowRoot?.querySelector("home-assistant-main"),
        document.querySelector("floorplan-v4-3d"),
        document.querySelector("floorplan-v4-card"),
        document.querySelector("floorplan-v4-sidebar"),
        document.querySelector("hui-view"),
        document.body,
        window,
        document
      ];
      for (const t of targets) {
        if (t && typeof t.dispatchEvent === "function") {
          try { t.dispatchEvent(ev); } catch (_) {}
        }
      }
    }, 40);
  };

  document.body.appendChild(overlay);
}

if (!window._aqaraAlarmListenerAdded) {
  window._aqaraAlarmListenerAdded = true;
  window.addEventListener("ll-custom", (e) => {
    if (e.detail?.aqara_alarm) {
      const h = document.querySelector("home-assistant")?.hass || window.hass;
      showAqaraAlarmModal(h);
    }
  });
  window.showAqaraAlarmModal = showAqaraAlarmModal;
}

class FloorplanV4Sidebar extends HTMLElement {
  constructor() { super(); this.attachShadow({ mode: "open" }); }
  setConfig(cfg) {
    this._cfg = cfg;
    this._floor = getFloor({ floors: Object.fromEntries((cfg.floors || ["1F", "2F", "3F", "4F", "5F"]).map((f) => [f, 1])), default: cfg.default || "2F" });
    const floors = [...(cfg.floors || ["1F", "2F", "3F", "4F", "5F"]), "全棟"];
    this.shadowRoot.innerHTML = `
      <style>
        :host { display:block; }
        .box { background:var(--card-background-color,#1c1c1e); border-radius:16px; padding:10px; box-sizing:border-box;
               height:calc(100vh - 88px); height:${cfg.height || "calc(100dvh - 88px)"}; display:flex; flex-direction:column;
               overflow-y:auto; overflow-x:hidden; scrollbar-width:none; }
        .box::-webkit-scrollbar { display:none; }
        /* UI4.0：橫放側欄有多餘高度時，不是加大間距，而是把天氣、保全列、攝影機／樓層按鈕、成員列加高（間距維持原樣）；
           內容超過高度時仍可捲動；手機版 compact 不套用 */
        /* 大螢幕：整個側欄內容依欄寬／高度等比例放大（--z，由 _fit 依側欄寬高算出，1～1.6 倍），字、按鈕一起變大；不再把按鈕拉得很高 */
        .box:not(.compact) > * { zoom:var(--z, 1); }
        /* 放大後如果還有多餘高度，卡片與按鈕再適度加高（每個都有上限，不會拉成很高的長條），剩下的才留白 */
        .box:not(.compact) > .wx, .box:not(.compact) > .aq.show { flex:1 1 auto; max-height:120px; }
        .box:not(.compact) > .sec { flex:2.2 1 auto; }
        .box:not(.compact) .sec .row2 { flex:1 1 auto; max-height:64px; }
        .box:not(.compact) .sec .cams button { min-height:40px; }
        .box:not(.compact) > .nav { flex:0 0 auto; grid-auto-rows:minmax(40px, auto); }
        .box:not(.compact) > .ppl { flex:1.2 1 auto; align-content:space-evenly; }
        .top { display:flex; align-items:baseline; gap:8px; }
        .time { font:300 32px sans-serif; color:var(--primary-text-color); letter-spacing:.5px; }
        .time .s { opacity:.34; letter-spacing:0; margin-left:1px; font-variant-numeric:tabular-nums; font-size:.78em; }
        .hrow { display:flex; align-items:center; gap:8px; } .row2 .led { display:none; } .compact .row2 .led { display:block; }
        .led { flex:1; min-width:24px; height:4px; border-radius:2px; background:#8e8e93; opacity:.5; transition:background .4s; }
        .led.blink { opacity:1; animation:ledblink 1s infinite ease-in-out; }
        @keyframes ledblink { 0%,100% { opacity:1; box-shadow:0 0 6px 1px var(--c); } 50% { opacity:.25; box-shadow:none; } }
        .cams { display:grid; grid-template-columns:1fr 1fr; gap:4px; }
        .cams button { display:flex; align-items:center; justify-content:center; gap:5px; border:0; border-radius:8px; padding:6px 4px;
                       background:rgba(79,195,247,.2); color:#1f9bd6; font:700 12px sans-serif; cursor:pointer; --mdc-icon-size:18px; }
        .cams button:active { background:rgba(79,195,247,.34); }   /* V4.2.3：不用 filter／scale（Safari 偶爾殘留合成圖層，字變淡） */
        .compact.box { height:auto; padding:8px 10px 10px; display:grid; grid-template-columns:minmax(0,1fr) auto; align-items:center; gap:6px 8px; }
        .compact.box.hasaq { grid-template-columns:minmax(0,1fr) auto auto; }
        .compact .top, .compact .date { grid-column:1; } .compact .top { flex-wrap:nowrap; gap:4px; }
        .compact .time { font-size:26px; } .compact .date { margin:0; font-size:11.5px; white-space:normal; min-width:0; }
        /* 手機版：節日名稱很長（例如「臺灣光復暨金門古寧頭大捷紀念日（補假）」）時在自己這一欄內換行，不要把右邊的天氣擠掉 */
        .compact .dtag { white-space:normal; margin-left:0; max-width:100%; line-height:1.35; padding:2px 8px; word-break:break-all; }
        .compact .date > span:first-child { margin-right:6px; }
        .compact .wx { grid-column:2; grid-row:1 / span 2; padding:5px 8px; align-self:stretch; gap:6px; --mdc-icon-size:24px; }
        .compact .wx .t { font-size:20px; } .compact .wx .c { font-size:10.5px; }
        .compact .aq { grid-column:3; grid-row:1 / span 2; align-self:stretch; flex-direction:row; justify-content:flex-start; align-items:center; text-align:left; gap:5px; padding:5px 8px; margin:0; --mdc-icon-size:24px; }
        .compact .aq .aqi-ic.d, .compact .aq .dsk { display:none; } .compact .aq .mob { display:flex; flex-direction:column; align-items:center; text-align:center; }
        .compact .aq .aqi-ic.m { display:block; width:22px; height:22px; }
        .compact .aq .mob .t { font:300 20px sans-serif; color:var(--primary-text-color); line-height:1; }
        .compact .aq .mob .c { font:700 11px sans-serif; color:var(--c); margin-top:3px; white-space:nowrap; }
        .compact .h, .compact .nav, .compact .ppl { display:none; }
        /* V4.2.6：手機版保全狀態格平均排一列，攝影機按鈕另起一列、平分寬度（狀態格變多時攝影機不會被擠到兩列） */
        .compact .sec { grid-column:1 / -1; display:flex; flex-direction:row; flex-wrap:wrap; gap:5px; }
        .compact .sec > .row2 { flex:1 1 60px; min-width:0; }
        .compact .cams { flex:1 1 100%; display:flex; gap:5px; }
        .compact .row2, .compact .cams button { flex-direction:column; justify-content:center; gap:2px; padding:6px 2px; text-align:center; min-height:48px; --mdc-icon-size:20px; border-radius:10px; }
        .compact .cams button { flex:1 1 0; flex-direction:row; gap:6px; min-height:40px; font-size:13px; }
        .compact .row2 .n { display:none; } .compact .row2 .v { font-size:10.5px; }
        .compact .row2 .led { flex:none; width:20px; }
        .date { font:12px sans-serif; color:var(--secondary-text-color); margin:0 0 5px; display:flex; flex-wrap:wrap; align-items:center; gap:3px 0; }
        .dtag { display:inline-block; margin-left:8px; padding:1px 8px; border-radius:9px; font:600 12px sans-serif; line-height:1.5;
                color:var(--primary-text-color); background:rgba(120,120,128,.14); }
        .dtag.red { color:#e53935; background:rgba(229,57,53,.12); }
        .dtag, .ntag { cursor:pointer; }
        .dtag:not(.full) { max-width:100%; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
        .dtag.full { white-space:normal; line-height:1.35; }
        .narrow .top.dayfull { flex-wrap:wrap; } .narrow .ntag.full { white-space:normal; flex:1 1 100%; line-height:1.35; }
        .ntag { display:none; } .narrow .ntag { display:inline-block; margin:0; padding:1px 6px; font-size:11px; align-self:center; flex:none; white-space:nowrap; }
        /* narrow sidebar (e.g. iPad mini landscape): day tag stays to the right of the clock, seconds a little smaller; if it still does not fit
           _fit() steps the clock / tag down (fit1, fit2) until everything is visible on one line */
        .narrow .top { flex-wrap:nowrap; gap:6px; } .narrow .time { white-space:nowrap; font-size:24px; } .narrow .time .s { font-size:.74em; }
        .narrow.fit1 .time { font-size:22px; } .narrow.fit1 .ntag { font-size:10px; padding:1px 5px; }
        .narrow.fit2 .time { font-size:19px; } .narrow.fit2 .time .s { font-size:.66em; } .narrow.fit2 .ntag { font-size:9px; padding:1px 4px; }
        .narrow.fit3 .time { font-size:16px; letter-spacing:0; } .narrow.fit3 .top { gap:4px; }
        .nav { display:grid; grid-template-columns:repeat(3,1fr); gap:4px; margin-top:6px; }
        .nav button { border:0; border-radius:8px; padding:6px 2px; background:rgba(120,120,128,.14);
                      color:var(--primary-text-color); font:600 12.5px sans-serif; cursor:pointer; }
        .nav button.on { background:rgba(255,185,0,.2); color:#FFB900; }
        .h { font:11.5px sans-serif; color:var(--secondary-text-color); margin:6px 4px 3px; }
        .narrow .box { padding:6px; }
        .narrow .date { display:none; }
        .narrow .wx { padding:5px 6px; gap:6px; --mdc-icon-size:22px; }
        .narrow .wx .t { font-size:18px; } .narrow .wx .c { font-size:10px; margin-top:1px; }
        .narrow .h { margin:4px 2px 2px; font-size:10.5px; }
        .narrow .row2 { padding:4px 6px; gap:5px; --mdc-icon-size:16px; } .narrow .row2 .n { font-size:11.5px; } .narrow .row2 .v { font-size:10px; }
        .narrow .cams button { padding:5px 3px; font-size:11px; }
        .narrow .nav { gap:3px; margin-top:4px; } .narrow .nav button { padding:5px 1px; font-size:11.5px; border-radius:6px; }
        .narrow .ppl { grid-template-columns:1fr 1fr; gap:1px 3px; }
        .narrow .ppl .row { padding:1px 1px; gap:4px; }
        .narrow .ppl .av { width:22px; height:22px; font-size:10px; }
        .narrow .ppl .nm { font-size:11.5px; }
        .narrow .ppl .lc { font-size:10px; }
        .wx { display:flex; align-items:center; gap:8px; padding:6px 9px; border-radius:12px; background:rgba(79,195,247,.1);
              cursor:pointer; --mdc-icon-size:26px; color:#ffd36b; }
        .wx .t { font:300 22px sans-serif; color:var(--primary-text-color); line-height:1; }
        .wx .c { font:11.5px sans-serif; color:var(--secondary-text-color); margin-top:3px; }
        .wx .uv { font:600 10.5px sans-serif; margin-top:2px; display:none; } .wx .uv.show { display:block; }
        /* V4.1.6: outdoor air quality (sensor.outdoor_air_quality, Taiwan PM2.5 bands) – under the weather on desktop, beside it on the phone (.compact) */
        .aq { display:none; align-items:center; gap:8px; padding:5px 9px; margin-top:4px; border-radius:12px; cursor:pointer; --mdc-icon-size:24px; color:var(--c,#43a047);
              background:color-mix(in srgb, var(--c,#43a047) 16%, transparent); }
        .aq.show { display:flex; }
        .aq .t { font:600 16px sans-serif; color:var(--c,#43a047); line-height:1; }
        .aq .mob { display:none; } .aq .aqi-ic.m { display:none; } .aq .aqi-ic { flex:none; color:var(--c,#43a047); } .aq .c .n { color:var(--primary-text-color); font-weight:600; }
        .aq .dsk .t .v { font:600 12px sans-serif; color:var(--primary-text-color); margin-left:5px; opacity:.85; }
        .aq .dsk .pmr { font:11px sans-serif; color:var(--secondary-text-color); margin-top:3px; display:flex; flex-wrap:wrap; gap:2px 7px; }
        .aq .dsk .pmr b { font-weight:600; } .aq .dsk .pmr .o b { color:#fb8c00; } .aq .dsk .pmr .r b { color:#e53935; font-weight:700; }
        .aq .c { font:11.5px sans-serif; color:var(--secondary-text-color); margin-top:3px; }
        .narrow .aq { padding:4px 6px; gap:6px; --mdc-icon-size:20px; margin-top:4px; } .narrow .aq .t { font-size:14px; } .narrow .aq .c { font-size:10px; margin-top:1px; }
        .narrow .aq .aqi-ic.d { width:20px; height:20px; } .narrow .aq .dsk .t { font-size:14px; } .narrow .aq .dsk .t .v { font-size:10.5px; margin-left:3px; }
        .narrow .aq .dsk .pmr { font-size:9.5px; gap:0 4px; flex-wrap:nowrap; white-space:nowrap; margin-top:2px; }
        .narrow .wx .uv { margin-top:1px; font-size:9.5px; }
        .sec { display:flex; flex-direction:column; gap:4px; }
        .box > * { flex-shrink:0; }
        .box > .ppl { flex-shrink:0; min-height:fit-content; }
        .row2 { display:flex; align-items:center; gap:8px; padding:5px 8px; border-radius:8px; cursor:pointer;
                background:rgba(120,120,128,.14); --mdc-icon-size:18px; }
        .row2 .n { flex:1; font:600 12.5px sans-serif; color:var(--primary-text-color); }
        .row2 .v { font:600 11.5px sans-serif; color:var(--secondary-text-color); }
        .row2.ok ha-icon { color:#43a047; } .row2.warn ha-icon { color:#FFB900; } .row2.bad { background:rgba(229,57,53,.25); }
        .row2.bad ha-icon { color:#e53935; }
        .row2.open ha-icon { color:#1e88e5; }
        .row2.flash ha-icon { animation:secflash .7s steps(1, end) infinite; }
        @keyframes secflash { 0% { color:var(--c1); } 50% { color:var(--c2); } }
        .ppl { display:grid; grid-template-columns:1fr 1fr; gap:2px 6px; align-content:start; }
        .ppl .row { padding:2px 2px; gap:6px; } .ppl .av { width:26px; height:26px; font-size:11.5px; }
        .ppl .nm { font-size:12.5px; } .ppl .lc { font-size:11px; }
        ${PEOPLE_CSS}
      </style>
      <div class="box ${cfg.compact ? "compact" : ""}"><div class="top"><div class="time"></div><span class="dtag ntag"></span></div><div class="date"></div>
        <div class="wx"></div><div class="aq"></div>
        <div class="h hrow">保全狀態<span class="led"></span></div><div class="sec"></div>
        <div class="nav">${floors.map((f) => `<button data-f="${f}">${f === "全棟" ? "全棟" : f}</button>`).join("")}</div>
        <div class="h">在家成員</div><div class="ppl"></div></div>`;
    this.shadowRoot.querySelector(".nav").addEventListener("click", (e) => {
      const f = e.target.closest("button")?.dataset.f;
      if (f) { this._floor = f; setFloor(f); this._mark(); }
    });
    this._mark();
    this._clock();
  }
  set hass(h) {
    this._hass = h;
    this._updFn?.();                                          // day label (sensor.tw_day_label) may have just changed
    // V4.2.3：側欄各區塊只在內容真的變了才重畫（原本每次 HA 狀態更新都整塊重建，偶爾在 Safari／HA App 留下重畫一半的淡色殘影）
    const put = (el, html) => { if (el && el._h !== html) { el.innerHTML = html; el._h = html; } };
    const host = this.shadowRoot.querySelector(".ppl");
    if (host) put(host, peopleHtml(h, this._cfg.people || DEFAULT_PEOPLE));
    const root = this.shadowRoot;
    const wxId = this._cfg.weather || "weather.homeweather_zhu_nan_zhen";
    const wx = h.states[wxId];
    const WX = { sunny: ["mdi:weather-sunny", "晴"], "clear-night": ["mdi:weather-night", "晴朗夜"], cloudy: ["mdi:weather-cloudy", "多雲"],
      partlycloudy: ["mdi:weather-partly-cloudy", "晴時多雲"], rainy: ["mdi:weather-rainy", "雨"], pouring: ["mdi:weather-pouring", "大雨"],
      "lightning-rainy": ["mdi:weather-lightning-rainy", "雷雨"], lightning: ["mdi:weather-lightning", "雷"], fog: ["mdi:weather-fog", "霧"],
      windy: ["mdi:weather-windy", "強風"], snowy: ["mdi:weather-snowy", "雪"] };
    const box = root.querySelector(".wx");
    if (box && wx) {
      const [ic, txt] = WX[wx.state] || ["mdi:weather-partly-cloudy", wx.state];
      const a = wx.attributes;
      const uvS = h.states[this._cfg.uv || "sensor.outdoor_uv_index"];
      const uvN = parseFloat(uvS?.state);
      const UVC = (u) => (u < 3 ? ["#43a047", "低量"] : u < 6 ? ["#f9a825", "中量"] : u < 8 ? ["#fb8c00", "高量"] : u < 11 ? ["#e53935", "過量"] : ["#8e24aa", "危險"]);
      const [uvCol, uvTxt] = isNaN(uvN) ? ["", ""] : UVC(uvN);
      put(box, `<ha-icon icon="${ic}"></ha-icon><div><div class="t">${a.temperature ?? "--"}°</div>
        <div class="c">${txt} · 濕度 ${a.humidity ?? "--"}%</div>
        <div class="uv ${isNaN(uvN) ? "" : "show"}" style="color:${uvCol}">紫外線 ${isNaN(uvN) ? "" : uvN.toFixed(1)} ${uvTxt}</div></div>`);
      box.onclick = () => this._more(wxId);
    }
    const aqEl = root.querySelector(".aq");
    if (aqEl) {
      const aqId = this._cfg.air || "sensor.outdoor_air_quality";
      const aq = h.states[aqId];
      const AQ = { 1: ["#43a047", "良好"], 2: ["#f9a825", "普通"], 3: ["#fb8c00", "敏感"], 4: ["#e53935", "不健康"], 5: ["#8e24aa", "很不健康"], 6: ["#7b1f3a", "危害"] };
      const ok = aq && !["unknown", "unavailable", ""].includes(aq.state);
      aqEl.classList.toggle("show", !!ok);
      root.querySelector(".box")?.classList.toggle("hasaq", !!ok);
      if (ok) {
        const lv = parseInt(aq.attributes.level, 10) || 2;
        const [col, short] = AQ[lv] || AQ[2];
        const pm = parseFloat(aq.attributes.pm25);
        aqEl.style.setProperty("--c", col);
        const aqi = parseFloat(aq.attributes.aqi);
        const aqn = isNaN(aqi) ? "--" : Math.round(aqi);
        // outdoor particulates on one line (PM2.5, and PM10 only when the source has it): orange when elevated, red when abnormal
        const pmCell = (lab, v, o, r) => {
          const n = parseFloat(v);
          if (isNaN(n)) return "";
          return `<span class="${n > r ? "r" : n > o ? "o" : ""}">${lab} <b>${Math.round(n)}</b></span>`;
        };
        const pmRow = [pmCell("PM2.5", aq.attributes.pm25, 15, 35), pmCell("PM10", aq.attributes.pm10, 54, 125)].join("");
        put(aqEl, `${aqiSvg("d", 30)}<div class="dsk"><div class="t">${short}<span class="v">AQI ${aqn}</span></div><div class="pmr">${pmRow}</div></div>`
          + `${aqiSvg("m", 26)}<div class="mob"><div class="t">${aqn}</div><div class="c">${short}</div></div>`);
        aqEl.title = `戶外空氣品質：${aq.state}（${aq.attributes.source || ""}　AQI ${isNaN(aqi) ? "--" : Math.round(aqi)}　PM2.5 ${isNaN(pm) ? "--" : pm}　PM10 ${aq.attributes.pm10 ?? "--"}）`;
        aqEl.onclick = () => this._more(aqId);
      }
    }
    const sec = root.querySelector(".sec");
    if (sec) {
      // V4.2.8 圖示顏色統一：綠＝正常（警戒中、上鎖、關閉）、藍＝打開／解除、紅＝異常（警報、故障、離線）
      const AL = { disarmed: ["已解除", "open"], armed_home: ["在家警戒", "ok"], armed_away: ["離家警戒", "ok"], armed_night: ["夜間警戒", "ok"],
        armed_vacation: ["度假警戒", "ok"], arming: ["啟動中", "open"], pending: ["倒數中", "bad"], triggered: ["警報中！", "bad"] };
      const BAD_ST = ["unavailable", "unknown"];
      const rows = [];
      const al = h.states[this._cfg.alarm || "alarm_control_panel.54ef44cf58f9_alarm"];
      if (al) { const [t, c] = AL[al.state] || [al.state, "bad"]; rows.push([al.entity_id, "mdi:shield-home", "保全系統", t, c, "led"]); }
      // V4.2.6：五樓保全（sensor.wu_lou_bao_quan_status）放在保全系統下面；警報中／嚴重故障時圖示紅色閃爍
      const f5 = h.states[this._cfg.security_5f || SEC_ENTITY];
      if (f5) {
        const code = f5.attributes.code || "";
        const abnormal = code.startsWith("alarm") || code === "fault" || code === "critical" || BAD_ST.includes(f5.state);
        const cls = abnormal ? "bad" : code === "manual" || code === "auto" ? "ok" : "open";
        const flash = code.startsWith("alarm") || code === "critical" ? ["#e53935", "#ff8a80"] : null;
        rows.push([f5.entity_id, f5.attributes.icon || "mdi:shield-home", "五樓保全", f5.state, cls, "", flash]);
      }
      for (const [id, icon, name] of this._cfg.security || [["input_boolean.er_lou_men_suo_tong_bu_kai_guan", "mdi:lock", "二樓門鎖"],
        ["cover.garage", "mdi:garage-variant", "車庫鐵門"], ["input_boolean.5f_security_temp_disable", "mdi:shield-off", "五樓保全暫解"]]) {
        const st = h.states[id];
        if (!st) continue;
        const isDoor = id === "input_boolean.er_lou_men_suo_tong_bu_kai_guan";
        const txt = isDoor ? (st.state === "on" ? "已開鎖" : "已上鎖")
          : { locked: "已上鎖", unlocked: "未上鎖", open: "開啟", closed: "關閉", opening: "開啟中", closing: "關閉中", on: "啟用", off: "未啟用" }[st.state] || st.state;
        const cls = BAD_ST.includes(st.state) || st.state === "jammed" ? "bad"
          : isDoor ? (st.state === "on" ? "open" : "ok")
          : ["unlocked", "open", "opening", "closing", "unlocking", "locking", "on"].includes(st.state) ? "open" : "ok";
        rows.push([id, isDoor ? (st.state === "on" ? "mdi:lock-open-variant" : "mdi:lock") : st.state === "unlocked" ? "mdi:lock-open-variant" : icon, name, txt, cls]);
        if (id === "cover.garage") rows.push(["", "", "", "", "", "cams"]);               // camera buttons right under the garage door
      }
      // the status line follows the router LED (ambient scene colour, flashing while a notification light is running)
      const led = h.states[this._cfg.led || "light.u6_mesh_1f_led"], rgb = led?.attributes?.rgb_color;
      const ledCol = led?.state === "on" && rgb ? `rgb(${rgb.join(",")})` : "#8e8e93";
      const blink = h.states["input_boolean.mood_alert_active"]?.state === "on";
      const cams = this._cfg.cameras || [["camera.g6_instant_high_resolution_channel", "1F"], ["camera.wu_lou_she_ying_ji_high", "5F"]];
      const hl = root.querySelector(".hrow .led");
      if (hl) { hl.style.background = ledCol; hl.style.setProperty("--c", ledCol); hl.classList.toggle("blink", blink); }
      put(sec, rows.map(([id, ic, n, v, c, x, pal]) => x === "cams"
        ? `<div class="cams">${cams.map(([cid, fl]) => `<button data-cam="${cid}"><ha-icon icon="mdi:cctv"></ha-icon>${fl}</button>`).join("")}</div>`
        : `<div class="row2 ${c}${pal && pal[1] ? " flash" : ""}" data-id="${id}"${pal ? ` style="--c1:${pal[0]};--c2:${pal[1] || pal[0]}"` : ""}><ha-icon icon="${ic}"${pal ? ` style="color:${pal[0]}"` : ""}></ha-icon>
        <span class="n">${n}</span>${x === "led" ? `<span class="led ${blink ? "blink" : ""}" style="background:${ledCol};--c:${ledCol}"></span>` : ""}<span class="v">${v}</span></div>`).join(""));
      sec.onclick = (e) => {
        const cam = e.target.closest("[data-cam]");
        if (cam) return this._more(cam.dataset.cam);
        const r = e.target.closest(".row2");
        if (!r) return;
        if (r.dataset.id === "alarm_control_panel.54ef44cf58f9_alarm" || r.dataset.id?.startsWith("alarm_control_panel.")) {
          showAqaraAlarmModal(this._hass, this);
          return;
        }
        this._more(r.dataset.id);
      };
    }
  }
  _more(entityId) {
    if (!entityId) return;
    this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId, entity_id: entityId } }));
  }
  _mark() {
    this.shadowRoot.querySelectorAll(".nav button").forEach((b) => b.classList.toggle("on", b.dataset.f === this._floor));
  }
  // today's day type for the date line: 節日／週末 in red, 工作日／補班日 in the normal text colour.
  // Source = sensor.tw_day_label (V4.1.5 package v41_day_label: government holiday names from calendar.tai_wan + Workday day type);
  // falls back to plain Sat/Sun when the sensor is missing or still showing yesterday.
  _dayInfo(n) {
    const ymd = `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}-${String(n.getDate()).padStart(2, "0")}`;
    const s = this._hass?.states?.[this._cfg?.day_label || "sensor.tw_day_label"];
    if (s && s.attributes?.date === ymd && !["unavailable", "unknown", ""].includes(s.state)) {
      const k = s.attributes.kind;
      return { text: this._dayShort(s.state), full: s.state, red: k === "holiday" || k === "weekend" };
    }
    const we = n.getDay() === 0 || n.getDay() === 6;
    return { text: we ? "週末" : "工作日", full: we ? "週末" : "工作日", red: we };
  }
  // 節日名稱太長會把版面撐壞（例如「臺灣光復暨金門古寧頭大捷紀念日（補假）」）：常見的長名稱換成通用簡稱，
  // 其他超過 8 個字的截短加「…」；點一下標籤會展開完整名稱（8 秒後自動收回）
  _dayShort(text) {
    const MAP = [[/[臺台]灣光復暨金門古寧頭大捷紀念日/, "台灣光復節"], [/中華民國開國紀念日/, "元旦"]];
    return String(text).split("・").map((seg) => {
      const m = seg.match(/^(.*?)(（[^）]*）)?$/);
      let base = (m ? m[1] : seg).trim();
      const suf = m && m[2] ? m[2] : "";
      for (const [re, s] of MAP) if (re.test(base)) { base = s; break; }
      if ([...base].length > 8) base = [...base].slice(0, 7).join("") + "…";
      return base + suf;
    }).join("・");
  }
  _toggleDay() {
    this._dayFull = !this._dayFull;
    clearTimeout(this._dayT);
    if (this._dayFull) this._dayT = setTimeout(() => { this._dayFull = false; this._updFn?.(); }, 8000);
    this._updFn?.();
  }
  // narrow layout: make the clock + day tag fit on one line (try normal, then fit1, then fit2)
  _fit() {
    const box = this.shadowRoot.querySelector(".box"), top = this.shadowRoot.querySelector(".top");
    if (!box || !top) return;
    box.classList.remove("fit1", "fit2", "fit3");
    if (!box.classList.contains("narrow")) return;
    const over = () => top.scrollWidth > top.clientWidth + 1;
    for (const c of ["fit1", "fit2", "fit3"]) { if (!over()) break; box.classList.add(c); }
  }
  _clock() {
    const t = this.shadowRoot.querySelector(".time"), d = this.shadowRoot.querySelector(".date"), nt = this.shadowRoot.querySelector(".ntag");
    const esc = (x) => String(x).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    const upd = () => {
      if (document.hidden) return;
      const n = new Date();
      const hm = n.toLocaleTimeString("zh-TW", { hour: "2-digit", minute: "2-digit", hour12: false });
      const html = `${hm}<span class="s">:${String(n.getSeconds()).padStart(2, "0")}</span>`;
      if (t.innerHTML !== html) t.innerHTML = html;
      const ds = n.toLocaleDateString("zh-TW", { month: "long", day: "numeric", weekday: "long" });
      const di = this._dayInfo(n);
      const shown = this._dayFull ? di.full : di.text;
      const dhtml = `<span>${esc(ds)}</span><span class="dtag${di.red ? " red" : ""}${this._dayFull ? " full" : ""}" title="${esc(di.full)}">${esc(shown)}</span>`;
      if (d.dataset.h !== dhtml) { d.innerHTML = dhtml; d.dataset.h = dhtml; }
      const topEl = this.shadowRoot.querySelector(".top");
      if (topEl) topEl.classList.toggle("dayfull", !!this._dayFull);
      if (nt && (nt.textContent !== shown || nt.classList.contains("red") !== di.red || nt.classList.contains("full") !== !!this._dayFull)) { nt.textContent = shown; nt.title = di.full; nt.classList.toggle("red", di.red); nt.classList.toggle("full", !!this._dayFull); this._fit(); }
      if (n.getSeconds() === 0) this._fit();                                // re-check once a minute (digit widths change)
    };
    this._updFn = upd;
    if (!this._dayBound) {                                                  // 點一下節日標籤：展開／收回完整名稱
      this._dayBound = true;
      d.addEventListener("click", (e) => { if (e.target.closest?.(".dtag")) this._toggleDay(); });
      if (nt) nt.addEventListener("click", () => this._toggleDay());
    }
    upd();
    clearInterval(this._iv);
    clearTimeout(this._ivAlign);
    // tick on the second boundary
    this._ivAlign = setTimeout(() => { upd(); this._iv = setInterval(upd, 1000); }, 1000 - (Date.now() % 1000) + 20);
  }
  connectedCallback() {
    this._evt = (e) => { this._floor = e.detail; this._mark(); };
    window.addEventListener(EVT, this._evt);
    if (this.shadowRoot.querySelector(".time")) this._clock();          // HA detaches cards on view switch: restart the clock
    this._vis = () => { if (!document.hidden) this._clock(); };
    document.addEventListener("visibilitychange", this._vis);
    this._ro = new ResizeObserver(() => {
      const bx = this.shadowRoot.querySelector(".box");
      if (bx && !bx.classList.contains("compact")) {
        // 內容原本約 290px 寬、600px 高；欄寬／高度更大時等比例放大（最多 1.6 倍），窄欄不縮小
        const z0 = this.clientHeight < 720 ? 1 : Math.max(1, Math.min(1.6, this.clientWidth / 290, this.clientHeight / 520));
        // 放大時字再大一點（×1.12），按鈕高度不跟著拉高
        const z = z0 > 1.001 ? Math.min(1.8, z0 * 1.12) : 1;
        bx.style.setProperty("--z", z.toFixed(3));
      }
      // 窄欄（< 250px）或高度不夠放完整內容（< 720px，例如 iPad mini 橫放）都用緊湊版，才不會被切掉
      bx?.classList.toggle("narrow", this.clientWidth < 250 || (this.clientHeight > 0 && this.clientHeight < 720)); this._fit();
    });
    this._ro.observe(this);
  }
  disconnectedCallback() {
    window.removeEventListener(EVT, this._evt); clearInterval(this._iv); this._ro?.disconnect();
    document.removeEventListener("visibilitychange", this._vis);
  }
  getCardSize() { return 6; }
}

if (!customElements.get("floorplan-v4-3d")) {
  customElements.define("floorplan-v4-3d", FloorplanV43D);
  customElements.define("floorplan-v4-sidebar", FloorplanV4Sidebar);
  customElements.define("floorplan-v4-people", FloorplanV4People);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: "floorplan-v4-3d", name: "Floorplan V4 3D" });
  window.customCards.push({ type: "floorplan-v4-sidebar", name: "Floorplan V4 sidebar" });
}
