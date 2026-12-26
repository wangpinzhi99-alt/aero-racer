# 天際競速 V1（Aero Circuit）

一款單檔 3D 科幻懸浮戰機賽車網頁遊戲（使用 Three.js CDN 與 PeerJS 多人連線），開啟網頁即可在 Chrome 遊玩。

## 操作方式
- `↑` / `W`：加速前進
- `↓` / `S`：煞車 ／ 倒車
- `←` `→` / `A` `D`：左右轉彎（靜止時無法原地轉彎）

## 遊戲模式
- **單人對戰電腦**：與電腦戰機同場競速，最快依序通過檢查點跑完 3 圈獲勝。
- **多人連線對戰（2 ～ 4 人）**：建立房間後可分享「房間代碼」或「邀請連結（`?room=房號`）」，讓朋友直接點開網頁加入房間一起比賽。

## 調整手感與規則
打開 `index.html`，修改 `<script>` 最上方的 `GAME_CONFIG`（【遊戲設定區】）：
- `maxSpeed`：最高車速
- `acceleration`：加速度
- `turnSpeed`：轉彎速度
- `offTrackSpeedRatio`：出界減速比例
- `totalLaps`：比賽圈數
- `aiSpeedRatio`：電腦對手速度倍率
