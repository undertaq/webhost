# undertaq 網站

這個 repository 用來存放網站的部署檔案。GitHub Pages 從 `main` 分支根目錄發佈。

## 目前網站

- [隨身筆記](./pocket-notes/)：獨立運作的離線 PWA。

## 新增網站

將一個網站完整的靜態部署檔案放進新的頂層子目錄，例如 `my-next-site/`，確認入口檔案是該目錄的 `index.html`，再於根目錄 `index.html` 加入網站連結。網址會是 `https://undertaq.github.io/webhost/my-next-site/`。

讓子目錄網站能在自己的路徑運作，其 HTML、樣式、程式碼、圖示、manifest 及 Service Worker 的資源連結應以該子目錄為基準。Service Worker 的註冊路徑與 scope 也要限制在它自己的子目錄。

此 repository 只保留瀏覽器直接使用的網站部署檔，專案開發原始碼另行保存。GitHub Pages 網站是公開的，請勿把私密資料提交至此處。