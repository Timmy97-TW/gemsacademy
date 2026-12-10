# GEMS Academy 網站（草稿）

這是 GEMS Academy 網站的草稿版本。**尚未正式上線**，內容與資料仍在確認中。

- 線上預覽：由 GitHub Pages 自動發布（見 repo 右側 Environments / Pages）
- 上線前還缺的項目：[上線前還缺什麼.md](上線前還缺什麼.md)

## 這個 repo 裡有什麼

```
site/dist/     已建置好的靜態網站（GitHub Pages 發布的就是這一份）
site/src/      原始碼：頁面、文案、CSS、設定
site/build.mjs 建置腳本
ops/           表單後端（Google Apps Script）說明
```

## 沒有放進來的東西

為了讓 repo 保持精簡，下列檔案留在本機：

- `Photos/` 照片原始檔庫
- `site/src/img/` 的圖片檔（已建置的版本在 `site/dist/img/`）
- `site/assets/` 與 `.claude/` 設計套件及其素材庫（第三方內容）

因此 clone 下來**無法直接重新建置**，但 `site/dist/` 是完整可用的網站。

## 注意

網站上出現的照片為 GEMS Academy 自有照片。此 repo 為 public，上線前請再確認照片使用同意範圍。
