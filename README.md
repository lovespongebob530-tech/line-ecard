# 李勁亞｜LINE 電子名片 (LIFF)

本專案為可直接部署至 **GitHub Pages** 的 LINE LIFF 電子名片。

## 名片內容
- **姓名**：李勁亞
- **職稱**：學生
- **聯絡電話**：0965-262-277

## 檔案說明
- `index.html`：電子名片主頁面與按鈕介面
- `style.css`：響應式名片樣式設計
- `app.js`：LINE LIFF SDK 初始化、`shareTargetPicker` Flex Message 分享、複製電話與 `.vcf` 聯絡人下載

---

## 上傳 GitHub 與啟用步驟

### 1. 上傳檔案到 GitHub
1. 登入 GitHub，建立一個新的 **Public** Repository（例如：`line-ecard`）。
2. 點擊 **uploading an existing file**，將本資料夾中的 `index.html`、`style.css`、`app.js` 拖曳上傳並 Commit。
3. 前往該 Repository 的 **Settings** → **Pages**：
   - **Source** 選 `Deploy from a branch`
   - **Branch** 選 `main` 與 `/ (root)`，點擊 **Save**。
4. 等待約 1～2 分鐘後，取得網址：`https://<你的GitHub帳號>.github.io/<Repo名稱>/`

### 2. 建立 LINE LIFF App
1. 前往 [LINE Developers Console](https://developers.line.biz/console/)，建立 **LINE Login** Channel（Web app）。
2. 進入 **LIFF** 分頁 → **Add**：
   - **Size**：`Full`
   - **Endpoint URL**：填入上一步的 GitHub Pages 網址
   - **Scopes**：勾選 `profile`、`openid`
   - **Share target picker**：設為 **On**（重要，開啟後才能一鍵分享名片給好友）
3. 建立完成後複製 **LIFF ID**。
4. 記得將 Channel 上方狀態從 `Developing` 切換為 **Published**。

### 3. 填入 LIFF ID
打開 GitHub 上的 `app.js`（可直接點右上角鉛筆圖示編輯），將第 3 行的：
```js
LIFF_ID: "YOUR_LIFF_ID",
```
替換成你的實際 LIFF ID 並 Commit。

### 4. 在 LINE 中測試
將 `https://liff.line.me/<你的LIFF_ID>` 傳到自己的 LINE 聊天室中點擊開啟，即可預覽名片並測試「分享名片給 LINE 好友」。
