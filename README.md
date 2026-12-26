# AERO GT 天際賽車 V5（TypeScript + Vite + Three.js）

一款模組化 **TypeScript + Vite + Three.js + PeerJS** 製作的 3D 未來科技甩尾賽車網頁遊戲。

## V5 全面升級重點
- **現代化 TypeScript + Vite 模組化架構**：告別單一巨大 HTML，拆分為 [`src/config.ts`](src/config.ts)、[`src/tracks.ts`](src/tracks.ts)、[`src/vehicles.ts`](src/vehicles.ts)、[`src/physics.ts`](src/physics.ts)、[`src/ai.ts`](src/ai.ts)、[`src/multiplayer.ts`](src/multiplayer.ts) 等模組，打包輸出至 `docs/` 由 GitHub Pages 直接提供服務。
- **跑道邊界實體護欄＋科技圍欄**：全賽道兩側升級為紅白／藍白路緣石、實體金屬防撞護欄、上方半透明防飛圍欄網與急彎指示牌，擦撞會冒火花並柔和沿牆導回賽道、絕不卡車。
- **收斂甩尾幅度（緊湊好控不外拋）**：向量分離甩尾側向抓地力比例上調至 `48%`、最大側滑夾角上限收斂至 `24°`（實測約 `17°～20°` 緊貼彎心），放開後 `0.25 秒` 平滑回正並觸發出彎小加速。
- **全新 AAA 3D 展示間主選單**：
  - 頂部現代賽車導覽列（競速模式／車庫改裝／選擇賽道／多人連線／操作說明）。
  - 左側半透明碳纖玻璃操作艙＋右側完全通透的 **3D 英雄實車環繞展示台**與即時性能條。
  - 車庫新增 **6 款車身烤漆色票**即時換色，賽道選單內建 **SVG 賽道輪廓預覽圖**。

## 本地開發與打包
```bash
npm install
npm run dev     # 本地啟動開發伺服器
npm run build   # TypeScript 型別檢查並打包至 docs/
```

## 操作方式
- `↑` / `W`：加速前進
- `↓` / `S`：煞車 ／ 倒車
- `←` `→` / `A` `D`：左右轉彎（靜止無法原地轉）
- `空白鍵` / `Shift`：按住緊湊甩尾過彎，放開 0.25 秒平滑回正＋藍焰／金焰出彎加速
- `E` / `N` / `X`：按住噴射紫藍氮氣加速（甩尾與完圈皆會快速充能）
