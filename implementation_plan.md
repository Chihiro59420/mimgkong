我會先核對工作區中的 `PRD.md`，再依你最新定稿的四頁規格整理 `implementation_plan.md`。本輪只輸出架構與實作計畫，不會輸出任何 HTML、CSS 或 JavaScript 程式碼。

Ran terminal command: Get-Content 'PRD.md' -Encoding utf8 -Raw



```markdown
# 鳴空 mimgkong 多頁官網 Implementation Plan

## 1. 實作目標

本計畫依據 `PRD.md`，規劃一個不依賴前端框架、可直接以靜態檔案開啟的四頁式品牌官網。

實作重點：

- 建立四個獨立 HTML5 分頁。
- 使用共用 `style.css` 管理全站視覺與 RWD。
- 使用共用 `script.js` 管理手機版導覽列、active 狀態、表單驗證與未來互動預留。
- 使用 `img/` 集中管理所有圖片素材。
- 不使用 npm、打包工具、前端框架或第三方 UI 函式庫。
- 首頁保留粒子／互動視覺的擴充空間，但不可阻擋主要導覽與內容閱讀。

## 2. 專案多頁檔案目錄結構

```text
mimgkong/
├── index.html
├── team.html
├── services.html
├── contact.html
├── style.css
├── script.js
└── img/
    ├── hero-particle-atmosphere.webp
    ├── brand-memory-collage.webp
    ├── team-portrait-01.webp
    ├── team-portrait-02.webp
    ├── team-portrait-03.webp
    ├── team-portrait-04.webp
    ├── service-visual-brand.webp
    ├── service-visual-interactive.webp
    ├── service-visual-content.webp
    ├── service-visual-web.webp
    ├── contact-postcard.webp
    ├── memory-001.webp
    ├── memory-002.webp
    ├── memory-003.webp
    └── memory-100-plus.webp
```

### 2.1 檔案限制

專案執行檔案僅限：

- `index.html`
- `team.html`
- `services.html`
- `contact.html`
- `style.css`
- `script.js`
- `img/`

明確禁止建立：

- `package.json`
- `package-lock.json`
- `node_modules/`
- `vite.config.js`
- `webpack.config.js`
- `next.config.js`
- `tailwind.config.js`
- Vue、React、Next.js、Vite 或其他框架相關檔案
- 任何需要 npm 編譯或打包才能執行的檔案

`img/` 僅用於存放圖片素材，不建立其他程式碼或套件目錄。

## 3. 實作順序

### Phase 1：檔案與基礎骨架

1. 建立四個 HTML5 分頁。
2. 建立共用 `style.css`。
3. 建立共用 `script.js`。
4. 建立 `img/` 圖片資料夾。
5. 確認所有分頁可直接以相對路徑互相切換。
6. 確認所有分頁均載入相同的 CSS 與 JavaScript 檔案。

### Phase 2：共用版型

1. 建立全站共用導覽列。
2. 建立全站共用頁尾。
3. 建立頁面最大內容寬度。
4. 建立全站標題、段落、按鈕與卡片的基礎樣式。
5. 建立桌機與手機版的共用間距規則。
6. 建立 active、hover、focus、disabled 等互動狀態。

### Phase 3：四頁內容區塊

1. 完成 `index.html` 首頁主視覺與 CTA。
2. 完成 `team.html` 團隊介紹與成員卡片。
3. 完成 `services.html` 服務分類與合作流程。
4. 完成 `contact.html` 聯絡資訊與表單狀態。
5. 確認四頁內容層級與閱讀順序一致。

### Phase 4：原生 JavaScript 功能

1. 實作手機版導覽列開合。
2. 實作導覽列 `aria-expanded` 狀態更新。
3. 實作 Escape 關閉導覽列。
4. 實作點擊連結後關閉導覽列。
5. 實作點擊選單外部後關閉導覽列。
6. 實作當前頁面 active 狀態判斷。
7. 實作聯絡表單前端驗證。
8. 預留首頁粒子互動與其他頁面互動模組。

### Phase 5：RWD、無障礙與效能

1. 以手機單欄作為基礎版面。
2. 加入桌機多欄與寬螢幕布局。
3. 測試手機直向與橫向畫面。
4. 測試鍵盤導覽與 focus 狀態。
5. 測試 `prefers-reduced-motion`。
6. 測試圖片比例與載入狀態。
7. 確認沒有水平捲軸。
8. 確認 JavaScript 錯誤不會阻擋基本瀏覽。

## 4. 全站色彩計畫與 CSS 變數命名規範

### 4.1 色彩配置

| 用途 | 色彩名稱 | HEX | 使用範圍 |
| --- | --- | --- | --- |
| 全站背景 | 午夜藍 | `#101A3D` | 頁面背景、導覽列背景 |
| 主要互動色 | 星霧紫 | `#6C63FF` | 主要 CTA、互動元素、重點裝飾 |
| 高亮色 | 冰晶藍 | `#DDF6FF` | 粒子高亮、focus、提示與光暈 |
| 主要文字 | 冷白色 | `#F5F7FF` | 主標題、主要內文 |
| 次要文字 | 霧藍色 | `#AEB8D9` | 輔助說明、日期、標籤 |
| 卡片背景 | 暖白色 | `#FFF9F0` | 拍立得卡片、內容卡片 |
| 錯誤狀態 | 柔和珊瑚紅 | `#E98484` | 表單錯誤與警告 |
| 成功狀態 | 薄荷綠 | `#A7E8D0` | 表單成功與完成提示 |

### 4.2 `:root` 變數命名規範

所有色彩變數必須放置於 `style.css` 的 `:root` 區域。

命名規則：

- 全部使用 `--color-` 作為色彩變數前綴。
- 變數名稱使用語意用途，不使用單純視覺名稱。
- 不直接在元件規則中重複散落 HEX 色碼。
- 元件應優先使用全站語意變數。
- 若新增色彩，需先確認是否能歸入既有語意。

建議變數名稱：

- `--color-bg`
- `--color-primary`
- `--color-highlight`
- `--color-text`
- `--color-text-muted`
- `--color-card`
- `--color-danger`
- `--color-success`
- `--color-border`
- `--color-overlay`

除色彩外，可使用以下命名類別管理共用尺寸：

- `--font-heading`
- `--font-body`
- `--content-width`
- `--spacing-section`
- `--spacing-container`
- `--radius-card`
- `--shadow-soft`
- `--transition-fast`
- `--transition-normal`

### 4.3 字體規範

標題字體：

- 優先：Noto Serif TC
- 備援：PingFang TC、Microsoft JhengHei、serif
- 使用位置：首頁主標題、分頁標題、品牌宣言、重要章節標題

內文字體：

- 優先：Noto Sans TC
- 備援：PingFang TC、Microsoft JhengHei、sans-serif
- 使用位置：導覽列、服務說明、團隊介紹、表單、按鈕與輔助文字

第一版不可將外部字體服務視為必要依賴；若未提供字體檔案，必須確保系統備援字體仍能正常顯示。

## 5. RWD 媒體查詢斷點規劃

### 5.1 基礎策略

採用 Mobile First：

- 預設樣式先處理手機單欄。
- 再以媒體查詢逐步擴充平板、桌機與寬螢幕版面。
- 不使用固定寬度造成水平捲軸。
- 不在手機版隱藏主要內容或主要 CTA。

### 5.2 斷點定義

| 斷點 | 裝置範圍 | 版面策略 |
| --- | --- | --- |
| 0–479px | 小型手機 | 單欄、縮小間距、按鈕接近滿寬 |
| 480–767px | 一般手機與橫向手機 | 單欄、適度增加內容寬度 |
| 768px 以下 | 手機版總規則 | 導覽列使用選單、卡片單欄 |
| 769–1199px | 平板與一般桌機 | 導覽列水平排列、內容可使用雙欄 |
| 1200px 以上 | 寬螢幕桌機 | 使用最大內容寬度，增加留白與多欄布局 |

### 5.3 768px 單欄規範

`768px` 以下必須：

- 使用單欄主要內容。
- 將團隊卡片改為垂直排列。
- 將服務卡片改為垂直或兩欄簡化排列。
- 將聯絡頁的聯絡資訊與表單改為上下排列。
- 將導覽列改為手機版選單。
- 保留所有主要 CTA。
- 保留首頁主視覺，但可降低動畫與粒子複雜度。

### 5.4 動畫降級

當使用者啟用 `prefers-reduced-motion` 時：

- 降低或停用非必要的浮動動畫。
- 停用快速閃爍與連續縮放。
- 保留必要的 hover、focus 與狀態轉換。
- 不影響內容閱讀與導覽使用。

## 6. 共用導覽列架構規劃

### 6.1 導覽內容

四個頁面共用相同導覽項目：

1. 首頁
2. 團隊
3. 服務
4. 聯絡

相對路徑規範：

| 導覽項目 | 相對路徑 |
| --- | --- |
| 首頁 | `./index.html` |
| 團隊 | `./team.html` |
| 服務 | `./services.html` |
| 聯絡 | `./contact.html` |

### 6.2 共用語意結構

共用導覽列需依照以下語意層級規劃：

```text
全站頁首
└── 導覽區
    ├── 品牌識別區
    ├── 手機版選單控制區
    └── 導覽連結清單
        ├── 首頁連結
        ├── 團隊連結
        ├── 服務連結
        └── 聯絡連結
```

此處為結構規劃，不直接輸出 HTML 實作碼。

### 6.3 class 命名規範

採用 BEM 概念與語意命名：

#### 全站元件

- `site-header`
- `site-header__inner`
- `site-brand`
- `site-brand__name`
- `site-nav`
- `site-nav__toggle`
- `site-nav__list`
- `site-nav__item`
- `site-nav__link`
- `site-footer`
- `site-footer__inner`

#### 狀態 class

- `is-active`
- `is-open`
- `is-hidden`
- `is-visible`
- `is-disabled`
- `has-error`
- `has-success`

#### 頁面層級

- `page-home`
- `page-team`
- `page-services`
- `page-contact`
- `page-main`
- `page-hero`
- `page-section`

#### 首頁區塊

- `hero`
- `hero__content`
- `hero__title`
- `hero__description`
- `hero__actions`
- `interactive-visual`
- `interactive-visual__canvas`
- `interactive-visual__hint`
- `about-preview`
- `services-preview`
- `contact-cta`

#### 團隊頁區塊

- `team-introduction`
- `team-members`
- `team-member-card`
- `team-member-card__image`
- `team-member-card__name`
- `team-member-card__role`
- `team-member-card__description`
- `working-style`

#### 服務頁區塊

- `service-list`
- `service-card`
- `service-card__title`
- `service-card__description`
- `service-card__details`
- `process`
- `process-step`
- `process-step__number`
- `process-step__title`
- `process-step__description`

#### 聯絡頁區塊

- `contact-information`
- `contact-information__item`
- `contact-form`
- `contact-form__field`
- `contact-form__label`
- `contact-form__input`
- `contact-form__textarea`
- `contact-form__message`
- `contact-form__status`

### 6.4 active 導覽規則

每個頁面只有目前所在頁面的導覽連結可以具備 active 狀態：

- `index.html`：首頁導覽項目使用 `is-active`。
- `team.html`：團隊導覽項目使用 `is-active`。
- `services.html`：服務導覽項目使用 `is-active`。
- `contact.html`：聯絡導覽項目使用 `is-active`。

同時需設定：

- 當前頁面連結的 `aria-current` 為 `page`。
- 非當前頁面不可出現 `aria-current`。
- active 狀態不可只使用顏色區分。
- active 狀態需搭配底線、字重、亮度或邊框等視覺差異。

## 7. `script.js` 導覽列功能規劃

### 7.1 功能模組

`script.js` 預計拆分為以下功能責任：

1. 導覽列初始化。
2. 手機版選單開合。
3. 導覽列 active 狀態判斷。
4. 聯絡表單前端驗證。
5. 首頁互動視覺初始化預留。
6. 頁面專屬功能初始化。

### 7.2 手機版導覽列行為

#### 開啟

- 使用者點擊手機版選單按鈕。
- 導覽清單加入 `is-open`。
- 選單按鈕狀態切換為開啟。
- `aria-expanded` 更新為 `true`。
- 導覽列顯示所有可用連結。

#### 關閉

以下情況均必須關閉選單：

- 使用者再次點擊選單按鈕。
- 使用者點擊導覽連結。
- 使用者按下 Escape。
- 使用者點擊選單外部。
- 視窗從手機寬度調整至桌機寬度。

關閉時：

- 移除 `is-open`。
- `aria-expanded` 更新為 `false`。
- 清除不必要的焦點或遮罩狀態。

### 7.3 鍵盤與無障礙

- 選單按鈕需可使用 Tab 聚焦。
- 選單按鈕需具備明確的 aria-label。
- Escape 必須能關閉選單。
- 導覽連結需保留可見 focus 狀態。
- 導覽列不可只依靠 hover 才能開啟。
- 開關狀態必須讓輔助技術可辨識。

### 7.4 active 狀態初始化

active 判斷流程：

1. 讀取目前頁面檔名。
2. 取得所有導覽連結的相對路徑。
3. 比對目前頁面與連結目標。
4. 僅為相符連結加上 `is-active`。
5. 為相符連結設定 `aria-current="page"`。
6. 移除其他連結的 active 與 aria-current 狀態。

若目前網址沒有明確檔名，需將其視為 `index.html`。

### 7.5 未來互動預留

首頁粒子互動功能目前只規劃架構，不在本階段直接擴大實作範圍。

預留功能：

- `initializeInteractiveVisual`
- `initializeParticleVisual`
- `initializePointerInteraction`
- `initializeReducedMotionFallback`

預留原則：

- 不在未使用時持續執行高耗能動畫。
- 不影響手機版導覽列。
- 不影響頁面捲動。
- 支援低效能裝置降級。
- 支援 `prefers-reduced-motion`。
- 不將互動視覺當作唯一內容來源。

## 8. 四個分頁的區塊實作拆解

### 8.1 `index.html`

```text
首頁
├── 全站頁首
│   └── 共用導覽列
├── 主要內容
│   ├── Hero 主視覺
│   │   ├── 品牌或節日主標題
│   │   ├── 品牌引導文字
│   │   └── 主要 CTA
│   ├── 互動視覺區
│   │   ├── 粒子或星光視覺
│   │   ├── 互動提示
│   │   └── 降級視覺備案
│   ├── 品牌介紹預覽
│   │   ├── 品牌簡介
│   │   └── 前往團隊頁連結
│   ├── 服務預覽
│   │   ├── 精選服務卡片
│   │   └── 前往服務頁連結
│   └── 聯絡 CTA
│       ├── 合作引導
│       └── 前往聯絡頁連結
└── 全站頁尾
```

實作重點：

- 首屏先完成品牌定位，再呈現互動視覺。
- 主要 CTA 不可被粒子視覺遮擋。
- 互動提示需讓首次訪客理解操作方式。
- 手機版可降低粒子數量，但不可移除品牌主視覺。
- 首頁需在 10 秒內讓使用者理解網站主題。

### 8.2 `team.html`

```text
團隊頁
├── 全站頁首
│   └── 共用導覽列
├── 主要內容
│   ├── 頁面 Hero
│   │   ├── 團隊標題
│   │   └── 簡短頁面介紹
│   ├── 團隊理念
│   │   ├── 品牌理念
│   │   └── 工作態度
│   ├── 團隊成員
│   │   ├── 團隊成員卡片一
│   │   ├── 團隊成員卡片二
│   │   ├── 團隊成員卡片三
│   │   └── 其他團隊成員卡片
│   ├── 工作方式
│   │   ├── 合作價值
│   │   ├── 工作流程
│   │   └── 團隊特色
│   └── 團隊 CTA
│       └── 前往服務或聯絡頁
└── 全站頁尾
```

實作重點：

- 團隊成員卡片使用一致比例。
- 照片與文字需有清楚層級。
- 桌機使用多欄 Grid。
- 手機使用單欄堆疊。
- 每位成員需有姓名、職責與簡短介紹。

### 8.3 `services.html`

```text
服務頁
├── 全站頁首
│   └── 共用導覽列
├── 主要內容
│   ├── 頁面 Hero
│   │   ├── 服務標題
│   │   └── 服務總覽說明
│   ├── 服務分類
│   │   ├── 服務卡片一
│   │   ├── 服務卡片二
│   │   ├── 服務卡片三
│   │   └── 其他服務卡片
│   ├── 合作流程
│   │   ├── 步驟一
│   │   ├── 步驟二
│   │   ├── 步驟三
│   │   └── 步驟四
│   └── 服務 CTA
│       └── 前往聯絡頁
└── 全站頁尾
```

實作重點：

- 每項服務需說明名稱、價值與適用情境。
- 不使用只有「設計」「行銷」等無法理解的單一詞彙。
- 合作流程控制在 3–4 步。
- CTA 明確連結至 `./contact.html`。
- 手機版服務內容改為單欄。

### 8.4 `contact.html`

```text
聯絡頁
├── 全站頁首
│   └── 共用導覽列
├── 主要內容
│   ├── 頁面 Hero
│   │   ├── 聯絡標題
│   │   └── 聯絡引導文字
│   ├── 聯絡資訊
│   │   ├── Email
│   │   ├── 社群連結
│   │   └── 預期回覆時間
│   ├── 聯絡表單
│   │   ├── 姓名
│   │   ├── Email
│   │   ├── 合作類型
│   │   ├── 預算或需求
│   │   ├── 詳細訊息
│   │   └── 送出按鈕
│   └── 表單狀態提示
│       ├── 初始狀態
│       ├── 錯誤狀態
│       └── 成功狀態
└── 全站頁尾
```

實作重點：

- 所有欄位都需有明確標籤。
- Email 欄位需執行格式驗證。
- 必填欄位需有錯誤提示。
- 第一版只做前端驗證與模擬成功狀態。
- 不宣稱表單已實際寄送，除非之後接上外部服務。
- 手機版聯絡資訊與表單上下排列。

## 9. 圖片素材清單

### 9.1 圖片命名規範

- 全部使用小寫英文。
- 單字使用連字號分隔。
- 不使用空白、中文、括號或特殊符號。
- 優先使用 `.webp`。
- 圖片檔名需包含用途，不使用 `image1.webp` 或 `final-final.webp`。
- 同類圖片使用流水號。
- 流水號統一使用三位數，例如 `001`、`002`、`003`。

### 9.2 必要圖片素材

| 儲存檔名 | 畫面描述 | 長寬比 | 使用頁面 | 狀態 |
| --- | --- | --- | --- | --- |
| `hero-particle-atmosphere.webp` | 深午夜藍背景、星光、紫藍粒子與冬夜氛圍，不放文字 | 16:9 | `index.html` | 待生成 |
| `brand-memory-collage.webp` | 鳴空品牌回憶與拍立得照片的抽象拼貼，保留留白 | 4:3 | `index.html` | 待生成 |
| `team-portrait-01.webp` | 第一位團隊成員半身或胸像，暖白光線，背景簡潔 | 4:5 | `team.html` | 待確認人物 |
| `team-portrait-02.webp` | 第二位團隊成員半身或胸像，與第一張維持相同風格 | 4:5 | `team.html` | 待確認人物 |
| `team-portrait-03.webp` | 第三位團隊成員半身或胸像，與前兩張維持一致 | 4:5 | `team.html` | 待確認人物 |
| `team-portrait-04.webp` | 第四位團隊成員半身或胸像，與前幾張維持一致 | 4:5 | `team.html` | 待確認人物 |
| `service-visual-brand.webp` | 品牌策略、識別或品牌溝通的抽象視覺 | 4:3 | `services.html` | 待確認服務 |
| `service-visual-interactive.webp` | 互動設計、粒子、游標或數位體驗的抽象畫面 | 4:3 | `services.html` | 待確認服務 |
| `service-visual-content.webp` | 內容企劃、影像、照片或社群內容的抽象畫面 | 4:3 | `services.html` | 待確認服務 |
| `service-visual-web.webp` | 網站設計、資訊架構與畫面布局的抽象畫面 | 4:3 | `services.html` | 待確認服務 |
| `contact-postcard.webp` | 暖白拍立得、手寫紙張或冬夜明信片風格的聯絡頁插圖 | 3:2 | `contact.html` | 待生成 |
| `memory-001.webp` | 第一張回憶照片，適合拍立得相框裁切 | 4:3 | `index.html`／`team.html` | 待提供 |
| `memory-002.webp` | 第二張回憶照片，與第一張維持一致影像質感 | 4:3 | `index.html`／`team.html` | 待提供 |
| `memory-003.webp` | 第三張回憶照片，與前兩張維持一致影像質感 | 4:3 | `index.html`／`team.html` | 待提供 |
| `memory-100-plus.webp` | 100 張以上回憶照片的命名範本，實際檔案需依序拆分 | 4:3 | 待確認 | 待提供 |

### 9.3 回憶照片命名規範

若網站確定需要 100 張以上回憶照片，應依下列規則命名：

```text
memory-001.webp
memory-002.webp
memory-003.webp
...
memory-100.webp
memory-101.webp
```

每張回憶照片需對應：

- 唯一檔名。
- 顯示日期。
- 簡短說明或短語。
- 對應的 `alt` 文字。
- 是否作為首頁互動視覺素材。

### 9.4 圖片處理規範

- 圖片不可直接使用過大的原始檔案。
- 首頁主視覺需提供壓縮版本。
- 團隊照片需維持統一裁切比例。
- 服務圖片需維持同一長寬比。
- 拍立得照片需預留相框與短語所需空間。
- 圖片需避免重要人物或物件貼近裁切邊緣。
- 圖片不可在未確認授權的情況下使用第三方素材。

## 10. 表單與資料處理規劃

### 10.1 第一版範圍

第一版只提供前端表單互動：

- 欄位填寫。
- 必填欄位檢查。
- Email 格式檢查。
- 錯誤提示。
- 成功狀態模擬。
- 防止空白表單送出。

### 10.2 第一版不包含

- 實際 Email 寄送。
- 後端儲存。
- CRM 串接。
- 表單資料庫。
- 管理者後台。
- 自動回覆信件。

### 10.3 後續擴充方向

若未來需要正式接收聯絡表單，再評估：

- Formspree。
- Netlify Forms。
- Google Forms。
- 自建後端 API。
- 其他合規的表單服務。

在未確認服務前，不應在介面中宣稱「訊息已成功寄出」。

## 11. 品質驗收計畫

### 11.1 檔案檢查

- [ ] 專案根目錄只包含指定的四個 HTML、`style.css`、`script.js` 與 `img/`。
- [ ] 沒有 `package.json`。
- [ ] 沒有 `node_modules/`。
- [ ] 沒有前端框架設定檔。
- [ ] 沒有 npm 編譯依賴。
- [ ] 所有圖片都放在 `img/`。

### 11.2 導覽檢查

- [ ] 四頁均載入相同的導覽列。
- [ ] 四頁均使用正確相對路徑。
- [ ] 當前頁面只顯示一個 active 項目。
- [ ] active 項目具備 `aria-current="page"`。
- [ ] 手機版選單可開啟。
- [ ] 手機版選單可關閉。
- [ ] Escape 可關閉選單。
- [ ] 點擊導覽連結後選單會關閉。
- [ ] 桌機寬度下導覽列不會殘留手機展開狀態。

### 11.3 RWD 檢查

- [ ] 375px 寬度無水平捲軸。
- [ ] 430px 寬度無內容溢出。
- [ ] 768px 以下採單欄內容。
- [ ] 769px 以上可正常使用多欄布局。
- [ ] 1200px 以上不會造成內容過度拉寬。
- [ ] 表單欄位在手機上不會超出視窗。
- [ ] 圖片不會變形。
- [ ] CTA 在手機版仍容易點擊。

### 11.4 無障礙檢查

- [ ] 每頁只有一個主要 `h1`。
- [ ] 標題層級沒有跳級。
- [ ] 所有圖片具備 `alt`。
- [ ] 表單欄位具備 label。
- [ ] 所有互動元素可使用鍵盤操作。
- [ ] focus 狀態清楚可見。
- [ ] 錯誤訊息不只使用顏色呈現。
- [ ] 動畫支援 `prefers-reduced-motion`。
- [ ] 導覽列選單具備可辨識的 aria 狀態。

### 11.5 JavaScript 檢查

- [ ] 只使用原生 JavaScript。
- [ ] 沒有 jQuery。
- [ ] 沒有框架或第三方 UI 函式庫。
- [ ] 手機版導覽列開合正常。
- [ ] active 狀態判斷正常。
- [ ] 表單驗證正常。
- [ ] 未使用頁面的功能不會造成 JavaScript 錯誤。
- [ ] 動畫功能不會阻止基本頁面瀏覽。

## 12. 風險與處理方式

| 風險 | 影響 | 處理方式 |
| --- | --- | --- |
| 45,000+ 粒子或大型動畫影響效能 | 首頁低幀率、手機卡頓 | 手機降級、提供低動態備案、避免阻塞導覽 |
| 圖片素材尺寸過大 | 首頁載入緩慢 | 使用 WebP、壓縮圖片、限制圖片尺寸 |
| 團隊內容未定義 | 團隊頁無法完成 | 先確認成員數量、姓名、職責與照片 |
| 服務分類不明確 | 服務頁內容空泛 | 先確認服務名稱、交付內容與適用情境 |
| 聯絡表單沒有後端 | 訪客誤以為資料已送出 | 第一版明確標示為前端示範或接入表單服務 |
| 外部字體無法載入 | 字體外觀不同 | 使用系統備援字體，確保不依賴外部 CDN |
| active 狀態只依賴顏色 | 無障礙辨識不足 | 搭配底線、字重或 aria-current |
| PRD 中的互動視覺規格未完全量化 | 實作結果可能與預期不同 | 先確認粒子數量、互動方式與手機降級規則 |

## 13. 待確認提問

以下細節在正式開始製作前仍需要確認：

1. `index.html` 的首頁互動主視覺，是否確定要製作 45,000+ 粒子的聖誕樹，還是先製作一般粒子與星光視覺？
2. 首頁主標題、引導文字與 CTA 的正式文案是什麼？
3. 團隊頁共有幾位成員？
4. 每位團隊成員的姓名、職稱、介紹文字與照片是否已準備？
5. `services.html` 需要展示哪些實際服務分類？
6. 每項服務的正式名稱、說明、適用情境與合作流程是否已確認？
7. `contact.html` 的正式 Email、社群連結與預期回覆時間是什麼？
8. 聯絡表單第一版是否只做前端模擬，還是要直接串接指定的表單服務？
9. 是否需要製作 100 張以上回憶照片？若需要，照片是否已取得使用授權？
10. 是否需要額外製作社群分享封面圖，例如 Open Graph 封面？
11. 是否需要網站 favicon？
12. 是否允許使用外部字體 CDN？若不允許，是否接受使用系統備援字體？
13. 目前 `PRD.md` 若包含最外層 Markdown 程式碼區塊，是否需要在正式交付前移除外層包裹，整理成一般 Markdown 文件？
```