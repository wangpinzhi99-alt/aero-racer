import * as THREE from "three";

export type DifficultyId = "easy" | "normal" | "hard";
export type SpeedPresetId = "chill" | "standard" | "fast";
export type VehicleId = "formula" | "supercar" | "rally" | "proto";
export type MapId = "silver" | "coastal" | "alpine";
export type GameMode = "ai" | "mp";
export type RaceState = "menu" | "countdown" | "racing" | "finished";
export type RacerType = "local" | "ai" | "remote";

export interface PaintTheme {
  id: string;
  name: string;
  body: number;
  accent: number;
  glow: number;
  css: string;
}

export interface VehicleStatsDisplay {
  speed: number;    // 0-100
  accel: number;    // 0-100
  handling: number; // 0-100
  drift: number;    // 0-100
}

export interface VehicleDef {
  id: VehicleId;
  name: string;
  enName: string;
  tag: string;
  desc: string;
  speedMult: number;
  accelMult: number;
  turnMult: number;
  driftChargeMult: number;
  curbBonus: number;
  stats: VehicleStatsDisplay;
}

export interface MapDef {
  id: MapId;
  name: string;
  enName: string;
  tag: string;
  difficultyStars: number;
  desc: string;
  skyColor: number;
  fogNear: number;
  fogFar: number;
  groundBg: string;
  groundGrid: string;
  roadBg: string;
  roadEdge: string;
  curbA: string;
  curbB: string;
  pillarColor: number;
  sceneryTheme: "tech" | "coastal" | "alpine";
  points: [number, number][];
}

export interface TrackSample {
  u: number;
  dist: number;
  pos: THREE.Vector3;
  tangent: THREE.Vector3;
  right: THREE.Vector3;
  turnAngle: number;
}

export interface Checkpoint {
  index: number;
  u: number;
  pos: THREE.Vector3;
  tangent: THREE.Vector3;
  right: THREE.Vector3;
}

export interface TrackData {
  mapDef: MapDef;
  curve: THREE.CatmullRomCurve3;
  length: number;
  samples: TrackSample[];
  checkpoints: Checkpoint[];
  bounds: { minX: number; maxX: number; minZ: number; maxZ: number };
  worldGroup: THREE.Group;
}

export interface RaceCarVisual {
  root: THREE.Group;
  bodyGroup: THREE.Group;
  frontWheelPivots: THREE.Group[];
  wheelSpinMeshes: THREE.Group[];
  taillightMat: THREE.MeshBasicMaterial;
  boostFlameMat: THREE.MeshBasicMaterial;
  boostFlames: THREE.Mesh[];
  rearTrackHalfWidth: number;
  rearAxleZ: number;
  labelSprite: THREE.Sprite | null;
}

export interface RacerInput {
  throttle: boolean;
  brake: boolean;
  steer: number;
  drift: boolean;
  nitro: boolean;
}

export interface Racer {
  id: string;
  name: string;
  type: RacerType;
  vehicleDef: VehicleDef;
  slotIndex: number;
  theme: PaintTheme;
  visual: RaceCarVisual;
  x: number;
  z: number;
  lastCheckedX: number;
  lastCheckedZ: number;
  // 向量分離核心：車頭朝向（Heading）vs 真實移動速度向量（Velocity）
  yaw: number;
  vx: number;
  vz: number;
  velYaw: number;
  slipAngle: number;
  speed: number;
  smoothSteer: number;
  roll: number;
  pitch: number;
  wheelSpin: number;
  frontWheelAngle: number;
  isBraking: boolean;
  // 甩尾與抓地力恢復狀態
  isDrifting: boolean;
  driftDir: number;
  driftCharge: number;
  gripRecoveryTimer: number;
  boostTimer: number;
  boostTier: number;
  skidEmitTimer: number;
  // 氮氣加速狀態
  nitro: number;
  isNitro: boolean;
  nitroEmitTimer: number;
  // 圍欄擦撞反饋
  wallHitCooldown: number;
  onCurb: boolean;
  wrongWayTimer: number;
  hoverPhase: number;
  // 圈數與進度
  lap: number;
  nextCheckpoint: number;
  completedCheckpoints: number;
  progressScore: number;
  finished: boolean;
  finishTime: number | null;
  lapStartTime: number;
  lapTimes: number[];
  lastTrackIdx: number;
  // AI 專用
  aiSpeedScale: number;
  aiBaseLane: number;
  aiLaneFreq: number;
  aiLaneTimer: number;
  // 多人遠端同步目標
  netTargetX: number;
  netTargetZ: number;
  netTargetYaw: number;
  netTargetSpeed: number;
  netTargetBoostTier: number;
  netTargetNitro: boolean;
  disconnected: boolean;
}

export interface MpPlayerInfo {
  id: string;
  name: string;
  vehicleId: VehicleId;
  paintId: string;
}

export interface MpRacerSnapshot {
  id: string;
  x: number;
  z: number;
  yaw: number;
  speed: number;
  boostTier: number;
  isNitro: boolean;
  lap: number;
  completedCheckpoints: number;
  progressScore: number;
  finished: boolean;
  finishTime: number | null;
}
