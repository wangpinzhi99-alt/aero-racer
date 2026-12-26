import "./styles.css";
import * as THREE from "three";
import { computeAiInput } from "./ai";
import {
  DISPLAY_KMH_FACTOR,
  DRIFT_TIER1_TIME,
  DRIFT_TIER2_TIME,
  GAME_CONFIG,
  NUM_CHECKPOINTS
} from "./config";
import {
  AI_CALLSIGNS,
  AI_PAINTS,
  DIFFICULTY_PRESETS,
  MAP_DEFS,
  PLAYER_PAINTS,
  SPEED_PRESETS,
  VEHICLE_DEFS,
  getMapDef,
  getPaintTheme,
  getVehicleDef
} from "./data";
import { EffectsManager } from "./effects";
import { buildTrackSvgPreview, drawRaceMinimap } from "./minimap";
import { MultiplayerManager } from "./multiplayer";
import { resolveSoftCollisions, stepRacerPhysics } from "./physics";
import { buildTrackData } from "./tracks";
import type {
  DifficultyId,
  GameMode,
  MapId,
  MpPlayerInfo,
  MpRacerSnapshot,
  PaintTheme,
  RaceState,
  Racer,
  SpeedPresetId,
  TrackData,
  VehicleId
} from "./types";
import { clamp, escapeHtml, formatTime, lerpAngle } from "./utils";
import { createRaceCarMesh } from "./vehicles";

// ============================================================================
// DOM 查詢輔助
// ============================================================================
function byId<T extends HTMLElement>(id: string): T {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Missing DOM element #${id}`);
  return el as T;
}

const canvasWrap = byId<HTMLDivElement>("game-canvas-wrap");
const hudEl = byId<HTMLDivElement>("hud");
const hudLapEl = byId<HTMLDivElement>("hud-lap");
const hudRankEl = byId<HTMLDivElement>("hud-rank");
const hudTimeEl = byId<HTMLDivElement>("hud-time");
const hudSpeedEl = byId<HTMLSpanElement>("hud-speed");
const hudCpTextEl = byId<HTMLSpanElement>("hud-cp-text");
const speedBarFillEl = byId<HTMLDivElement>("speed-bar-fill");
const driftStatusBadgeEl = byId<HTMLSpanElement>("drift-status-badge");
const driftBarFillEl = byId<HTMLDivElement>("drift-bar-fill");
const nitroStatusBadgeEl = byId<HTMLSpanElement>("nitro-status-badge");
const nitroBarFillEl = byId<HTMLDivElement>("nitro-bar-fill");
const warnWrongwayEl = byId<HTMLDivElement>("warn-wrongway");
const bannerInfoEl = byId<HTMLDivElement>("banner-info");
const minimapCanvas = byId<HTMLCanvasElement>("minimap-canvas");
const minimapCtx = minimapCanvas.getContext("2d")!;

const countdownOverlayEl = byId<HTMLDivElement>("countdown-overlay");
const countdownTextEl = byId<HTMLDivElement>("countdown-text");

const menuShellEl = byId<HTMLDivElement>("menu-shell");
const topbarMapNameEl = byId<HTMLSpanElement>("topbar-map-name");
const summaryCarNameEl = byId<HTMLElement>("summary-car-name");
const summaryMapNameEl = byId<HTMLElement>("summary-map-name");
const chipGotoGarage = byId<HTMLButtonElement>("chip-goto-garage");
const chipGotoTracks = byId<HTMLButtonElement>("chip-goto-tracks");
const vehiclePickerEl = byId<HTMLDivElement>("vehicle-picker");
const paintPickerEl = byId<HTMLDivElement>("paint-picker");
const mapPickerEl = byId<HTMLDivElement>("map-picker");
const diffPillsEl = byId<HTMLDivElement>("diff-pills");
const speedPillsEl = byId<HTMLDivElement>("speed-pills");
const aiCountPillsEl = byId<HTMLDivElement>("aicount-pills");
const ruleLapsTextEl = byId<HTMLElement>("rule-laps-text");
const btnStartAi = byId<HTMLButtonElement>("btn-start-ai");
const ctaSubEl = byId<HTMLSpanElement>("cta-sub");

const spotlightEnEl = byId<HTMLDivElement>("spotlight-en");
const spotlightZhEl = byId<HTMLDivElement>("spotlight-zh");
const spotlightTagEl = byId<HTMLSpanElement>("spotlight-tag");
const statSpeedEl = byId<HTMLDivElement>("stat-speed");
const statAccelEl = byId<HTMLDivElement>("stat-accel");
const statHandlingEl = byId<HTMLDivElement>("stat-handling");
const statDriftEl = byId<HTMLDivElement>("stat-drift");

const mpNameInput = byId<HTMLInputElement>("mp-name-input");
const mpChoiceRowEl = byId<HTMLDivElement>("mp-choice-row");
const mpCodeInput = byId<HTMLInputElement>("mp-code-input");
const btnMpHost = byId<HTMLButtonElement>("btn-mp-host");
const btnMpJoin = byId<HTMLButtonElement>("btn-mp-join");
const mpRoomCodeBoxEl = byId<HTMLDivElement>("mp-room-code-box");
const mpRoomCodeValueEl = byId<HTMLDivElement>("mp-room-code-value");
const btnMpCopy = byId<HTMLButtonElement>("btn-mp-copy");
const btnMpCopyLink = byId<HTMLButtonElement>("btn-mp-copy-link");
const mpStatusEl = byId<HTMLDivElement>("mp-status");
const mpPlayerListEl = byId<HTMLUListElement>("mp-player-list");
const mpLobbyActionsEl = byId<HTMLDivElement>("mp-lobby-actions");
const btnMpStart = byId<HTMLButtonElement>("btn-mp-start");
const btnMpLeave = byId<HTMLButtonElement>("btn-mp-leave");

const resultScreenEl = byId<HTMLDivElement>("result-screen");
const resultHeadlineEl = byId<HTMLDivElement>("result-headline");
const resultSubtextEl = byId<HTMLDivElement>("result-subtext");
const resultTbodyEl = byId<HTMLTableSectionElement>("result-tbody");
const lapSplitsBoxEl = byId<HTMLDivElement>("lap-splits-box");
const btnPlayAgain = byId<HTMLButtonElement>("btn-play-again");
const btnBackMenu = byId<HTMLButtonElement>("btn-back-menu");
const resultMpWaitEl = byId<HTMLDivElement>("result-mp-wait");

ruleLapsTextEl.textContent = String(GAME_CONFIG.totalLaps);

// ============================================================================
// 玩家選擇與狀態
// ============================================================================
let selectedVehicleId: VehicleId = "formula";
let selectedPaintId = "azure";
let selectedMapId: MapId = "silver";
let selectedDifficulty: DifficultyId = "normal";
let selectedSpeedPreset: SpeedPresetId = "standard";
let selectedAiCount = GAME_CONFIG.defaultAiCount;

let gameMode: GameMode = "ai";
let raceState: RaceState = "menu";
let activeDifficulty: DifficultyId = "normal";
let activeSpeedPreset: SpeedPresetId = "standard";
let countdownTimer = 3.0;
let goBannerTimer = 0;
let raceElapsedTime = 0;
let finishHoldTimer = 0;
let menuOrbitAngle = 0.55;
let bannerInfoTimer = 0;
let firstFinisherAnnounced = false;

let currentTrack: TrackData | null = null;
let racers: Racer[] = [];
let localRacer: Racer | null = null;

// ============================================================================
// Three.js 場景、燈光、鏡頭與特效池
// ============================================================================
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xdceaf7);
scene.fog = new THREE.Fog(0xdceaf7, 260, 980);

const BASE_FOV = 60;
const camera = new THREE.PerspectiveCamera(BASE_FOV, window.innerWidth / window.innerHeight, 0.5, 1500);

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.06;
canvasWrap.appendChild(renderer.domElement);

const hemiLight = new THREE.HemisphereLight(0xffffff, 0x9ab3cc, 1.0);
hemiLight.position.set(0, 220, 0);
scene.add(hemiLight);

const sunLight = new THREE.DirectionalLight(0xfffcf5, 1.15);
sunLight.position.set(220, 300, 150);
scene.add(sunLight);

const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.42);
rimLight.position.set(-200, 120, -220);
scene.add(rimLight);

const effects = new EffectsManager(scene);

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// ============================================================================
// 鍵盤控制（方向鍵／WASD、Space／Shift 甩尾、E／N／X 氮氣；防止捲動網頁）
// ============================================================================
const keys = { up: false, down: false, left: false, right: false, drift: false, nitro: false };

function clearKeys(): void {
  keys.up = false;
  keys.down = false;
  keys.left = false;
  keys.right = false;
  keys.drift = false;
  keys.nitro = false;
}

function isTypingInInput(e: KeyboardEvent): boolean {
  const target = e.target as HTMLElement | null;
  const tag = target?.tagName?.toUpperCase() ?? "";
  return tag === "INPUT" || tag === "TEXTAREA";
}

window.addEventListener(
  "keydown",
  (e) => {
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(e.code)) {
      if (!isTypingInInput(e)) e.preventDefault();
    }
    if (isTypingInInput(e)) return;

    if (e.code === "ArrowUp" || e.code === "KeyW") keys.up = true;
    if (e.code === "ArrowDown" || e.code === "KeyS") keys.down = true;
    if (e.code === "ArrowLeft" || e.code === "KeyA") keys.left = true;
    if (e.code === "ArrowRight" || e.code === "KeyD") keys.right = true;
    if (e.code === "Space" || e.code === "ShiftLeft" || e.code === "ShiftRight") keys.drift = true;
    if (e.code === "KeyE" || e.code === "KeyN" || e.code === "KeyX") keys.nitro = true;
  },
  { passive: false }
);

window.addEventListener("keyup", (e) => {
  if (e.code === "ArrowUp" || e.code === "KeyW") keys.up = false;
  if (e.code === "ArrowDown" || e.code === "KeyS") keys.down = false;
  if (e.code === "ArrowLeft" || e.code === "KeyA") keys.left = false;
  if (e.code === "ArrowRight" || e.code === "KeyD") keys.right = false;
  if (e.code === "Space" || e.code === "ShiftLeft" || e.code === "ShiftRight") keys.drift = false;
  if (e.code === "KeyE" || e.code === "KeyN" || e.code === "KeyX") keys.nitro = false;
});

window.addEventListener("blur", clearKeys);

// ============================================================================
// 地圖載入與賽車生成
// ============================================================================
const UP = new THREE.Vector3(0, 1, 0);
const camPos = new THREE.Vector3(0, 10, 60);
const camLook = new THREE.Vector3(0, 2, 20);
let camYawSmooth = 0;

function loadMap(mapId: MapId): void {
  const mapDef = getMapDef(mapId);
  if (currentTrack) {
    scene.remove(currentTrack.worldGroup);
  }
  currentTrack = buildTrackData(mapDef);
  scene.add(currentTrack.worldGroup);
  scene.background = new THREE.Color(mapDef.skyColor);
  scene.fog = new THREE.Fog(mapDef.skyColor, mapDef.fogNear, mapDef.fogFar);

  if (mapDef.sceneryTheme === "neon") {
    hemiLight.intensity = 0.78;
    sunLight.intensity = 0.85;
    rimLight.color.setHex(0xf43f5e);
    rimLight.intensity = 0.55;
  } else if (mapDef.sceneryTheme === "canyon") {
    hemiLight.intensity = 0.95;
    sunLight.intensity = 1.2;
    rimLight.color.setHex(0xfdba74);
    rimLight.intensity = 0.45;
  } else {
    hemiLight.intensity = 1.0;
    sunLight.intensity = 1.15;
    rimLight.color.setHex(0x93c5fd);
    rimLight.intensity = 0.42;
  }

  topbarMapNameEl.textContent = mapDef.name;
  summaryMapNameEl.textContent = mapDef.name;
}

function clearRacers(): void {
  for (const r of racers) {
    scene.remove(r.visual.root);
  }
  racers = [];
  localRacer = null;
}

function getStartSlotTransform(track: TrackData, slotIndex: number, totalCount: number) {
  const perRow = Math.min(4, totalCount);
  const row = Math.floor(slotIndex / perRow);
  const col = slotIndex % perRow;
  const itemsInThisRow = Math.min(perRow, totalCount - row * perRow);

  const distBehindStart = 15 + row * 11.5;
  const uBehind = (1 - distBehindStart / track.length) % 1;
  const startPos = track.curve.getPointAt(uBehind);
  const startTan = track.curve.getTangentAt(uBehind).setY(0).normalize();
  const startRight = new THREE.Vector3().crossVectors(startTan, UP).normalize();
  const yaw = Math.atan2(-startTan.x, -startTan.z);

  const spacing = 6.6;
  const centerShift = (itemsInThisRow - 1) / 2;
  const lateralOffset = (col - centerShift) * spacing;

  return {
    x: startPos.x + startRight.x * lateralOffset,
    z: startPos.z + startRight.z * lateralOffset,
    yaw,
    u: uBehind,
    lateralOffset
  };
}

function createRacerEntity(opts: {
  id: string;
  name: string;
  type: "local" | "ai" | "remote";
  vehicleId: VehicleId;
  theme: PaintTheme;
  slotIndex: number;
  totalCount: number;
  aiSpeedScale: number;
}): Racer {
  if (!currentTrack) throw new Error("Track not loaded");
  const vehicleDef = getVehicleDef(opts.vehicleId);
  const spawn = getStartSlotTransform(currentTrack, opts.slotIndex, opts.totalCount);
  const label = opts.type === "local" ? null : opts.name;
  const visual = createRaceCarMesh(vehicleDef.id, opts.theme, label);
  scene.add(visual.root);

  const startTrackIdx = Math.floor(spawn.u * currentTrack.samples.length) % currentTrack.samples.length;

  const racer: Racer = {
    id: opts.id,
    name: opts.name,
    type: opts.type,
    vehicleDef,
    slotIndex: opts.slotIndex,
    theme: opts.theme,
    visual,
    x: spawn.x,
    z: spawn.z,
    lastCheckedX: spawn.x,
    lastCheckedZ: spawn.z,
    yaw: spawn.yaw,
    vx: 0,
    vz: 0,
    velYaw: spawn.yaw,
    slipAngle: 0,
    speed: 0,
    smoothSteer: 0,
    roll: 0,
    pitch: 0,
    wheelSpin: 0,
    frontWheelAngle: 0,
    isBraking: false,
    isDrifting: false,
    driftDir: 0,
    driftCharge: 0,
    gripRecoveryTimer: 0,
    boostTimer: 0,
    boostTier: 0,
    skidEmitTimer: 0,
    nitro: 60,
    isNitro: false,
    nitroEmitTimer: 0,
    wallHitCooldown: 0,
    onCurb: false,
    wrongWayTimer: 0,
    hoverPhase: opts.slotIndex * 0.9,
    lap: 1,
    nextCheckpoint: 1,
    completedCheckpoints: 0,
    progressScore: 0,
    finished: false,
    finishTime: null,
    lapStartTime: 0,
    lapTimes: [],
    lastTrackIdx: startTrackIdx,
    aiSpeedScale: opts.aiSpeedScale,
    aiBaseLane: clamp(spawn.lateralOffset * 0.78, -9.8, 9.8),
    aiLaneFreq: 0.3 + (opts.slotIndex % 5) * 0.08,
    aiLaneTimer: 0,
    netTargetX: spawn.x,
    netTargetZ: spawn.z,
    netTargetYaw: spawn.yaw,
    netTargetSpeed: 0,
    netTargetBoostTier: 0,
    netTargetNitro: false,
    disconnected: false
  };

  syncRacerVisual(racer, 0);
  return racer;
}

function syncRacerVisual(racer: Racer, animTime: number): void {
  racer.visual.root.position.set(racer.x, 0, racer.z);
  racer.visual.root.rotation.y = racer.yaw;

  racer.visual.bodyGroup.rotation.z = racer.roll;
  racer.visual.bodyGroup.rotation.x = racer.pitch;

  for (const pivot of racer.visual.frontWheelPivots) {
    pivot.rotation.y = racer.frontWheelAngle;
  }
  for (const spinMesh of racer.visual.wheelSpinMeshes) {
    spinMesh.rotation.x = -racer.wheelSpin;
  }

  if (racer.isBraking) {
    racer.visual.taillightMat.color.setHex(0xff1e1e);
  } else if (racer.isDrifting) {
    racer.visual.taillightMat.color.setHex(racer.driftCharge >= DRIFT_TIER2_TIME ? 0xfde047 : 0xf97316);
  } else {
    racer.visual.taillightMat.color.setHex(0x991b1b);
  }

  const nitroActive = racer.isNitro || racer.netTargetNitro;
  const miniBoostActive = racer.boostTimer > 0 || racer.netTargetBoostTier > 0;
  const tier = racer.boostTimer > 0 ? racer.boostTier : racer.netTargetBoostTier;

  if (nitroActive) {
    racer.visual.boostFlameMat.color.setHex(0xc084fc);
    const flameLen = 2.25 + Math.sin(animTime * 44 + racer.hoverPhase) * 0.28;
    for (const flame of racer.visual.boostFlames) {
      flame.visible = true;
      flame.scale.set(1.38, flameLen, 1.38);
      flame.position.z = (flame.userData.baseZ as number) + flameLen * 0.56;
    }
  } else if (miniBoostActive) {
    racer.visual.boostFlameMat.color.setHex(tier >= 2 ? 0xfde047 : 0x38bdf8);
    const flameLen = (tier >= 2 ? 1.8 : 1.35) + Math.sin(animTime * 36 + racer.hoverPhase) * 0.2;
    for (const flame of racer.visual.boostFlames) {
      flame.visible = true;
      flame.scale.set(tier >= 2 ? 1.22 : 1.0, flameLen, tier >= 2 ? 1.22 : 1.0);
      flame.position.z = (flame.userData.baseZ as number) + flameLen * 0.55;
    }
  } else {
    for (const flame of racer.visual.boostFlames) {
      flame.visible = false;
    }
  }

  if (racer.visual.labelSprite && localRacer) {
    const d = Math.hypot(racer.x - localRacer.x, racer.z - localRacer.z);
    racer.visual.labelSprite.visible = raceState !== "menu" && d < 105;
  }
}

// ============================================================================
// 展示間英雄賽車預覽（讓右側視野成為專屬 3D 展示台）
// ============================================================================
function setupShowroomPreview(): void {
  if (!currentTrack || currentTrack.mapDef.id !== selectedMapId) {
    loadMap(selectedMapId);
  }
  clearRacers();
  const heroCar = createRacerEntity({
    id: "showroom-hero",
    name: "你",
    type: "local",
    vehicleId: selectedVehicleId,
    theme: getPaintTheme(selectedPaintId),
    slotIndex: 0,
    totalCount: 1,
    aiSpeedScale: 1.0
  });
  racers.push(heroCar);
  localRacer = heroCar;
  updateShowroomSpotlight();
}

function updateShowroomSpotlight(): void {
  const v = getVehicleDef(selectedVehicleId);
  summaryCarNameEl.textContent = v.name;
  spotlightEnEl.textContent = v.enName;
  spotlightZhEl.textContent = v.name;
  spotlightTagEl.textContent = v.tag;
  statSpeedEl.style.width = `${v.stats.speed}%`;
  statAccelEl.style.width = `${v.stats.accel}%`;
  statHandlingEl.style.width = `${v.stats.handling}%`;
  statDriftEl.style.width = `${v.stats.drift}%`;
}

// ============================================================================
// 鏡頭控制（展示間低角度英雄環繞 ＋ 比賽中速度向量跟隨）
// ============================================================================
function snapCameraToLocalRacer(): void {
  if (!localRacer) return;
  camYawSmooth = localRacer.yaw;
  const fwdX = -Math.sin(camYawSmooth);
  const fwdZ = -Math.cos(camYawSmooth);
  camPos.set(localRacer.x - fwdX * 17.2, 8.0, localRacer.z - fwdZ * 17.2);
  camLook.set(localRacer.x + fwdX * 22, 1.8, localRacer.z + fwdZ * 22);
  camera.position.copy(camPos);
  camera.lookAt(camLook);
  camera.fov = BASE_FOV;
  camera.updateProjectionMatrix();
}

function updateFollowCamera(dt: number, steerHint: number): void {
  if (!localRacer) return;

  // 鏡頭以 82% 真實移動向量 velYaw ＋ 18% 車頭朝向 yaw 追隨，
  // 鐘擺甩尾時能完整欣賞 30°～38° 帥氣橫移車身＋滾滾白煙，同時視線穩穩對準前方彎道！
  const targetCamYaw =
    localRacer.speed > 6 ? lerpAngle(localRacer.velYaw, localRacer.yaw, 0.18) : localRacer.yaw;
  camYawSmooth = lerpAngle(camYawSmooth, targetCamYaw, 1 - Math.exp(-5.4 * dt));

  const fwdX = -Math.sin(camYawSmooth);
  const fwdZ = -Math.cos(camYawSmooth);
  const rightX = Math.cos(camYawSmooth);
  const rightZ = -Math.sin(camYawSmooth);

  const sPreset = SPEED_PRESETS[activeSpeedPreset] ?? SPEED_PRESETS.standard;
  const refMax = GAME_CONFIG.maxSpeed * sPreset.speedMult;
  const speedFactor = clamp(Math.abs(localRacer.speed) / (refMax || 1), 0, 1.4);

  const boostExtraDist = localRacer.isNitro ? 1.8 : localRacer.boostTimer > 0 ? 1.0 : 0;
  const camDist = 16.2 + speedFactor * 2.5 + boostExtraDist;
  const camHeight = 7.7 + Math.min(speedFactor, 1.2) * 1.0;

  const desiredPosX = localRacer.x - fwdX * camDist;
  const desiredPosZ = localRacer.z - fwdZ * camDist;

  const posLerp = 1 - Math.exp(-8.5 * dt);
  camPos.x += (desiredPosX - camPos.x) * posLerp;
  camPos.y += (camHeight - camPos.y) * posLerp;
  camPos.z += (desiredPosZ - camPos.z) * posLerp;

  const peekInput = localRacer.isDrifting ? localRacer.driftDir * 0.85 : steerHint;
  const turnPeek = -peekInput * 4.8 * Math.min(speedFactor, 1);
  const desiredLookX = localRacer.x + fwdX * 23 + rightX * turnPeek;
  const desiredLookZ = localRacer.z + fwdZ * 23 + rightZ * turnPeek;

  const lookLerp = 1 - Math.exp(-9.2 * dt);
  camLook.x += (desiredLookX - camLook.x) * lookLerp;
  camLook.y += (1.8 - camLook.y) * lookLerp;
  camLook.z += (desiredLookZ - camLook.z) * lookLerp;

  let targetFov = BASE_FOV;
  if (localRacer.isNitro) {
    targetFov = BASE_FOV + 8.5;
  } else if (localRacer.boostTimer > 0) {
    targetFov = localRacer.boostTier >= 2 ? BASE_FOV + 6.5 : BASE_FOV + 4.5;
  }
  if (Math.abs(camera.fov - targetFov) > 0.05) {
    camera.fov += (targetFov - camera.fov) * (1 - Math.exp(-6.5 * dt));
    camera.updateProjectionMatrix();
  }

  camera.position.copy(camPos);
  camera.lookAt(camLook);
}

function showTempBanner(msg: string, durationSec = 2.8): void {
  bannerInfoEl.textContent = msg;
  bannerInfoEl.style.display = "block";
  bannerInfoTimer = durationSec;
}

// ============================================================================
// 多人連線管理員
// ============================================================================
const mp = new MultiplayerManager({
  onStatus: (msg) => {
    mpStatusEl.textContent = msg;
    if (raceState !== "menu") showTempBanner(msg, 3.2);
  },
  onRoomCreated: (code) => {
    mpRoomCodeValueEl.textContent = code;
    mpRoomCodeBoxEl.style.display = "flex";
    mpChoiceRowEl.style.display = "none";
    mpLobbyActionsEl.style.display = "flex";
  },
  onRosterChange: (roster, isHost, myId) => {
    mpPlayerListEl.innerHTML = roster
      .map((p, idx) => {
        const paint = getPaintTheme(p.paintId);
        const vName = getVehicleDef(p.vehicleId).name;
        const tag = idx === 0 ? "（房主）" : "";
        const meTag = p.id === myId ? " ← 你" : "";
        return `<li><span class="color-dot" style="background:${paint.css};"></span>${escapeHtml(p.name)}${tag} · ${escapeHtml(vName)}${meTag}</li>`;
      })
      .join("");

    if (isHost) {
      btnMpStart.style.display = "block";
      const enough = roster.length >= 2;
      btnMpStart.disabled = !enough;
      btnMpStart.textContent = enough
        ? `開始連線比賽（目前 ${roster.length} 人）`
        : "開始連線比賽（需至少 2 人）";
    } else {
      btnMpStart.style.display = "none";
    }
  },
  onDisconnectedToMenu: () => {
    mpRoomCodeBoxEl.style.display = "none";
    mpLobbyActionsEl.style.display = "none";
    mpChoiceRowEl.style.display = "flex";
    mpPlayerListEl.innerHTML = "";
  },
  onStartRace: (roster, mapId, speedPreset) => {
    startMultiplayerRace(roster, mapId, speedPreset);
  },
  onRemoteState: (id, st) => {
    const r = racers.find((item) => item.id === id);
    if (!r || r.type !== "remote") return;
    r.netTargetX = st.x;
    r.netTargetZ = st.z;
    r.netTargetYaw = st.yaw;
    r.netTargetSpeed = st.speed || 0;
    r.netTargetBoostTier = st.boostTier || 0;
    r.netTargetNitro = !!st.isNitro;
    r.lap = st.lap || r.lap;
    r.completedCheckpoints = st.completedCheckpoints ?? r.completedCheckpoints;
    r.progressScore = st.progressScore ?? r.progressScore;
    if (st.finished && !r.finished && st.finishTime != null) {
      applyRemoteFinish(id, st.finishTime);
    }
  },
  onRemoteFinish: (id, finishTime) => {
    applyRemoteFinish(id, finishTime);
  },
  onPeerLeftDuringRace: (id) => {
    const leftRacer = racers.find((r) => r.id === id);
    if (leftRacer) {
      leftRacer.disconnected = true;
      showTempBanner(`${leftRacer.name} 已離線`, 2.5);
      if (raceState === "finished") refreshResultTable();
    }
  },
  isInMenu: () => raceState === "menu"
});

function applyRemoteFinish(id: string, finishTime: number): void {
  const r = racers.find((item) => item.id === id);
  if (!r || r.finished) return;
  r.finished = true;
  r.finishTime = finishTime;
  r.progressScore = 1000000 - finishTime * 100;
  if (raceState === "racing" && id !== mp.myId) {
    showTempBanner(`${r.name} 已衝線（${formatTime(finishTime)}）！`, 3.2);
  } else if (raceState === "finished") {
    refreshResultTable();
  }
}

// ============================================================================
// 比賽啟動與歸零重置
// ============================================================================
function startSinglePlayerRace(): void {
  mp.leave();
  mpRoomCodeBoxEl.style.display = "none";
  mpLobbyActionsEl.style.display = "none";
  mpChoiceRowEl.style.display = "flex";
  mpPlayerListEl.innerHTML = "";

  gameMode = "ai";
  activeDifficulty = selectedDifficulty;
  activeSpeedPreset = selectedSpeedPreset;

  if (!currentTrack || currentTrack.mapDef.id !== selectedMapId) {
    loadMap(selectedMapId);
  }
  clearRacers();

  const aiCount = selectedAiCount;
  const totalCount = aiCount + 1;
  const playerSlot = aiCount >= 6 ? Math.min(5, totalCount - 1) : 0;
  const diffPreset = DIFFICULTY_PRESETS[activeDifficulty];

  let aiCreated = 0;
  for (let slot = 0; slot < totalCount; slot++) {
    if (slot === playerSlot) {
      const me = createRacerEntity({
        id: "local",
        name: "你",
        type: "local",
        vehicleId: selectedVehicleId,
        theme: getPaintTheme(selectedPaintId),
        slotIndex: slot,
        totalCount,
        aiSpeedScale: 1.0
      });
      racers.push(me);
      localRacer = me;
    } else {
      const spread = aiCount > 1 ? ((aiCount - 1 - aiCreated) / (aiCount - 1) - 0.5) * 0.14 : 0;
      const aiRatio = clamp(diffPreset.aiRatio + spread, 0.58, 1.04);
      const aiVehicle = VEHICLE_DEFS[(aiCreated + 1) % VEHICLE_DEFS.length].id;
      const bot = createRacerEntity({
        id: `ai-${aiCreated + 1}`,
        name: AI_CALLSIGNS[aiCreated % AI_CALLSIGNS.length],
        type: "ai",
        vehicleId: aiVehicle,
        theme: AI_PAINTS[aiCreated % AI_PAINTS.length],
        slotIndex: slot,
        totalCount,
        aiSpeedScale: aiRatio
      });
      racers.push(bot);
      aiCreated++;
    }
  }

  beginCountdown();
}

function startMultiplayerRace(roster: MpPlayerInfo[], mapId: MapId, speedPreset: SpeedPresetId): void {
  gameMode = "mp";
  activeSpeedPreset = speedPreset;
  if (!currentTrack || currentTrack.mapDef.id !== mapId) {
    loadMap(mapId);
  }
  clearRacers();

  const total = roster.length;
  roster.forEach((p, idx) => {
    const isMe = p.id === mp.myId;
    const entity = createRacerEntity({
      id: p.id,
      name: isMe ? `${p.name}（你）` : p.name,
      type: isMe ? "local" : "remote",
      vehicleId: p.vehicleId,
      theme: getPaintTheme(p.paintId),
      slotIndex: idx,
      totalCount: total,
      aiSpeedScale: 1.0
    });
    racers.push(entity);
    if (isMe) localRacer = entity;
  });

  beginCountdown();
}

function beginCountdown(): void {
  clearKeys();
  effects.clear();
  mp.resetSyncTimer();
  if (document.activeElement instanceof HTMLElement) {
    document.activeElement.blur();
  }

  raceState = "countdown";
  countdownTimer = 3.0;
  goBannerTimer = 0;
  raceElapsedTime = 0;
  finishHoldTimer = 0;
  bannerInfoTimer = 0;
  firstFinisherAnnounced = false;

  menuShellEl.style.display = "none";
  resultScreenEl.style.display = "none";
  hudEl.style.display = "block";
  warnWrongwayEl.style.display = "none";
  bannerInfoEl.style.display = "none";

  countdownOverlayEl.style.display = "flex";
  countdownTextEl.textContent = "3";

  updateHud();
  if (currentTrack) {
    drawRaceMinimap(minimapCtx, minimapCanvas.width, minimapCanvas.height, currentTrack, racers, localRacer);
  }
  snapCameraToLocalRacer();
}

function returnToMenu(): void {
  mp.leave();
  mpRoomCodeBoxEl.style.display = "none";
  mpLobbyActionsEl.style.display = "none";
  mpChoiceRowEl.style.display = "flex";
  mpPlayerListEl.innerHTML = "";

  effects.clear();
  raceState = "menu";
  hudEl.style.display = "none";
  countdownOverlayEl.style.display = "none";
  resultScreenEl.style.display = "none";
  menuShellEl.style.display = "flex";
  camera.fov = BASE_FOV;
  camera.updateProjectionMatrix();
  setupShowroomPreview();
}

// ============================================================================
// HUD 與結算畫面
// ============================================================================
function getSortedRacers(): Racer[] {
  return [...racers].sort((a, b) => {
    if (a.finished && b.finished) return (a.finishTime ?? 0) - (b.finishTime ?? 0);
    if (a.finished) return -1;
    if (b.finished) return 1;
    return b.progressScore - a.progressScore;
  });
}

function updateHud(): void {
  if (!localRacer) return;

  const displayLap = Math.min(localRacer.lap, GAME_CONFIG.totalLaps);
  hudLapEl.textContent = `${displayLap} / ${GAME_CONFIG.totalLaps}`;

  const sorted = getSortedRacers();
  const myRank = sorted.findIndex((r) => r.id === localRacer!.id) + 1;
  hudRankEl.textContent = `${myRank} / ${racers.length}`;
  hudTimeEl.textContent = formatTime(raceElapsedTime);

  const kmh = Math.round(Math.abs(localRacer.speed) * DISPLAY_KMH_FACTOR);
  hudSpeedEl.textContent = String(kmh);
  const sPreset = SPEED_PRESETS[activeSpeedPreset];
  const refMax = GAME_CONFIG.maxSpeed * sPreset.speedMult * localRacer.vehicleDef.speedMult;
  speedBarFillEl.style.width = `${clamp((Math.abs(localRacer.speed) / (refMax || 1)) * 100, 0, 100).toFixed(1)}%`;

  // 甩尾集氣條
  if (localRacer.boostTimer > 0) {
    const maxDur = localRacer.boostTier >= 2 ? 1.3 : 0.82;
    driftBarFillEl.style.width = `${clamp((localRacer.boostTimer / maxDur) * 100, 0, 100).toFixed(0)}%`;
    driftBarFillEl.style.background = localRacer.boostTier >= 2 ? "#fde047" : "#38bdf8";
    driftStatusBadgeEl.textContent = localRacer.boostTier >= 2 ? "金焰衝刺！" : "藍焰加速！";
    driftStatusBadgeEl.className = "badge-boost";
  } else if (localRacer.isDrifting) {
    const angleDeg = Math.round((Math.abs(localRacer.slipAngle) * 180) / Math.PI);
    driftBarFillEl.style.width = `${clamp((localRacer.driftCharge / DRIFT_TIER2_TIME) * 100, 0, 100).toFixed(0)}%`;
    if (localRacer.driftCharge >= DRIFT_TIER2_TIME) {
      driftBarFillEl.style.background = "#fde047";
      driftStatusBadgeEl.textContent = `${angleDeg}° 金焰就緒！`;
      driftStatusBadgeEl.className = "badge-tier2";
    } else if (localRacer.driftCharge >= DRIFT_TIER1_TIME) {
      driftBarFillEl.style.background = "#38bdf8";
      driftStatusBadgeEl.textContent = `${angleDeg}° 藍焰就緒！`;
      driftStatusBadgeEl.className = "badge-tier1";
    } else {
      driftBarFillEl.style.background = "#e2e8f0";
      driftStatusBadgeEl.textContent = angleDeg >= 8 ? `${angleDeg}° 甩尾中` : "甩尾蓄力中";
      driftStatusBadgeEl.className = "badge-muted";
    }
  } else {
    driftBarFillEl.style.width = "0%";
    driftBarFillEl.style.background = "#64748b";
    driftStatusBadgeEl.textContent = "待命";
    driftStatusBadgeEl.className = "badge-muted";
  }

  // 氮氣槽
  const nitroPct = clamp(localRacer.nitro, 0, 100);
  nitroBarFillEl.style.width = `${nitroPct.toFixed(0)}%`;
  if (localRacer.isNitro) {
    nitroStatusBadgeEl.textContent = "氮氣噴射中！";
    nitroStatusBadgeEl.className = "badge-nitro active";
    nitroBarFillEl.style.background = "linear-gradient(90deg, #38bdf8 0%, #c084fc 55%, #fde047 100%)";
  } else if (nitroPct >= 99) {
    nitroStatusBadgeEl.textContent = "MAX 100%";
    nitroStatusBadgeEl.className = "badge-nitro active";
    nitroBarFillEl.style.background = "linear-gradient(90deg, #38bdf8 0%, #818cf8 55%, #c084fc 100%)";
  } else {
    nitroStatusBadgeEl.textContent = `${Math.round(nitroPct)}%`;
    nitroStatusBadgeEl.className = "badge-nitro";
    nitroBarFillEl.style.background = "linear-gradient(90deg, #38bdf8 0%, #818cf8 55%, #c084fc 100%)";
  }

  const cpInLap = localRacer.finished
    ? NUM_CHECKPOINTS
    : localRacer.nextCheckpoint === 0
      ? NUM_CHECKPOINTS - 1
      : localRacer.nextCheckpoint - 1;
  hudCpTextEl.textContent = `${cpInLap} / ${NUM_CHECKPOINTS}`;

  warnWrongwayEl.style.display = raceState === "racing" && localRacer.wrongWayTimer > 0.65 ? "block" : "none";
}

function showResultScreen(): void {
  raceState = "finished";
  hudEl.style.display = "none";
  countdownOverlayEl.style.display = "none";
  resultScreenEl.style.display = "flex";
  refreshResultTable();
}

function refreshResultTable(): void {
  if (!localRacer || !currentTrack) return;
  const sorted = getSortedRacers();
  const myRank = sorted.findIndex((r) => r.id === localRacer!.id) + 1;
  const winner = sorted[0];
  const iWon = winner && winner.id === localRacer.id && localRacer.finished;

  if (iWon) {
    resultHeadlineEl.textContent = "恭喜奪冠！第 1 名！";
    resultHeadlineEl.className = "result-headline win";
    resultSubtextEl.textContent = `你在「${currentTrack.mapDef.name}」以 ${formatTime(localRacer.finishTime)} 擊敗 ${racers.length - 1} 位對手！`;
  } else if (localRacer.finished) {
    resultHeadlineEl.textContent = `第 ${myRank} 名完賽！`;
    resultHeadlineEl.className = myRank <= 3 ? "result-headline win" : "result-headline lose";
    resultSubtextEl.textContent = `冠軍是 ${winner.name}（${formatTime(winner.finishTime)}），你的完賽時間：${formatTime(localRacer.finishTime)}。`;
  } else {
    resultHeadlineEl.textContent = "比賽結束！";
    resultHeadlineEl.className = "result-headline lose";
    resultSubtextEl.textContent = `${winner.name} 已率先完賽（${formatTime(winner.finishTime)}）。`;
  }

  resultTbodyEl.innerHTML = sorted
    .map((r, idx) => {
      const isMe = r.id === localRacer!.id;
      let statusText = "";
      if (r.finished) statusText = formatTime(r.finishTime);
      else if (r.disconnected) statusText = "已離線";
      else statusText = `進行中（第 ${Math.min(r.lap, GAME_CONFIG.totalLaps)} / ${GAME_CONFIG.totalLaps} 圈）`;
      return `
        <tr class="${isMe ? "is-me" : ""}">
          <td><strong>第 ${idx + 1} 名</strong></td>
          <td><span class="color-dot" style="background:${r.theme.css}; margin-right:8px; vertical-align:middle;"></span>${escapeHtml(r.name)}</td>
          <td>${escapeHtml(r.vehicleDef.name)}</td>
          <td style="font-variant-numeric: tabular-nums;">${statusText}</td>
        </tr>
      `;
    })
    .join("");

  if (localRacer.lapTimes.length > 0) {
    lapSplitsBoxEl.style.display = "flex";
    lapSplitsBoxEl.innerHTML = localRacer.lapTimes
      .map((t, i) => `<span>第 ${i + 1} 圈：<strong>${formatTime(t)}</strong></span>`)
      .join("");
  } else {
    lapSplitsBoxEl.style.display = "none";
  }

  if (gameMode === "mp" && !mp.isHost) {
    btnPlayAgain.style.display = "none";
    resultMpWaitEl.style.display = "block";
  } else {
    btnPlayAgain.style.display = "flex";
    resultMpWaitEl.style.display = "none";
  }
}

// ============================================================================
// 主選單分頁與互動綁定
// ============================================================================
function switchMenuTab(tabName: string): void {
  document.querySelectorAll<HTMLButtonElement>(".nav-tab").forEach((b) => {
    b.classList.toggle("active", b.dataset.tab === tabName);
  });
  document.querySelectorAll<HTMLElement>(".tab-pane").forEach((p) => {
    p.classList.toggle("active", p.dataset.pane === tabName);
  });
}

document.querySelectorAll<HTMLButtonElement>(".nav-tab").forEach((btn) => {
  btn.addEventListener("click", () => switchMenuTab(btn.dataset.tab || "race"));
});

chipGotoGarage.addEventListener("click", () => switchMenuTab("garage"));
chipGotoTracks.addEventListener("click", () => switchMenuTab("tracks"));

function updateStartCtaSub(): void {
  const diffLabel = DIFFICULTY_PRESETS[selectedDifficulty].label;
  const speedLabel = SPEED_PRESETS[selectedSpeedPreset].label;
  ctaSubEl.textContent = `${selectedAiCount} 台電腦 · ${diffLabel} · ${speedLabel} · ${GAME_CONFIG.totalLaps} 圈`;
}

function renderVehiclePicker(): void {
  vehiclePickerEl.innerHTML = VEHICLE_DEFS.map(
    (v) => `
    <button type="button" class="choice-card ${v.id === selectedVehicleId ? "selected" : ""}" data-vehicle="${v.id}">
      <div>
        <div class="choice-name">${v.name}</div>
        <div class="choice-tag">${v.tag}</div>
        <div class="choice-desc">${v.desc}</div>
      </div>
    </button>
  `
  ).join("");

  vehiclePickerEl.querySelectorAll<HTMLButtonElement>("[data-vehicle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedVehicleId = btn.dataset.vehicle as VehicleId;
      renderVehiclePicker();
      setupShowroomPreview();
      mp.updateMyLoadout(selectedVehicleId, selectedPaintId);
    });
  });
}

function renderPaintPicker(): void {
  paintPickerEl.innerHTML = PLAYER_PAINTS.map(
    (p) => `
    <button type="button" class="paint-swatch ${p.id === selectedPaintId ? "selected" : ""}" data-paint="${p.id}">
      <span class="swatch-dot" style="background:${p.css};"></span>
      <span>${p.name}</span>
    </button>
  `
  ).join("");

  paintPickerEl.querySelectorAll<HTMLButtonElement>("[data-paint]").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedPaintId = btn.dataset.paint || "azure";
      renderPaintPicker();
      setupShowroomPreview();
      mp.updateMyLoadout(selectedVehicleId, selectedPaintId);
    });
  });
}

function renderMapPicker(): void {
  mapPickerEl.innerHTML = MAP_DEFS.map((m) => {
    const stars = "★".repeat(m.difficultyStars) + "☆".repeat(3 - m.difficultyStars);
    return `
      <button type="button" class="choice-card ${m.id === selectedMapId ? "selected" : ""}" data-map="${m.id}">
        <div>
          <div class="choice-name">${m.name}</div>
          <div class="choice-tag">${m.tag}<span class="stars">${stars}</span></div>
          <div class="choice-desc">${m.desc}</div>
        </div>
        ${buildTrackSvgPreview(m)}
      </button>
    `;
  }).join("");

  mapPickerEl.querySelectorAll<HTMLButtonElement>("[data-map]").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedMapId = btn.dataset.map as MapId;
      renderMapPicker();
      loadMap(selectedMapId);
      setupShowroomPreview();
    });
  });
}

diffPillsEl.querySelectorAll<HTMLButtonElement>("[data-diff]").forEach((btn) => {
  btn.addEventListener("click", () => {
    selectedDifficulty = btn.dataset.diff as DifficultyId;
    diffPillsEl.querySelectorAll(".seg-btn").forEach((b) => b.classList.remove("selected"));
    btn.classList.add("selected");
    updateStartCtaSub();
  });
});

speedPillsEl.querySelectorAll<HTMLButtonElement>("[data-speed]").forEach((btn) => {
  btn.addEventListener("click", () => {
    selectedSpeedPreset = btn.dataset.speed as SpeedPresetId;
    speedPillsEl.querySelectorAll(".seg-btn").forEach((b) => b.classList.remove("selected"));
    btn.classList.add("selected");
    updateStartCtaSub();
  });
});

aiCountPillsEl.querySelectorAll<HTMLButtonElement>("[data-count]").forEach((btn) => {
  btn.addEventListener("click", () => {
    selectedAiCount = Number(btn.dataset.count) || 12;
    aiCountPillsEl.querySelectorAll(".seg-btn").forEach((b) => b.classList.remove("selected"));
    btn.classList.add("selected");
    updateStartCtaSub();
  });
});

btnStartAi.addEventListener("click", startSinglePlayerRace);

btnMpHost.addEventListener("click", () => {
  const myName = mpNameInput.value.trim() || "房主車手";
  mp.createRoom(myName, selectedVehicleId, selectedPaintId);
});

btnMpJoin.addEventListener("click", () => {
  const myName = mpNameInput.value.trim() || "挑戰車手";
  mpChoiceRowEl.style.display = "none";
  mpLobbyActionsEl.style.display = "flex";
  btnMpStart.style.display = "none";
  mp.joinRoom(mpCodeInput.value, myName, selectedVehicleId, selectedPaintId);
});

btnMpCopy.addEventListener("click", () => {
  if (!mp.roomCode || !navigator.clipboard?.writeText) return;
  navigator.clipboard.writeText(mp.roomCode).then(() => {
    btnMpCopy.textContent = "已複製！";
    setTimeout(() => { btnMpCopy.textContent = "複製代碼"; }, 1400);
  }).catch(() => {});
});

btnMpCopyLink.addEventListener("click", () => {
  if (!mp.roomCode || !navigator.clipboard?.writeText) return;
  const inviteUrl = new URL(window.location.href);
  inviteUrl.searchParams.set("room", mp.roomCode);
  navigator.clipboard.writeText(inviteUrl.toString()).then(() => {
    btnMpCopyLink.textContent = "已複製連結！";
    setTimeout(() => { btnMpCopyLink.textContent = "複製邀請連結"; }, 1600);
  }).catch(() => {});
});

btnMpStart.addEventListener("click", () => {
  mp.hostStartRace(selectedMapId, selectedSpeedPreset);
});

btnMpLeave.addEventListener("click", () => {
  mp.leave();
  mpRoomCodeBoxEl.style.display = "none";
  mpLobbyActionsEl.style.display = "none";
  mpChoiceRowEl.style.display = "flex";
  mpPlayerListEl.innerHTML = "";
  mpStatusEl.textContent = "已離開房間。";
});

btnPlayAgain.addEventListener("click", () => {
  if (gameMode === "mp" && mp.active && mp.isHost) {
    mp.hostStartRace(selectedMapId, selectedSpeedPreset);
  } else {
    startSinglePlayerRace();
  }
});

btnBackMenu.addEventListener("click", returnToMenu);

// 檢查網址是否帶有 ?room=XXXX 邀請連結
(function checkInviteParam() {
  try {
    const params = new URLSearchParams(window.location.search);
    const roomParam = (params.get("room") || "").trim().toUpperCase();
    if (roomParam.length >= 4) {
      switchMenuTab("online");
      mpCodeInput.value = roomParam.slice(0, 6);
      mpStatusEl.textContent = `已自動填入邀請房號 ${mpCodeInput.value}，填好暱稱按「加入房間」即可連線！`;
    }
  } catch { /* ignore */ }
})();

// ============================================================================
// 網路同步快照打包
// ============================================================================
function syncMultiplayerTick(dt: number): void {
  if (gameMode !== "mp" || !mp.active || !localRacer) return;
  const mySnapshot: MpRacerSnapshot = {
    id: localRacer.id,
    x: localRacer.x,
    z: localRacer.z,
    yaw: localRacer.yaw,
    speed: localRacer.speed,
    boostTier: localRacer.boostTimer > 0 ? localRacer.boostTier : 0,
    isNitro: localRacer.isNitro,
    lap: localRacer.lap,
    completedCheckpoints: localRacer.completedCheckpoints,
    progressScore: localRacer.progressScore,
    finished: localRacer.finished,
    finishTime: localRacer.finishTime
  };
  const allStates: MpRacerSnapshot[] = racers.map((r) => ({
    id: r.id,
    x: r.type === "remote" ? r.netTargetX : r.x,
    z: r.type === "remote" ? r.netTargetZ : r.z,
    yaw: r.type === "remote" ? r.netTargetYaw : r.yaw,
    speed: r.type === "remote" ? r.netTargetSpeed : r.speed,
    boostTier: r.type === "remote" ? r.netTargetBoostTier : r.boostTimer > 0 ? r.boostTier : 0,
    isNitro: r.type === "remote" ? r.netTargetNitro : r.isNitro,
    lap: r.lap,
    completedCheckpoints: r.completedCheckpoints,
    progressScore: r.progressScore,
    finished: r.finished,
    finishTime: r.finishTime
  }));
  mp.tickSync(dt, mySnapshot, allStates);
}

// ============================================================================
// 啟動初始化與主迴圈
// ============================================================================
loadMap(selectedMapId);
renderVehiclePicker();
renderPaintPicker();
renderMapPicker();
updateStartCtaSub();
setupShowroomPreview();

let lastTimestamp = performance.now();
let totalAnimTime = 0;

function animate(now: number): void {
  requestAnimationFrame(animate);

  const dt = Math.min((now - lastTimestamp) / 1000, 0.05);
  lastTimestamp = now;
  totalAnimTime += dt;

  if (bannerInfoTimer > 0) {
    bannerInfoTimer -= dt;
    if (bannerInfoTimer <= 0) {
      bannerInfoEl.style.display = "none";
    }
  }

  effects.update(dt);

  if (raceState === "menu") {
    // 展示間低角度英雄環繞運鏡：把車身偏置在畫面右側 62% 處，完全不被左側選單遮住！
    menuOrbitAngle += dt * 0.28;
    if (localRacer) {
      const dist = 10.6;
      const cx = localRacer.x + Math.sin(menuOrbitAngle) * dist;
      const cz = localRacer.z + Math.cos(menuOrbitAngle) * dist;
      camera.position.set(cx, 3.6 + Math.sin(menuOrbitAngle * 1.3) * 0.35, cz);

      // 視線落點稍微往畫面左側偏移，讓 3D 賽車自然落在右側寬闊展示區！
      const camRight = new THREE.Vector3(Math.cos(menuOrbitAngle), 0, -Math.sin(menuOrbitAngle));
      const lookTarget = new THREE.Vector3(localRacer.x, 1.05, localRacer.z).addScaledVector(camRight, -2.2);
      camera.lookAt(lookTarget);

      // 展示間輕微轉動前輪與緩慢轉輪展現立體細節
      localRacer.frontWheelAngle = Math.sin(totalAnimTime * 0.8) * 0.16;
      localRacer.wheelSpin += dt * 0.8;
      syncRacerVisual(localRacer, totalAnimTime);
    }
  } else if (raceState === "countdown") {
    countdownTimer -= dt;
    if (countdownTimer > 2.0) countdownTextEl.textContent = "3";
    else if (countdownTimer > 1.0) countdownTextEl.textContent = "2";
    else if (countdownTimer > 0.0) countdownTextEl.textContent = "1";
    else {
      raceState = "racing";
      countdownTextEl.textContent = "出發！";
      goBannerTimer = 0.75;
    }

    for (const r of racers) syncRacerVisual(r, totalAnimTime);
    updateFollowCamera(dt, 0);
  } else if (raceState === "racing" && currentTrack) {
    if (goBannerTimer > 0) {
      goBannerTimer -= dt;
      if (goBannerTimer <= 0) countdownOverlayEl.style.display = "none";
    }

    raceElapsedTime += dt;

    const physicsCtx = {
      track: currentTrack,
      effects,
      speedPreset: activeSpeedPreset,
      raceElapsedTime,
      localRacer
    };

    const steerInput = (keys.left ? 1 : 0) - (keys.right ? 1 : 0);
    if (localRacer) {
      const localFinishedNow = stepRacerPhysics(
        localRacer,
        { throttle: keys.up, brake: keys.down, steer: steerInput, drift: keys.drift, nitro: keys.nitro },
        dt,
        1.0,
        physicsCtx
      );
      if (localFinishedNow) {
        if (gameMode === "mp" && mp.active && localRacer.finishTime != null) {
          mp.sendFinish(localRacer.id, localRacer.finishTime);
        }
        finishHoldTimer = 0.55;
      }
    }

    if (gameMode === "ai") {
      for (const r of racers) {
        if (r.type !== "ai") continue;
        const aiInput = computeAiInput(currentTrack, r, dt, activeDifficulty, activeSpeedPreset);
        const aiFinishedNow = stepRacerPhysics(r, aiInput, dt, r.aiSpeedScale, physicsCtx);
        if (aiFinishedNow && !firstFinisherAnnounced && localRacer && !localRacer.finished) {
          firstFinisherAnnounced = true;
          showTempBanner(`${r.name} 率先衝線！繼續跑完看你的最終名次！`, 3.5);
        }
      }
    }

    if (gameMode === "mp") {
      const netLerp = 1 - Math.exp(-12 * dt);
      for (const r of racers) {
        if (r.type === "remote") {
          r.x += (r.netTargetX - r.x) * netLerp;
          r.z += (r.netTargetZ - r.z) * netLerp;
          r.yaw = lerpAngle(r.yaw, r.netTargetYaw, netLerp);
          r.speed += (r.netTargetSpeed - r.speed) * netLerp;
          r.wheelSpin += r.speed * dt * 1.85;
        }
      }
      syncMultiplayerTick(dt);
    }

    resolveSoftCollisions(racers);
    for (const r of racers) syncRacerVisual(r, totalAnimTime);
    updateFollowCamera(dt, localRacer ? localRacer.smoothSteer : 0);
    updateHud();
    drawRaceMinimap(minimapCtx, minimapCanvas.width, minimapCanvas.height, currentTrack, racers, localRacer);

    if (finishHoldTimer > 0) {
      finishHoldTimer -= dt;
      if (finishHoldTimer <= 0) showResultScreen();
    }
  } else if (raceState === "finished" && currentTrack) {
    const physicsCtx = {
      track: currentTrack,
      effects,
      speedPreset: activeSpeedPreset,
      raceElapsedTime,
      localRacer
    };

    if (localRacer) {
      stepRacerPhysics(
        localRacer,
        { throttle: false, brake: false, steer: 0, drift: false, nitro: false },
        dt,
        1.0,
        physicsCtx
      );
    }
    if (gameMode === "ai") {
      let anyAiUpdated = false;
      for (const r of racers) {
        if (r.type !== "ai") continue;
        if (!r.finished) {
          const aiInput = computeAiInput(currentTrack, r, dt, activeDifficulty, activeSpeedPreset);
          if (stepRacerPhysics(r, aiInput, dt, r.aiSpeedScale, physicsCtx)) anyAiUpdated = true;
        } else {
          stepRacerPhysics(
            r,
            { throttle: false, brake: false, steer: 0, drift: false, nitro: false },
            dt,
            r.aiSpeedScale,
            physicsCtx
          );
        }
      }
      if (anyAiUpdated) refreshResultTable();
    }
    if (gameMode === "mp") {
      const netLerp = 1 - Math.exp(-10 * dt);
      for (const r of racers) {
        if (r.type === "remote") {
          r.x += (r.netTargetX - r.x) * netLerp;
          r.z += (r.netTargetZ - r.z) * netLerp;
          r.yaw = lerpAngle(r.yaw, r.netTargetYaw, netLerp);
          r.speed += (r.netTargetSpeed - r.speed) * netLerp;
          r.wheelSpin += r.speed * dt * 1.85;
        }
      }
      syncMultiplayerTick(dt);
    }
    for (const r of racers) syncRacerVisual(r, totalAnimTime);
    updateFollowCamera(dt, 0);
  }

  renderer.render(scene, camera);
}

requestAnimationFrame(animate);
