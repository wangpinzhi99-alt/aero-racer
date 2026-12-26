// ============================================================================
// 【遊戲設定區】所有手感、街頭甩尾、氮氣與規則都集中在這裡，直接改數字就能調整！
// ============================================================================
export const GAME_CONFIG = {
  // 1. 最高車速（標準模式基準）：賽車在主賽道上的最高速度（單位：遊戲距離／秒）
  //    建議範圍：50 ～ 90（預設 66，搭配大型多彎賽道節奏剛剛好）
  maxSpeed: 66,

  // 2. 加速度：按住前進鍵時，車速平滑爬升的快慢（單位：遊戲距離／秒²）
  //    建議範圍：16 ～ 42（預設 25）
  acceleration: 25,

  // 3. 轉彎速度：一般行駛按左右鍵時的基礎轉向速度（單位：弧度／秒）
  //    建議範圍：1.3 ～ 2.3（預設 1.72）
  turnSpeed: 1.72,

  // 4. 路緣減速：壓到跑道最外側路緣石時的最高速比例
  //    建議範圍：0.70 ～ 0.92
  curbSpeedRatio: 0.84,

  // 5. 圈數：最快跑完幾圈獲勝
  //    建議範圍：1 ～ 5（預設 3 圈）
  totalLaps: 3,

  // --- 街頭飄移／鐘擺連甩物理參數（Car Parking / Street Drift 風格） ---
  // 正常行駛側向摩擦力：越高代表移動方向越快對齊車頭（建議範圍：9.0 ～ 16.0）
  normalLateralGrip: 12.0,

  // 甩尾時側向摩擦力比例：降為約 28%，車尾大角度帥氣橫滑又能靠彎心推力緊貼彎道（建議範圍：0.22 ～ 0.40）
  driftLateralGripRatio: 0.28,

  // 甩尾最大夾角（度）：帥氣 38° 大橫移，搭配陀螺儀防失控輔助絕不打轉（建議範圍：30 ～ 46）
  maxDriftAngleDeg: 38,

  // 陀螺儀穩定力道：夾角逼近上限時自動柔順反打穩住車身（建議範圍：1.4 ～ 3.2）
  driftGyroStrength: 1.9,

  // 放開甩尾鍵後抓地力平滑回正時間（秒）：預設 0.28 秒平順抓回直線
  driftGripRecoverySec: 0.28,

  // 甩尾時轉向靈敏度倍率：支援左右連續鐘擺換向連甩（建議範圍：1.15 ～ 1.50）
  driftTurnBoost: 1.34,

  // 甩尾出彎小加速（Mini-Turbo）一段藍焰／二段金焰極速倍率
  driftBoostTier1: 1.16,
  driftBoostTier2: 1.26,

  // --- 氮氣加速參數（按住 E / N / X 噴射） ---
  nitroSpeedMult: 1.34,
  nitroAccelMult: 2.20,
  nitroBurnRate: 28,
  nitroDriftChargeRate: 26,

  // --- 煞車、滑行、音效與預設電腦數 ---
  brakeForce: 60,
  coastDrag: 0.92,
  defaultAiCount: 12,

  // --- 音效預設音量（0.0 ～ 1.0，預設 0.65，可在畫面右上角隨時靜音或調整） ---
  defaultMasterVolume: 0.65
};

// 大型多彎賽道幾何與實體圍欄常數
export const TRACK_HALF_WIDTH = 17.5;       // 主柏油賽道半寬（總寬 35 單位，更寬敞更好橫移連甩！）
export const FENCE_HALF_WIDTH = 19.2;       // 跑道邊界實體護欄＋圍欄位置
export const CAR_COLLISION_MARGIN = 1.45;   // 賽車半寬緩衝
export const TRACK_SAMPLES_COUNT = 720;     // 高解析度取樣（支援 4500 單位超大地圖絲滑彎道）
export const NUM_CHECKPOINTS = 12;          // 12 個依序檢查點（大型多彎賽道精準防抄近路）
export const DISPLAY_KMH_FACTOR = 3.2;

export const DRIFT_TIER1_TIME = 0.55;
export const DRIFT_TIER2_TIME = 1.30;
