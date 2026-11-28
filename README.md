# TravelPlanner・2027 名古屋冬日大縱走

手機用的旅遊行程 APP（網頁版，可「加入主畫面」）。莫蘭迪藍白配色，五個分頁：

- **首頁**：起飛倒數、日圓↔台幣換算、8 天一覽、航班、當天行程預覽、氣溫與日出
- **行程**：Day 1–8 時間軸，導航、停車場、記一筆、訂位狀態
- **記帳**：日圓／台幣、誰付的、分給誰、刷卡／現金，自動算出誰要給誰多少
- **吃**：餐廳訂位狀態、附近還有什麼
- **資訊**：打包清單（每人一份＋共同＋出發前）、天氣、住宿、租車、交通管制、退稅、緊急聯絡、旅伴設定

行程資料來自 Notion「2027 名古屋冬日大縱走」，寫在 `app.js` 的 `DAYS`／`ITEMS`／`LODGE` 裡。

## 同步（Firebase）

記帳、打包清單勾選、訂位狀態、旅伴名字、匯率都存在 Cloud Firestore，所有旅伴即時同步；離線時先存在手機，連上網路後自動補傳。沒設定 Firebase 時，APP 會用本機模式（資料只存在那支手機）。

資料結構：

```
trips/{旅行代碼}/meta/main        旅伴名單、匯率
trips/{旅行代碼}/state/status     每個行程的訂位狀態
trips/{旅行代碼}/expenses/{id}    每一筆帳
trips/{旅行代碼}/pack/{id}        每一個打包／待辦項目
```

### 設定步驟（約 10 分鐘）

1. 到 [Firebase 主控台](https://console.firebase.google.com/) 建立專案（不需要 Google Analytics）。
2. **Build → Firestore Database → 建立資料庫**，位置選 `asia-east1`（台灣）或 `asia-northeast1`（東京），用正式版模式。
3. **Firestore → 規則**：把 `firestore.rules` 的內容整段貼上，按「發布」。
4. **Build → Authentication → 開始使用 → 登入方式**：啟用「匿名」。
5. **專案設定 → 一般 → 你的應用程式 → 新增網頁應用程式（</>）**，把產生的 `firebaseConfig` 貼進 `firebase-config.js` 的 `window.FIREBASE_CONFIG`。
6. 部署網站（擇一）：
   - **GitHub Pages**：repo → Settings → Pages → Source 選 `Deploy from a branch`，Branch 選 `main` / `(root)`。網址會是 `https://tsenguw.github.io/TravelPlanner/`。
     然後到 Firebase **Authentication → 設定 → 授權網域** 加入 `tsenguw.github.io`。
   - **Firebase Hosting**：`npm i -g firebase-tools` → `firebase login` → `firebase use --add` → `firebase deploy`（也會一併部署 Firestore 規則）。

### 旅伴怎麼加入

1. 你第一次打開網址，按「建立新的旅行代碼」。
2. 到 **資訊 → 旅伴與設定 → 複製邀請連結**，用 LINE 傳給旅伴。
3. 旅伴點連結就自動加入，不需要註冊帳號。iPhone 用 Safari 開，按「分享 → 加入主畫面」就像一般 APP。
4. 在「旅伴與設定」把「我／旅伴 2–4」改成真名。

旅行代碼就是鑰匙：知道代碼的人就能看到、改動這趟旅行，只傳給旅伴就好。代碼不要寫進 repo。

## 本機測試

任何靜態伺服器都可以，例如：

```
python3 -m http.server 8000
```

打開 http://localhost:8000 。（`localhost` 預設就在 Firebase 授權網域內。）

## 檔案

| 檔案 | 內容 |
|---|---|
| `index.html` | 頁面外殼 |
| `style.css` | 樣式（莫蘭迪藍白、深色模式） |
| `app.js` | 行程資料、畫面、記帳、同步邏輯 |
| `firebase-config.js` | Firebase 設定（自己填） |
| `firestore.rules` | Firestore 安全規則 |
| `firebase.json` | Firebase Hosting／規則部署設定 |

## 更新版本

改完 `app.js`、`style.css` 或 `firebase-config.js` 後，把 `version.json` 的 `v` 改成新的值（例如日期時間）再推上 GitHub。
已經開著的 APP（包括 iPhone 桌面上的）切回前景時會發現新版本並自動重新載入；GitHub Pages 本身約需 1–2 分鐘部署。
