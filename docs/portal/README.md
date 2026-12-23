# 入口頁（wordlessko.com）

這個資料夾就是入口 repo 的完整內容。它放在英文版 `docs/portal/` 只是保管，不影響遊戲的 `index.html`。

| 檔案 | 用途 |
|---|---|
| `index.html` | 入口頁，圖都畫在檔案裡，沒有外部圖片或程式 |
| `og.png` | 貼到 X、Threads、LINE 時的預覽圖（1200×630） |
| `CNAME` | GitHub Pages 自訂網域 |

## 連結
- 英文版：`https://allen-liaotd.github.io/wordlessko-english/`
- 日文版：`https://jp.wordlessko.com/`

英文版不能連 `https://wordlessko.com/`，那是入口自己。英文版有自己的網域後（例如 `en.wordlessko.com`），改 `index.html` 最下面 `<a class="en" href="…">` 那一行。

## 部署
1. **先讓日文版網域能開**，不然日文按鈕會是壞的：DNS 新增 `CNAME`，名稱 `jp`，內容 `allen-liaotd.github.io`；再到 `wordlessko-japanese` → Settings → Pages → Custom domain 填 `jp.wordlessko.com`。
2. 開一個新的公開 repo（例如 `wordlessko-portal`），把這個資料夾的 `index.html`、`og.png`、`CNAME` 放在最外層。
3. 新 repo → Settings → Pages → Deploy from a branch → `main`／`(root)`，Custom domain 填 `wordlessko.com`。
4. DNS 的 `wordlessko.com` 新增 4 筆 `A`：`185.199.108.153`、`185.199.109.153`、`185.199.110.153`、`185.199.111.153`。
5. 兩個網域都出現 HTTPS 憑證後，勾選 Enforce HTTPS，再用手機點兩個按鈕確認。

還沒換網域前想先上線：把日文版按鈕改回 `https://allen-liaotd.github.io/wordlessko-japanese/`。

## 日文版換網域前要知道
- **沒登入的玩家進度會不見。** 進度存在瀏覽器裡，跟著網址走；換成 `jp.wordlessko.com` 後讀不到舊網址的存檔。綁定 Email 的玩家登入就能找回。請先公告，請玩家綁定 Email。
- Supabase → Authentication → URL Configuration → Redirect URLs 要加上 `https://jp.wordlessko.com/**`，不然登入信的連結可能失敗。
