# DESIGN.md — 冬富士線案內（Winter Fuji Wayfinding × 旅誌明體混排）

本文件為 **2027 日本關東 10天9夜家族旅行助理 PWA** 的視覺與互動設計單一權威來源（Single Source of Truth）。所有 Token 定義對應至 [`style.css`](style.css)（`:root` 與 `html[data-theme="dark"]`／`html[data-region]`），離線零建置環境下直接生效。

---

## 1. 產品定位與 Visitor Mode

- **Visitor Mode：`Operate`**（跨世代同行操作型工具：我與同輩高頻查詢為主，長輩偶爾開啟看當日行程、司機卡與大字體）。
- **核心命題（Thesis）：冬富士線案內（Winter Fuji Wayfinding）**
  - 揚棄深海藍重漸層頂欄、方框疊方框卡片、雙行行動版工具列與全站過度加粗字體。
  - 以冬日富士晴雪冷白底（`#F2F5F9`）與冬富士靛青（`#1D4270`）作為冷靜穩定的鐵道案內骨架，搭配 6 區實景建築剪影與選擇性「旅誌明體混排」，兼顧 JR 時刻表般的結構紀律與家族年節旅行的人文溫度。

---

## 2. 三層色彩架構（3-Layer Color Architecture）

### Layer 1：全站常駐冬富士基底（75–80% 視覺權重）

所有介面結構、文字對比與互動主控鈕一律使用 Layer 1，確保不因地區色切換而產生刺眼視覺疲勞或對比不足。

| 語意角色 | CSS Token | 冬雪淺色 Light | 冬花火深色 Dark (`[data-theme="dark"]`) | 用途說明 |
| :--- | :--- | :--- | :--- | :--- |
| Ground | `--bg` | `#F2F5F9` | `#0B1220` | 冬雪晴空底／冬夜靛底 |
| Surface | `--surface` | `#FFFFFF` | `#131D31` | 主時間軸紙張、看板與卡片 |
| Surface Alt | `--surface2` | `#E8EEF5` | `#1B2841` | 轉乘條帶、分頁槽、輸入欄底 |
| Hairline | `--line` | `#D0DAE6` | `#273754` | 1px 細框線與列表分隔線 |
| Strong Line | `--line-strong` | `#9EB0C6` | `#3E547A` | 浮層彈窗與按鈕 Hover 邊界 |
| Ink | `--text` | `#0F1A2A` | `#EDF2FA` | 主內文（WCAG AAA 級高對比） |
| Muted Ink | `--muted` | `#475569` | `#9FB0C9` | 次要資訊、已過行程與日期副標 |
| Primary | `--primary` | `#1D4270` | `#7CB7F5` | 地點連結、作用中底線與輔色 |
| Primary Solid | `--primary-solid` | `#18365C` | `#1E4373` | 主按鈕、選中日期站牌、Logo 徽章 |
| Primary Soft | `--primary-soft` | `#E7EFF9` | `#162C4A` | 選中篩選晶片底色 |
| Primary Ink | `--primary-ink` | `#143154` | `#DCEBFF` | 柔藍底上之文字 |
| Header | `--header-bg` | `#FFFFFF` | `#111A2C` | Frost Slim Header 頂欄底 |
| Rail Base | `--rail-base` | `#B4C2D4` | `#374B6B` | JR 時間軸實線軌（預設） |
| Rail Muted | `--rail-muted` | `#CBD5E1` | `#2B3B55` | 已過／收合行程之靜音軌道 |

### Layer 2：JR 鐵道語意類別色（10–15% 視覺權重）

僅用於時間軸圓點、類別前綴、時刻字與轉乘虛線軌，讓跨世代家人一掃即辨項目性質：

| 類別 | CSS Token | Light | Dark | 視覺符號 |
| :--- | :--- | :--- | :--- | :--- |
| 航班 (`flight`) | `--c-flight` | `#594894` | `#AE9CF5` | 紫堇虛線軌 + 幾何點 |
| 交通 (`transit`) | `--c-transit` | `#1D5F9E` | `#6CB4F5` | JR 鈷藍虛線軌 + 柔和灰藍條 |
| 景點 (`sight`) | `--c-sight` | `#A6444C` | `#F08E96` | 茜紅空心圓站點 |
| 活動 (`event`) | `--c-event` | `#8B4275` | `#E595CF` | 梅紫空心圓站點 |
| 餐食 (`food`) | `--c-food` | `#9C5A14` | `#F0B462` | 焙茶金空心圓站點 |
| 住宿 (`hotel`) | `--c-hotel` | `#1F6E4A` | `#5FD39B` | 常盤綠空心圓站點 |
| 現在進行 (`now`) | `--now` | `#047857` | `#34D399` | 翠綠實心光暈圓點＋唯一外框焦點卡 |
| 警示／緊急 | `--warn-line` / `--urgent` | `#DC2626` / `#991B1B` | `#F87171` / `#FECACA` | 2.5px 左線警示條／開放搶票標籤 |
| 提醒／備註 | `--tip-line` | `#D97706` | `#FBBF24` | 2.5px 左線提醒條／未完成待辦 |

### Layer 3：一地一景低濃度微點綴（約 10% 視覺權重，`html[data-region]`）

地區色嚴格限縮於 **(1) 頂欄上方 3.5px 識別色軌 `(2) 日期站牌頂部 3px 色條 `(3) 看板地區圓點與軟底徽章 `(4) 看板右下 15%（深色 22%）實景地標剪影**。絕不滿版鋪色。

| 區碼 | 涵蓋天數 | 代表地標剪影（`160x76` `currentColor` SVG） | Light `--reg-accent` / `--reg-soft` / `--reg-ink` | Dark `--reg-accent` / `--reg-soft` / `--reg-ink` |
| :--- | :--- | :--- | :--- | :--- |
| `TYO` | D1, D8 | 東京晴空塔（634m 凹曲線塔腳、350/450m 展望台與隅田天際） | `#255B8F` / `#E8F1FA` / `#1A436B` | `#6CB4F5` / `#162D4A` / `#D9ECFF` |
| `KMK` | D2 | 江之島 Sea Candle（倒圓錐展望台、島丘與弁天橋） | `#1B7573` / `#E5F5F4` / `#125453` | `#4FD1C5` / `#123539` / `#CCFBF1` |
| `KRZ` | D3, D4 | 輕井澤高原教會（急斜雙坡木屋與雪松林） | `#2D6B45` / `#E8F5ED` / `#1F4F32` | `#6AD095` / `#153324` / `#D1FAE5` |
| `FJI` | D5–D7 | 河口湖富士山北坡與水中「逆富士」倒影 | `#A8463B` / `#FBF0EE` / `#82332A` | `#E8897D` / `#351F1E` / `#FDE6E3` |
| `KWG` | D9 | 小江戶川越「時之鐘」（三層入母屋木樓與藏造箱棟街屋） | `#825338` / `#F6EFEA` / `#613C27` | `#DBA480` / `#32241B` / `#FBEADD` |
| `NRT` | D10 | 成田機場第一航廈管制塔與爬升廣體客機 | `#594894` / `#F0ECF9` / `#413370` | `#AE9CF5` / `#251F40` / `#EDE9FE` |

---

## 3. 字型排版系統（旅誌明體混排 × 0 KB 離線系統字型）

為維持 **100% 離線快取輕量化**，不捆綁數十 MB 中日文 WebFont，改採系統內建字型堆疊並拉開精準字重層級：

| Token | 字型堆疊 | 套用範圍 |
| :--- | :--- | :--- |
| `--font-sans` | `"PingFang TC", "Hiragino Sans", "Noto Sans CJK TC", "Noto Sans TC", "Microsoft JhengHei", system-ui, -apple-system, sans-serif` | 全站時間軸內文、提醒、註記與按鈕（`font-weight: 400` 為主） |
| `--font-serif` | `"Noto Serif CJK TC", "Noto Serif TC", "Hiragino Mincho ProN", "Songti TC", "Yu Mincho", Georgia, serif` | **僅限大字級展示性標題**：品牌名稱 `.brand .t`、今日看板主標 `.dayhead h2`、分頁大標 `.bk-hero-title`、農曆年印章 `.lny-seal`（`font-weight: 700`、`letter-spacing: 0.025em`） |
| `--font-num` | `"DIN Alternate", "Bahnschrift", "Avenir Next", "SF Pro Display", "Liberation Sans", "Noto Sans CJK TC", sans-serif` | 所有時間 `09:19–10:22`、站牌號 `D05`、日期、票價金額與 badge（搭配 `font-variant-numeric: tabular-nums`） |
| `--font-ja` | `"Hiragino Sans", "Noto Sans CJK JP", "Yu Gothic", var(--font-sans)` | **所有日文大型看板文字**：司機指引牌 `.taxi-ja`、地點名片 `.m-ja`、指差し卡 `.phrase-card .ja`（一律維持高識別粗黑體 `font-weight: 800`） |

### 雙軌校準與長輩可讀性規則
- **行高與字距**：淺色正文 `line-height: 1.66; letter-spacing: 0.01em`；冬花火深色（Dark Mode）微增為 `line-height: 1.72; letter-spacing: 0.015em` 消除反白光暈。標題固定 `line-height: 1.3; text-wrap: balance`。
- **四段離線字級（不可超過 `24px`）**：透過 `data-fs-level="0..3"` 切換 `--fs`：`15px（小）` / `17px（標準）` / `20px（大）` / `24px（特大長輩易讀）`。
- **390px 手機保護**：頂欄標題與右側工具區採固定 `px` 安全上限，搜尋按鈕小於 `900px` 時僅顯示圖示；`24px` 模式下已過行程標題自動解除單行截斷以防長輩看漏字。

---

## 4. 減法極簡 5 刀架構（5 Distill Cuts）

1. **全寬今日看板（#1）**：移除重複的大區塊左欄「D05」，僅留地區圓點標籤＋年節小印章＋簡潔區碼，向右讓出呼吸空間給實景剪影。
2. **純幾何車站時間軸（#2）**：以 `26px` 精簡左溝搭配空心類別站點、`9px` 虛線轉乘點與翠綠發光焦點（進行中）；全面移除圓圈內 Raw Emoji 雜訊。
3. **去標籤雜訊與摺疊已完成訂票（#3）**：訂票／餐廳分頁取消同卡多顆撞色膠囊，改為純字分類副標與方形 A/B/C 級小印章；已確認訂票預設收合為單行「票根列」（搜尋或單獨篩選時自動展開）。
4. **Slim Frost 頂欄 + 保留日語／匯率直達（#4）**：頂欄永遠保持單行：`🔍 搜尋`（行動端純圖示）＋ **`💬 日語`** ＋ **`¥ 匯率`** ＋ **`Aa` 顯示設定浮層**（內含 4 段字級與深淺模式切換，附 `[data-theme="dark"]` 明確樣式）。
5. **無框看板動作與自動隱藏待辦（#5）**：移除獨立黃底長條提醒，整合為看板底部的 `司機卡 · 地圖 N · 待辦 N` 橫向按鈕列；當日行前提醒全數勾選完成且抽屜關閉時自動隱藏 `待辦` 按鈕。

---

## 5. 間距、圓角與動態基準

- **圓角階梯**：容器／卡片／紙張 `--radius: 10px`、內部條帶與控制鈕 `8px`、時間軸與輸入元件 `6px`、完整膠囊／徽章 `999px`。
- **陰影**：極輕紙張投影 `--shadow: 0 1px 3px rgba(15, 26, 42, .06)`，浮層彈窗統一使用明顯位移與柔糊。
- **轉場動效**：統一採用自然指數減速曲線 `--ease-out: cubic-bezier(0.16, 1, 0.3, 1)`，完整支援 `@media (prefers-reduced-motion: reduce)`。

---

## 6. 禁制規範（Anti-Patterns）

- 嚴禁引入外部字型 CDN（如 Google Fonts `<link>`）或於 `sw.js` 快取體積過大之字型檔。
- 嚴禁在架構型標題、導覽或時間軸站點圖示內塞入未經映射的 Raw Emoji；僅使用者手寫記帳類別與資料內含提醒標記保持現有機制。
- 嚴禁使用瀏覽器原生 `alert()`／`confirm()`／`prompt()`，一律使用站內 `openConfirmDialog` / `openChoiceDialog`。
- 所有版本號更動須同步 [`app.js`](app.js)（`APP_CONFIG.version`）與 [`sw.js`](sw.js)（`CACHE_NAME`），並維持 `kanto-trip-maps-v1` 獨立地圖快取。
- 所有 CSS/HTML/JS 變更必須通過 `python3 scripts/verify_pwa.py . --audit` 0 errors 與 0 orphan CSS selectors。
