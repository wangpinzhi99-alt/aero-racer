import type {
  BodyKitId,
  CarModConfig,
  CarPerformanceMods,
  EngineToneId,
  ExhaustId,
  RimStyleId,
  SpoilerId,
  StanceId,
  UnderglowId,
  VehicleDef,
  VehicleId,
  VehicleStatsDisplay
} from "./types";
import { clamp } from "./utils";

export function createDefaultCarMods(): CarModConfig {
  return {
    visual: {
      spoiler: "stock",
      bodyKit: "stock",
      rimStyle: "five",
      rimColor: "#38bdf8",
      underglow: "cyan",
      stance: "standard",
      exhaust: "dual",
      engineTone: "sport"
    },
    perf: {
      engine: 0,
      drift: 0,
      tires: 0,
      nitro: 0,
      weight: 0
    }
  };
}

export function cloneCarMods(mods: CarModConfig): CarModConfig {
  return {
    visual: { ...mods.visual },
    perf: { ...mods.perf }
  };
}

export const SPOILER_OPTIONS: { id: SpoilerId; label: string }[] = [
  { id: "stock", label: "原廠尾翼" },
  { id: "gt", label: "高架 GT 大翼" },
  { id: "ducktail", label: "街頭鴨尾" },
  { id: "none", label: "無尾翼極簡" }
];

export const BODYKIT_OPTIONS: { id: BodyKitId; label: string }[] = [
  { id: "stock", label: "原廠車身" },
  { id: "street", label: "前鏟＋側裙" },
  { id: "widebody", label: "爆龜寬體戰甲" }
];

export const RIM_STYLE_OPTIONS: { id: RimStyleId; label: string }[] = [
  { id: "five", label: "五爪競技" },
  { id: "mesh", label: "深唇多幅" },
  { id: "aero", label: "科技實心" }
];

export const RIM_COLOR_OPTIONS: { id: string; label: string; css: string }[] = [
  { id: "#38bdf8", label: "冰藍", css: "#38bdf8" },
  { id: "#fde047", label: "冠軍金", css: "#fde047" },
  { id: "#f43f5e", label: "霓虹紅", css: "#f43f5e" },
  { id: "#f8fafc", label: "純白", css: "#f8fafc" },
  { id: "#34d399", label: "極光綠", css: "#34d399" },
  { id: "#64748b", label: "黑曜碳", css: "#64748b" }
];

export const UNDERGLOW_OPTIONS: { id: UnderglowId; label: string; css: string }[] = [
  { id: "none", label: "關閉", css: "#334155" },
  { id: "cyan", label: "冰藍", css: "#38bdf8" },
  { id: "gold", label: "流金", css: "#fde047" },
  { id: "crimson", label: "烈紅", css: "#f43f5e" },
  { id: "violet", label: "星紫", css: "#c084fc" },
  { id: "emerald", label: "極光綠", css: "#34d399" },
  { id: "rainbow", label: "幻彩流光", css: "linear-gradient(135deg,#38bdf8,#c084fc,#fde047)" }
];

export const STANCE_OPTIONS: { id: StanceId; label: string }[] = [
  { id: "standard", label: "標準競技" },
  { id: "lowered", label: "低趴貼地" },
  { id: "drift", label: "外八海拉風" }
];

export const EXHAUST_OPTIONS: { id: ExhaustId; label: string }[] = [
  { id: "dual", label: "雙出競技" },
  { id: "quad", label: "四出超跑" },
  { id: "center", label: "中置大砲" }
];

export const ENGINE_TONE_OPTIONS: { id: EngineToneId; label: string }[] = [
  { id: "sport", label: "渦輪跑車" },
  { id: "v8", label: "低沉 V8" },
  { id: "f1", label: "高轉 F1" }
];

export interface PerfUpgradeDef {
  key: keyof CarPerformanceMods;
  name: string;
  desc: string;
  levels: [string, string, string, string];
}

export const PERF_UPGRADE_DEFS: PerfUpgradeDef[] = [
  {
    key: "engine",
    name: "引擎與渦輪增壓",
    desc: "提升最高極速與直線加速，升級後換檔附帶渦輪洩壓聲浪",
    levels: ["原廠", "街頭渦輪", "雙渦輪", "賽道爆改"]
  },
  {
    key: "drift",
    name: "甩尾懸吊與差速器",
    desc: "加大最大甩尾角、延長滑行距離並大幅加快藍金焰集氣",
    levels: ["原廠", "運動LSD", "街頭飄移", "D1 競技"]
  },
  {
    key: "tires",
    name: "競技輪胎與轉向",
    desc: "提升彎道指向性、煞車力道，並降低壓路緣石的掉速",
    levels: ["原廠", "半熱熔", "全熱熔", "光頭競技"]
  },
  {
    key: "nitro",
    name: "氮氣噴射系統",
    desc: "強化氮氣極速推力、減少消耗速度並加快甩尾充能",
    levels: ["原廠", "高壓瓶", "雙管直噴", "超頻反應爐"]
  },
  {
    key: "weight",
    name: "輕量化碳纖車體",
    desc: "全面強化起步加速、換向反應與出彎小加速爆發力",
    levels: ["原廠", "鋁合金", "碳纖空力", "全碳單體殼"]
  }
];

export interface ModPreset {
  id: string;
  label: string;
  mods: CarModConfig;
}

export const MOD_PRESETS: ModPreset[] = [
  {
    id: "street_drift",
    label: "街頭爆改甩尾王",
    mods: {
      visual: {
        spoiler: "gt",
        bodyKit: "widebody",
        rimStyle: "mesh",
        rimColor: "#fde047",
        underglow: "rainbow",
        stance: "drift",
        exhaust: "quad",
        engineTone: "v8"
      },
      perf: { engine: 2, drift: 3, tires: 2, nitro: 3, weight: 2 }
    }
  },
  {
    id: "hyper_speed",
    label: "極速直線戰神",
    mods: {
      visual: {
        spoiler: "gt",
        bodyKit: "street",
        rimStyle: "aero",
        rimColor: "#38bdf8",
        underglow: "cyan",
        stance: "lowered",
        exhaust: "center",
        engineTone: "f1"
      },
      perf: { engine: 3, drift: 1, tires: 2, nitro: 3, weight: 3 }
    }
  },
  {
    id: "all_max",
    label: "全滿極致廠車",
    mods: {
      visual: {
        spoiler: "gt",
        bodyKit: "widebody",
        rimStyle: "five",
        rimColor: "#f43f5e",
        underglow: "violet",
        stance: "lowered",
        exhaust: "quad",
        engineTone: "sport"
      },
      perf: { engine: 3, drift: 3, tires: 3, nitro: 3, weight: 3 }
    }
  },
  {
    id: "stock",
    label: "還原原廠",
    mods: createDefaultCarMods()
  }
];

export interface ComputedModMultipliers {
  speedMult: number;
  accelMult: number;
  turnMult: number;
  brakeMult: number;
  curbBonus: number;
  maxDriftAngleBonusDeg: number;
  driftGripScale: number;
  driftChargeMult: number;
  driftTurnBonus: number;
  miniTurboBonus: number;
  nitroSpeedBonus: number;
  nitroBurnScale: number;
  nitroChargeMult: number;
}

export function computeModMultipliers(mods: CarModConfig): ComputedModMultipliers {
  const p = mods.perf;
  const eng = clamp(Math.round(p.engine), 0, 3);
  const drf = clamp(Math.round(p.drift), 0, 3);
  const tir = clamp(Math.round(p.tires), 0, 3);
  const nit = clamp(Math.round(p.nitro), 0, 3);
  const wgt = clamp(Math.round(p.weight), 0, 3);

  return {
    speedMult: 1 + eng * 0.048 + wgt * 0.012,
    accelMult: 1 + eng * 0.065 + wgt * 0.055,
    turnMult: 1 + tir * 0.05 + wgt * 0.025,
    brakeMult: 1 + tir * 0.1 + wgt * 0.04,
    curbBonus: tir * 0.04,
    maxDriftAngleBonusDeg: drf * 3.0,
    driftGripScale: 1 - drf * 0.075, // Lv.3 稍微更滑順好拉長距離橫移
    driftChargeMult: 1 + drf * 0.13,
    driftTurnBonus: 1 + drf * 0.05,
    miniTurboBonus: wgt * 0.025 + drf * 0.015,
    nitroSpeedBonus: nit * 0.04,
    nitroBurnScale: 1 - nit * 0.11,
    nitroChargeMult: 1 + nit * 0.15
  };
}

export function computeEffectiveStats(
  vehicleDef: VehicleDef,
  mods: CarModConfig
): VehicleStatsDisplay {
  const p = mods.perf;
  return {
    speed: clamp(Math.round(vehicleDef.stats.speed + p.engine * 5 + p.nitro * 2.5 + p.weight * 1.5), 40, 100),
    accel: clamp(Math.round(vehicleDef.stats.accel + p.engine * 4 + p.weight * 4 + p.nitro * 2), 40, 100),
    handling: clamp(Math.round(vehicleDef.stats.handling + p.tires * 5 + p.weight * 2.5), 40, 100),
    drift: clamp(Math.round(vehicleDef.stats.drift + p.drift * 5.5 + p.tires * 1.5), 40, 100)
  };
}

export function getUnderglowHex(id: UnderglowId): number {
  switch (id) {
    case "cyan": return 0x38bdf8;
    case "gold": return 0xfde047;
    case "crimson": return 0xf43f5e;
    case "violet": return 0xc084fc;
    case "emerald": return 0x34d399;
    case "rainbow": return 0x38bdf8;
    default: return 0x000000;
  }
}

export function sanitizeCarMods(raw: unknown): CarModConfig {
  const def = createDefaultCarMods();
  if (!raw || typeof raw !== "object") return def;
  const obj = raw as Partial<CarModConfig>;
  const v = (obj.visual ?? {}) as Partial<CarModConfig["visual"]>;
  const p = (obj.perf ?? {}) as Partial<CarModConfig["perf"]>;

  const validSpoiler: SpoilerId[] = ["stock", "gt", "ducktail", "none"];
  const validBody: BodyKitId[] = ["stock", "street", "widebody"];
  const validRim: RimStyleId[] = ["aero", "five", "mesh"];
  const validGlow: UnderglowId[] = ["none", "cyan", "gold", "crimson", "violet", "emerald", "rainbow"];
  const validStance: StanceId[] = ["standard", "lowered", "drift"];
  const validExhaust: ExhaustId[] = ["dual", "quad", "center"];
  const validTone: EngineToneId[] = ["sport", "v8", "f1"];

  return {
    visual: {
      spoiler: validSpoiler.includes(v.spoiler as SpoilerId) ? (v.spoiler as SpoilerId) : def.visual.spoiler,
      bodyKit: validBody.includes(v.bodyKit as BodyKitId) ? (v.bodyKit as BodyKitId) : def.visual.bodyKit,
      rimStyle: validRim.includes(v.rimStyle as RimStyleId) ? (v.rimStyle as RimStyleId) : def.visual.rimStyle,
      rimColor: typeof v.rimColor === "string" && /^#[0-9a-fA-F]{6}$/.test(v.rimColor) ? v.rimColor : def.visual.rimColor,
      underglow: validGlow.includes(v.underglow as UnderglowId) ? (v.underglow as UnderglowId) : def.visual.underglow,
      stance: validStance.includes(v.stance as StanceId) ? (v.stance as StanceId) : def.visual.stance,
      exhaust: validExhaust.includes(v.exhaust as ExhaustId) ? (v.exhaust as ExhaustId) : def.visual.exhaust,
      engineTone: validTone.includes(v.engineTone as EngineToneId) ? (v.engineTone as EngineToneId) : def.visual.engineTone
    },
    perf: {
      engine: clamp(Math.round(Number(p.engine) || 0), 0, 3),
      drift: clamp(Math.round(Number(p.drift) || 0), 0, 3),
      tires: clamp(Math.round(Number(p.tires) || 0), 0, 3),
      nitro: clamp(Math.round(Number(p.nitro) || 0), 0, 3),
      weight: clamp(Math.round(Number(p.weight) || 0), 0, 3)
    }
  };
}

const STORAGE_KEY = "aero-gt-garage-v7";

export interface SavedGarageData {
  vehicleId: VehicleId;
  paintId: string;
  mods: CarModConfig;
}

export function loadSavedGarage(): SavedGarageData | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SavedGarageData>;
    const validVehicles: VehicleId[] = ["formula", "supercar", "rally", "proto"];
    const vehicleId = validVehicles.includes(parsed.vehicleId as VehicleId)
      ? (parsed.vehicleId as VehicleId)
      : "formula";
    const paintId = typeof parsed.paintId === "string" ? parsed.paintId : "azure";
    return {
      vehicleId,
      paintId,
      mods: sanitizeCarMods(parsed.mods)
    };
  } catch {
    return null;
  }
}

export function saveGarage(data: SavedGarageData): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    /* ignore storage quota / privacy mode */
  }
}
