import type { DifficultyId, MapDef, MapId, PaintTheme, SpeedPresetId, VehicleDef, VehicleId } from "./types";

export const DIFFICULTY_PRESETS: Record<DifficultyId, { label: string; aiRatio: number; cornerFactor: number }> = {
  easy:   { label: "簡單", aiRatio: 0.72, cornerFactor: 0.90 },
  normal: { label: "普通", aiRatio: 0.85, cornerFactor: 0.96 },
  hard:   { label: "困難", aiRatio: 0.96, cornerFactor: 1.02 }
};

export const SPEED_PRESETS: Record<SpeedPresetId, { label: string; speedMult: number; accelMult: number }> = {
  chill:    { label: "慢速好控", speedMult: 0.82, accelMult: 0.86 },
  standard: { label: "標準順手", speedMult: 1.00, accelMult: 1.00 },
  fast:     { label: "高速刺激", speedMult: 1.24, accelMult: 1.20 }
};

// 玩家車庫可自由切換的 6 款高質感賽車烤漆
export const PLAYER_PAINTS: PaintTheme[] = [
  { id: "azure",   name: "科技藍", body: 0xf8fafc, accent: 0x0284c7, glow: 0x38bdf8, css: "#38bdf8" },
  { id: "crimson", name: "競速紅", body: 0xf8fafc, accent: 0xdc2626, glow: 0xf87171, css: "#f87171" },
  { id: "solar",   name: "日冕橘", body: 0x1e293b, accent: 0xea580c, glow: 0xfb923c, css: "#fb923c" },
  { id: "emerald", name: "極光綠", body: 0xf1f5f9, accent: 0x059669, glow: 0x34d399, css: "#34d399" },
  { id: "violet",  name: "星雲紫", body: 0x1e293b, accent: 0x9333ea, glow: 0xc084fc, css: "#c084fc" },
  { id: "gold",    name: "冠軍金", body: 0x0f172a, accent: 0xd97706, glow: 0xfbbf24, css: "#fbbf24" }
];

// 12 台電腦專屬鮮明配色與車手代號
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
    stats: { speed: 84, accel: 86, handling: 88, drift: 85 }
  },
  {
    id: "supercar",
    name: "疾風超跑",
    enName: "VECTOR GT-R",
    tag: "靈活甩尾王者",
    desc: "低重心寬體 GT 超跑，過彎最銳利、甩尾集氣最快、出彎最爽快。",
    speedMult: 0.98,
    accelMult: 1.08,
    turnMult: 1.12,
    driftChargeMult: 1.24,
    curbBonus: 0.00,
    stats: { speed: 80, accel: 92, handling: 96, drift: 98 }
  },
  {
    id: "rally",
    name: "雷霆拉力車",
    enName: "TITAN RALLY-S",
    tag: "穩定貼地型",
    desc: "寬輪拱科技拉力賽車，壓路緣石不降速，路線穩健容錯最高。",
    speedMult: 0.96,
    accelMult: 1.00,
    turnMult: 1.00,
    driftChargeMult: 1.10,
    curbBonus: 0.14,
    stats: { speed: 78, accel: 84, handling: 90, drift: 90 }
  },
  {
    id: "proto",
    name: "星穹原型車",
    enName: "NOVA LMP-1",
    tag: "極速耐力超跑",
    desc: "長尾低風阻原型賽車＋鯊魚背鰭，直道極速與氮氣後勁最強。",
    speedMult: 1.07,
    accelMult: 0.95,
    turnMult: 0.95,
    driftChargeMult: 0.96,
    curbBonus: 0.00,
    stats: { speed: 98, accel: 80, handling: 78, drift: 80 }
  }
];

export const MAP_DEFS: MapDef[] = [
  {
    id: "silver",
    name: "白銀高空測試場",
    enName: "SILVER AERO CIRCUIT",
    tag: "平衡綜合賽道",
    difficultyStars: 2,
    desc: "明亮白銀科技高架賽道，配全段護欄圍網，含長直道、高速大彎與終段急彎。",
    skyColor: 0xdceaf7,
    fogNear: 260,
    fogFar: 980,
    groundBg: "#d5e3f0",
    groundGrid: "rgba(148, 163, 184, 0.45)",
    roadBg: "#273344",
    roadEdge: "#38bdf8",
    curbA: "#ffffff",
    curbB: "#0284c7",
    pillarColor: 0xcbd5e1,
    sceneryTheme: "tech",
    points: [
      [0, 30], [0, -135], [75, -270], [235, -295], [370, -195],
      [380, -35], [295, 75], [345, 215], [240, 325], [110, 290],
      [20, 215], [0, 130]
    ]
  },
  {
    id: "coastal",
    name: "海岸太陽能環道",
    enName: "COASTAL SOLAR RING",
    tag: "高速大彎（新手首選）",
    difficultyStars: 1,
    desc: "海上陽光白銀環道，全是流暢大弧度高速彎，最適合爽噴氮氣與長彎甩尾。",
    skyColor: 0xcbeeff,
    fogNear: 280,
    fogFar: 1050,
    groundBg: "#3299bf",
    groundGrid: "rgba(224, 247, 255, 0.28)",
    roadBg: "#223342",
    roadEdge: "#2dd4bf",
    curbA: "#ffffff",
    curbB: "#0d9488",
    pillarColor: 0xe2e8f0,
    sceneryTheme: "coastal",
    points: [
      [0, 30], [0, -155], [105, -290], [290, -295], [420, -170],
      [435, 10], [365, 195], [220, 315], [60, 280], [0, 150]
    ]
  },
  {
    id: "alpine",
    name: "雪峰極光高架道",
    enName: "ALPINE TECH SUMMIT",
    tag: "逆時針技術挑戰",
    difficultyStars: 3,
    desc: "純白雪山高原高架橋，向左起彎搭配連續 S 彎與技術髮夾彎，考驗精準甩尾。",
    skyColor: 0xe6effa,
    fogNear: 250,
    fogFar: 940,
    groundBg: "#e8eff7",
    groundGrid: "rgba(125, 160, 200, 0.35)",
    roadBg: "#252e42",
    roadEdge: "#60a5fa",
    curbA: "#ffffff",
    curbB: "#ef4444",
    pillarColor: 0xb8c7da,
    sceneryTheme: "alpine",
    points: [
      [0, 30], [0, -145], [-95, -270], [-255, -255], [-335, -125],
      [-250, 5], [-335, 145], [-265, 290], [-120, 320], [-20, 230],
      [0, 135]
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
