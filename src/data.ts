import type { DifficultyId, MapDef, MapId, PaintTheme, SpeedPresetId, VehicleDef, VehicleId } from "./types";

export interface DifficultyPreset {
  label: string;
  aiRatio: number;
  cornerFactor: number;
  modScale: number;      // 依玩家車庫改裝等級同步升級電腦性能的比例
  nitroThreshold: number;
  catchupBonus: number;
  driftSkill: number;    // 0..1 甩尾集氣與出彎加速技巧
}

export const DIFFICULTY_PRESETS: Record<DifficultyId, DifficultyPreset> = {
  easy:   { label: "簡單", aiRatio: 0.80, cornerFactor: 0.90, modScale: 0.25, nitroThreshold: 78, catchupBonus: 0.03, driftSkill: 0.35 },
  normal: { label: "普通", aiRatio: 0.94, cornerFactor: 0.99, modScale: 0.65, nitroThreshold: 50, catchupBonus: 0.06, driftSkill: 0.68 },
  hard:   { label: "困難", aiRatio: 1.03, cornerFactor: 1.06, modScale: 1.00, nitroThreshold: 32, catchupBonus: 0.08, driftSkill: 0.90 },
  pro:    { label: "車神", aiRatio: 1.09, cornerFactor: 1.12, modScale: 1.25, nitroThreshold: 20, catchupBonus: 0.10, driftSkill: 1.00 }
};

export const SPEED_PRESETS: Record<SpeedPresetId, { label: string; speedMult: number; accelMult: number }> = {
  chill:    { label: "慢速好控", speedMult: 0.82, accelMult: 0.86 },
  standard: { label: "標準順手", speedMult: 1.00, accelMult: 1.00 },
  fast:     { label: "高速刺激", speedMult: 1.24, accelMult: 1.20 }
};

export const PLAYER_PAINTS: PaintTheme[] = [
  { id: "azure",   name: "科技藍", body: 0xf8fafc, accent: 0x0284c7, glow: 0x38bdf8, css: "#38bdf8" },
  { id: "crimson", name: "競速紅", body: 0xf8fafc, accent: 0xdc2626, glow: 0xf87171, css: "#f87171" },
  { id: "solar",   name: "日冕橘", body: 0x1e293b, accent: 0xea580c, glow: 0xfb923c, css: "#fb923c" },
  { id: "emerald", name: "極光綠", body: 0xf1f5f9, accent: 0x059669, glow: 0x34d399, css: "#34d399" },
  { id: "violet",  name: "星雲紫", body: 0x1e293b, accent: 0x9333ea, glow: 0xc084fc, css: "#c084fc" },
  { id: "gold",    name: "冠軍金", body: 0x0f172a, accent: 0xd97706, glow: 0xfbbf24, css: "#fbbf24" },
  { id: "stealth", name: "暗夜黑", body: 0x0f172a, accent: 0x334155, glow: 0xf43f5e, css: "#475569" },
  { id: "pearl",   name: "珍珠白", body: 0xffffff, accent: 0xe2e8f0, glow: 0x38bdf8, css: "#f8fafc" }
];

export const AI_PAINTS: PaintTheme[] = [
  { id: "ai1",  name: "赤焰", body: 0xf8fafc, accent: 0xea580c, glow: 0xfb923c, css: "#fb923c" },
  { id: "ai2",  name: "翠影", body: 0xf1f5f9, accent: 0x059669, glow: 0x34d399, css: "#34d399" },
  { id: "ai3",  name: "紫電", body: 0xf1f5f9, accent: 0x9333ea, glow: 0xc084fc, css: "#c084fc" },
  { id: "ai4",  name: "烈紅", body: 0xf8fafc, accent: 0xdc2626, glow: 0xf87171, css: "#f87171" },
  { id: "ai5",  name: "金箭", body: 0xf8fafc, accent: 0xd97706, glow: 0xfbbf24, css: "#fbbf24" },
  { id: "ai6",  name: "碧浪", body: 0xe2e8f0, accent: 0x0d9488, glow: 0x2dd4bf, css: "#2dd4bf" },
  { id: "ai7",  name: "緋光", body: 0xf1f5f9, accent: 0xdb2777, glow: 0xf472b6, css: "#f472b6" },
  { id: "ai8",  name: "星藍", body: 0xe2e8f0, accent: 0x4f46e5, glow: 0x818cf8, css: "#818cf8" },
  { id: "ai9",  name: "霓綠", body: 0xf8fafc, accent: 0x65a30d, glow: 0xa3e635, css: "#a3e635" },
  { id: "ai10", name: "極光", body: 0xe2e8f0, accent: 0x0891b2, glow: 0x22d3ee, css: "#22d3ee" },
  { id: "ai11", name: "紅蓮", body: 0xf1f5f9, accent: 0xe11d48, glow: 0xfb7185, css: "#fb7185" },
  { id: "ai12", name: "蒼穹", body: 0xe2e8f0, accent: 0x2563eb, glow: 0x60a5fa, css: "#60a5fa" }
];

export const AI_CALLSIGNS = [
  "赤焰-01", "翠影-02", "紫電-03", "烈紅-04",
  "金箭-05", "碧浪-06", "緋光-07", "星藍-08",
  "霓綠-09", "極光-10", "紅蓮-11", "蒼穹-12"
];

export const VEHICLE_DEFS: VehicleDef[] = [
  {
    id: "formula",
    name: "極光方程式",
    enName: "AERO FORMULA-X",
    tag: "平衡 F1 賽車",
    desc: "開放式寬胎＋前後大擾流翼，極速、抓地與甩尾最均衡。",
    speedMult: 1.00,
    accelMult: 1.02,
    turnMult: 1.02,
    driftChargeMult: 1.02,
    curbBonus: 0.00,
    stats: { speed: 84, accel: 86, handling: 88, drift: 86 }
  },
  {
    id: "supercar",
    name: "疾風超跑",
    enName: "VECTOR GT-R",
    tag: "街頭甩尾王者",
    desc: "低重心寬體 GT 超跑，鐘擺連甩最順、集氣最快、出彎最猛。",
    speedMult: 0.99,
    accelMult: 1.08,
    turnMult: 1.12,
    driftChargeMult: 1.25,
    curbBonus: 0.00,
    stats: { speed: 82, accel: 92, handling: 96, drift: 99 }
  },
  {
    id: "rally",
    name: "雷霆拉力車",
    enName: "TITAN RALLY-S",
    tag: "全能貼地型",
    desc: "寬輪拱科技拉力賽車，壓路緣石不降速，連彎穩定容錯高。",
    speedMult: 0.96,
    accelMult: 1.01,
    turnMult: 1.02,
    driftChargeMult: 1.12,
    curbBonus: 0.14,
    stats: { speed: 78, accel: 86, handling: 92, drift: 92 }
  },
  {
    id: "proto",
    name: "星穹原型車",
    enName: "NOVA LMP-1",
    tag: "極速耐力超跑",
    desc: "長尾低風阻原型超跑＋鯊魚背鰭，長直道極速與氮氣後勁最強。",
    speedMult: 1.07,
    accelMult: 0.96,
    turnMult: 0.96,
    driftChargeMult: 0.96,
    curbBonus: 0.00,
    stats: { speed: 98, accel: 82, handling: 80, drift: 82 }
  }
];

// ============================================================================
// 6 張大型多彎賽道（全長 2,700 ～ 4,565 單位，均經數學曲率與間距驗證）
// ============================================================================
export const MAP_DEFS: MapDef[] = [
  {
    id: "silver",
    name: "白銀高空測試場",
    enName: "SILVER AERO GP",
    tag: "大型綜合 GP · 3.1km",
    difficultyStars: 2,
    desc: "明亮白銀科技高架大賽道，集結長直道、高速大彎、中段 S 彎與連續甩尾回頭彎。",
    skyColor: 0xdceaf7,
    fogNear: 320,
    fogFar: 1320,
    groundBg: "#d5e3f0",
    groundGrid: "rgba(148, 163, 184, 0.45)",
    roadBg: "#273344",
    roadEdge: "#38bdf8",
    curbA: "#ffffff",
    curbB: "#0284c7",
    pillarColor: 0xcbd5e1,
    sceneryTheme: "tech",
    points: [
      [0, 40], [0, -180], [100, -355], [295, -395], [485, -285],
      [535, -90], [435, 60], [555, 230], [525, 435], [335, 545],
      [165, 470], [65, 365], [-95, 455], [-245, 375], [-195, 240],
      [-60, 215], [0, 165]
    ]
  },
  {
    id: "coastal",
    name: "海岸太陽能大環道",
    enName: "COASTAL SOLAR GRAND",
    tag: "高速大彎連甩 · 2.9km",
    difficultyStars: 1,
    desc: "陽光碧海高架環道，寬廣流暢的大弧度高速彎道，最適合長距離拉煙甩尾與爽噴氮氣。",
    skyColor: 0xcbeeff,
    fogNear: 340,
    fogFar: 1380,
    groundBg: "#2e96bc",
    groundGrid: "rgba(224, 247, 255, 0.28)",
    roadBg: "#223342",
    roadEdge: "#2dd4bf",
    curbA: "#ffffff",
    curbB: "#0d9488",
    pillarColor: 0xe2e8f0,
    sceneryTheme: "coastal",
    points: [
      [0, 40], [0, -210], [125, -400], [345, -450], [565, -345],
      [680, -145], [635, 75], [515, 195], [605, 375], [485, 555],
      [270, 600], [90, 500], [15, 345], [0, 175]
    ]
  },
  {
    id: "alpine",
    name: "雪峰極光髮夾道",
    enName: "ALPINE TOUGE SUMMIT",
    tag: "逆時針雪山彎道 · 2.7km",
    difficultyStars: 2,
    desc: "純白雪山高原高架山道，向左起彎搭配連續髮夾彎與高速雪峰長彎。",
    skyColor: 0xe6effa,
    fogNear: 300,
    fogFar: 1280,
    groundBg: "#e8eff7",
    groundGrid: "rgba(125, 160, 200, 0.35)",
    roadBg: "#252e42",
    roadEdge: "#60a5fa",
    curbA: "#ffffff",
    curbB: "#ef4444",
    pillarColor: 0xb8c7da,
    sceneryTheme: "alpine",
    points: [
      [0, 40], [0, -190], [-120, -365], [-330, -405], [-525, -290],
      [-580, -85], [-470, 75], [-595, 255], [-565, 465], [-365, 575],
      [-185, 495], [-165, 345], [-60, 245], [0, 170]
    ]
  },
  {
    id: "neoncity",
    name: "霓虹都會高速環線",
    enName: "NEON METRO EXPRESS",
    tag: "夜景街頭飄移 · 3.1km",
    difficultyStars: 3,
    desc: "未來都會高架夜景高速環線！摩天霓虹大樓環繞，專為街頭大角度鐘擺甩尾設計。",
    skyColor: 0x101c34,
    fogNear: 290,
    fogFar: 1250,
    groundBg: "#0b1324",
    groundGrid: "rgba(56, 189, 248, 0.25)",
    roadBg: "#1a2234",
    roadEdge: "#f43f5e",
    curbA: "#38bdf8",
    curbB: "#0f172a",
    pillarColor: 0x334155,
    sceneryTheme: "neon",
    points: [
      [0, 40], [0, -215], [135, -400], [350, -415], [535, -295],
      [575, -100], [725, 35], [740, 245], [595, 405], [425, 375],
      [335, 535], [135, 590], [-65, 505], [-155, 360], [-55, 235],
      [0, 165]
    ]
  },
  {
    id: "canyon",
    name: "紅岩日落峽谷道",
    enName: "SUNSET CANYON DRIFT",
    tag: "連續鐘擺 S 彎 · 3.3km",
    difficultyStars: 3,
    desc: "金色日落峽谷高架公路，一路連續左右鐘擺 S 彎，考驗不間斷甩尾反打技巧！",
    skyColor: 0xf7dec2,
    fogNear: 330,
    fogFar: 1350,
    groundBg: "#d89c6a",
    groundGrid: "rgba(154, 78, 36, 0.30)",
    roadBg: "#2c292b",
    roadEdge: "#fb923c",
    curbA: "#ffffff",
    curbB: "#ea580c",
    pillarColor: 0xc29876,
    sceneryTheme: "canyon",
    points: [
      [0, 40], [0, -195], [125, -360], [310, -345], [450, -480],
      [645, -450], [720, -260], [615, -100], [715, 90], [620, 300],
      [445, 295], [355, 475], [165, 560], [-45, 490], [-145, 350],
      [-45, 235], [0, 165]
    ]
  },
  {
    id: "skyring",
    name: "雲端超長耐久環道",
    enName: "SKYLINE MEGA CIRCUIT",
    tag: "旗艦超大地圖 · 4.5km",
    difficultyStars: 3,
    desc: "本作最大、彎道最多的旗艦長距離賽道！包含超長氮氣直道、中場雙迴旋彎與連續技術 S 彎。",
    skyColor: 0xd6ecff,
    fogNear: 360,
    fogFar: 1480,
    groundBg: "#c6dff5",
    groundGrid: "rgba(56, 189, 248, 0.32)",
    roadBg: "#233044",
    roadEdge: "#fde047",
    curbA: "#ffffff",
    curbB: "#0284c7",
    pillarColor: 0xe2e8f0,
    sceneryTheme: "sky",
    points: [
      [0, 40], [0, -235], [130, -435], [360, -495], [585, -405],
      [755, -240], [805, -35], [685, 115], [810, 300], [720, 515],
      [515, 635], [310, 585], [245, 420], [385, 285], [305, 145],
      [165, 225], [140, 435], [-45, 565], [-235, 495], [-245, 325],
      [-95, 250], [0, 175]
    ]
  }
];

export function getVehicleDef(id: VehicleId | string): VehicleDef {
  return VEHICLE_DEFS.find((v) => v.id === id) ?? VEHICLE_DEFS[0];
}

export function getMapDef(id: MapId | string): MapDef {
  return MAP_DEFS.find((m) => m.id === id) ?? MAP_DEFS[0];
}

export function getPaintTheme(id: string): PaintTheme {
  return PLAYER_PAINTS.find((p) => p.id === id) ?? PLAYER_PAINTS[0];
}
