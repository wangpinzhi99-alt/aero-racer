import "./styles.css";
import * as THREE from "three";
import { computeAiInput } from "./ai";
import { SoundEngine } from "./audio";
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
import {
  GamepadManager,
  formatBindingLabel,
  type GamepadActionKey,
  type GamepadFrameState,
  type GamepadPresetId
} from "./gamepad";
import {
  KEY_ACTION_META,
  KeybindManager,
  formatKeyCode,
  getNormalizedKeyCode,
  getReservedKeyWarning,
  type KeyAction,
  type KeyPresetId,
  type KeySlotIndex
} from "./keybinds";
import { buildTrackSvgPreview, drawRaceMinimap } from "./minimap";
import {
  BODYKIT_OPTIONS,
  ENGINE_TONE_OPTIONS,
  EXHAUST_OPTIONS,
  MOD_PRESETS,
  PERF_UPGRADE_DEFS,
  RIM_COLOR_OPTIONS,
  RIM_STYLE_OPTIONS,
  SPOILER_OPTIONS,
  STANCE_OPTIONS,
  UNDERGLOW_OPTIONS,
  cloneCarMods,
  computeEffectiveStats,
  computeModMultipliers,
  createDefaultCarMods,
  loadSavedGarage,
  sanitizeCarMods,
  saveGarage
} from "./mods";
import { DEFAULT_MP_PLAYERS, MultiplayerManager } from "./multiplayer";
import { resolveSoftCollisions, stepRacerPhysics, type PhysicsSoundCallbacks } from "./physics";
import { buildTrackData } from "./tracks";
import type {
  BodyKitId,
  CarModConfig,
  CarPerformanceMods,
  DifficultyId,
  EngineToneId,
  ExhaustId,
  GameMode,
  MapId,
  MpPlayerInfo,
  MpRacerSnapshot,
  PaintTheme,
  RaceState,
  Racer,
  RimStyleId,
  SpeedPresetId,
  SpoilerId,
  StanceId,
  TrackData,
  UnderglowId,
  VehicleId
} from "./types";
import { TouchControlsManager, isTouchCapableDevice } from "./touch";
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
const btnHudMute = byId<HTMLButtonElement>("btn-hud-mute");

const countdownOverlayEl = byId<HTMLDivElement>("countdown-overlay");
const countdownTextEl = byId<HTMLDivElement>("countdown-text");

const menuShellEl = byId<HTMLDivElement>("menu-shell");
const topbarMapNameEl = byId<HTMLSpanElement>("topbar-map-name");
const gamepadPillEl = byId<HTMLButtonElement>("gamepad-pill");
const gamepadPillTextEl = byId<HTMLSpanElement>("gamepad-pill-text");
const btnAudioMute = byId<HTMLButtonElement>("btn-audio-mute");
const audioVolumeSlider = byId<HTMLInputElement>("audio-volume-slider");
const summaryCarNameEl = byId<HTMLElement>("summary-car-name");
const summaryModBadgeEl = byId<HTMLElement>("summary-mod-badge");
const summaryMapNameEl = byId<HTMLElement>("summary-map-name");
const chipGotoGarage = byId<HTMLButtonElement>("chip-goto-garage");
const chipGotoTracks = byId<HTMLButtonElement>("chip-goto-tracks");
const btnRevPreview = byId<HTMLButtonElement>("btn-rev-preview");
const vehiclePickerEl = byId<HTMLDivElement>("vehicle-picker");
const paintPickerEl = byId<HTMLDivElement>("paint-picker");
const visualModsPanelEl = byId<HTMLDivElement>("visual-mods-panel");
const perfPresetsRowEl = byId<HTMLDivElement>("perf-presets-row");
const perfModsPanelEl = byId<HTMLDivElement>("perf-mods-panel");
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
const statSpeedValEl = byId<HTMLElement>("stat-speed-val");
const statAccelValEl = byId<HTMLElement>("stat-accel-val");
const statHandlingValEl = byId<HTMLElement>("stat-handling-val");
const statDriftValEl = byId<HTMLElement>("stat-drift-val");

const mpNameInput = byId<HTMLInputElement>("mp-name-input");
const mpMaxGroupEl = byId<HTMLDivElement>("mp-max-group");
const mpMaxPillsEl = byId<HTMLDivElement>("mp-max-pills");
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
// Web Audio 賽車音效引擎與靜音控制
// ============================================================================
const sound = new SoundEngine();
const keybinds = new KeybindManager();

function syncAudioUi(): void {
  const muted = sound.isMuted();
  const volPct = Math.round(sound.getVolume() * 100);
  btnAudioMute.textContent = muted || volPct === 0 ? "🔇" : volPct < 45 ? "🔉" : "🔊";
  audioVolumeSlider.value = String(muted ? 0 : volPct);
  const muteKey = keybinds.getPrimaryLabel("mute");
  btnHudMute.textContent = muted || volPct === 0 ? `🔇 已靜音 [${muteKey}]` : `🔊 音效 [${muteKey}]`;
}

function handleToggleMute(): void {
  sound.unlock();
  sound.toggleMute();
  syncAudioUi();
  if (!sound.isMuted()) sound.playUiClick();
}

btnAudioMute.addEventListener("click", () => {
  handleToggleMute();
  btnAudioMute.blur();
});
btnHudMute.addEventListener("click", () => {
  handleToggleMute();
  btnHudMute.blur();
});
audioVolumeSlider.addEventListener("input", () => {
  sound.unlock();
  sound.setVolume(Number(audioVolumeSlider.value) / 100);
  syncAudioUi();
});
audioVolumeSlider.addEventListener("change", () => audioVolumeSlider.blur());
audioVolumeSlider.addEventListener("pointerup", () => audioVolumeSlider.blur());
syncAudioUi();

// 首次互動自動解鎖瀏覽器 AudioContext（相容 iOS Safari 與 Android Chrome）
const unlockOnce = () => sound.unlock();
window.addEventListener("pointerdown", unlockOnce, { passive: true });
window.addEventListener("touchstart", unlockOnce, { passive: true });
window.addEventListener("keydown", unlockOnce, { passive: true });

// ============================================================================
// 手機／平板多點觸控與全螢幕支援
// ============================================================================
const btnTouchMode = byId<HTMLButtonElement>("btn-touch-mode");
const touchModeTextEl = byId<HTMLSpanElement>("touch-mode-text");
const btnFullscreen = byId<HTMLButtonElement>("btn-fullscreen");

const touchControls = new TouchControlsManager(
  {
    root: byId<HTMLDivElement>("touch-controls"),
    steerPad: byId<HTMLDivElement>("touch-steer-pad"),
    btnSteerLeft: byId<HTMLDivElement>("touch-steer-left"),
    btnSteerRight: byId<HTMLDivElement>("touch-steer-right"),
    sliderTrack: byId<HTMLDivElement>("touch-slider-track"),
    sliderKnob: byId<HTMLDivElement>("touch-slider-knob"),
    btnGas: byId<HTMLDivElement>("touch-btn-gas"),
    btnBrake: byId<HTMLDivElement>("touch-btn-brake"),
    btnDrift: byId<HTMLDivElement>("touch-btn-drift"),
    btnNitro: byId<HTMLDivElement>("touch-btn-nitro"),
    btnToggleStyle: byId<HTMLButtonElement>("btn-touch-steer-style"),
    btnToggleAutoGas: byId<HTMLButtonElement>("btn-touch-autogas")
  },
  () => sound.unlock()
);

function syncTouchModeUi(): void {
  const mode = touchControls.prefs.displayMode;
  const enabled = touchControls.isEnabled();
  const modeLabel = mode === "auto" ? (enabled ? "觸控：自動(開)" : "觸控：自動") : mode === "on" ? "觸控：開啟" : "觸控：關閉";
  touchModeTextEl.textContent = modeLabel;
  btnTouchMode.classList.toggle("active", enabled);
  document.body.classList.toggle("touch-active", enabled);
}

btnTouchMode.addEventListener("click", () => {
  sound.unlock();
  sound.playUiClick();
  touchControls.cycleDisplayMode();
  syncTouchModeUi();
});
syncTouchModeUi();

// 全螢幕按鈕（Android / 平板 / 桌機支援；不支援的瀏覽器自動隱藏）
if (typeof document.documentElement.requestFullscreen !== "function") {
  btnFullscreen.style.display = "none";
} else {
  btnFullscreen.addEventListener("click", () => {
    sound.unlock();
    sound.playUiClick();
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  });
}

// ============================================================================
// 玩家選擇與狀態（自動載入車庫改裝存檔）
// ============================================================================
const savedGarage = loadSavedGarage();
let selectedVehicleId: VehicleId = savedGarage?.vehicleId ?? "formula";
let selectedPaintId = savedGarage?.paintId ?? "azure";
let selectedMods: CarModConfig = savedGarage?.mods ?? createDefaultCarMods();
let selectedMapId: MapId = "silver";
let selectedDifficulty: DifficultyId = "normal";
let selectedSpeedPreset: SpeedPresetId = "standard";
let selectedAiCount = GAME_CONFIG.defaultAiCount;
let selectedMpMaxPlayers = DEFAULT_MP_PLAYERS;

let gameMode: GameMode = "ai";
let raceState: RaceState = "menu";
let activeDifficulty: DifficultyId = "normal";
let activeSpeedPreset: SpeedPresetId = "standard";
let countdownTimer = 3.0;
let lastCountdownStep = 4;
let goBannerTimer = 0;
let raceElapsedTime = 0;
let finishHoldTimer = 0;
let menuOrbitAngle = 0.55;
let menuDragPauseTimer = 0;
let showroomRevTimer = 0;
let bannerInfoTimer = 0;
let firstFinisherAnnounced = false;

let currentTrack: TrackData | null = null;
let racers: Racer[] = [];
let localRacer: Racer | null = null;

function persistGarage(): void {
  saveGarage({
    vehicleId: selectedVehicleId,
    paintId: selectedPaintId,
    mods: selectedMods
  });
}

// ============================================================================
// Three.js 場景、燈光、鏡頭與特效池
// ============================================================================
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xdceaf7);
scene.fog = new THREE.Fog(0xdceaf7, 260, 980);

const BASE_FOV = 60;
const camera = new THREE.PerspectiveCamera(BASE_FOV, window.innerWidth / window.innerHeight, 0.5, 1500);

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isTouchCapableDevice() ? 1.35 : 1.5));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.06;
canvasWrap.appendChild(renderer.domElement);

// 展示間 360° 滑鼠／觸控拖曳旋轉賞車
let isDraggingOrbit = false;
let lastDragX = 0;
renderer.domElement.addEventListener("pointerdown", (e) => {
  if (raceState !== "menu") return;
  isDraggingOrbit = true;
  lastDragX = e.clientX;
  menuDragPauseTimer = 2.6;
});
window.addEventListener("pointermove", (e) => {
  if (!isDraggingOrbit || raceState !== "menu") return;
  const dx = e.clientX - lastDragX;
  lastDragX = e.clientX;
  menuOrbitAngle -= dx * 0.0085;
  menuDragPauseTimer = 2.6;
});
window.addEventListener("pointerup", () => {
  isDraggingOrbit = false;
});
window.addEventListener("pointercancel", () => {
  isDraggingOrbit = false;
});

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

function handleViewportResize(): void {
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (w <= 0 || h <= 0) return;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
}

window.addEventListener("resize", handleViewportResize);
window.addEventListener("orientationchange", () => {
  window.setTimeout(handleViewportResize, 120);
});
window.visualViewport?.addEventListener("resize", handleViewportResize);

// ============================================================================
// 自訂鍵盤快捷鍵系統（3 組鍵位、中文 IME 相容、Capture 優先攔截、防焦點劫持與即時測試）
// ============================================================================
const heldKeyCodes = new Set<string>();

const btnOpenKeybinds = byId<HTMLButtonElement>("btn-open-keybinds");
const btnOpenKeybindsInline = byId<HTMLButtonElement>("btn-open-keybinds-inline");
const keybindsModalEl = byId<HTMLDivElement>("keybinds-modal");
const btnKbClose = byId<HTMLButtonElement>("btn-kb-close");
const kbListEl = byId<HTMLDivElement>("kb-list");
const kbLiveStatusEl = byId<HTMLDivElement>("kb-live-status");
const hudDriftKeyLabelEl = byId<HTMLSpanElement>("hud-drift-key-label");
const hudNitroKeyLabelEl = byId<HTMLSpanElement>("hud-nitro-key-label");
const quickKeysStripEl = byId<HTMLDivElement>("quick-keys-strip");
const manualKbThrottleEl = byId<HTMLSpanElement>("manual-kb-throttle");
const manualKbBrakeEl = byId<HTMLSpanElement>("manual-kb-brake");
const manualKbSteerEl = byId<HTMLSpanElement>("manual-kb-steer");
const manualKbDriftEl = byId<HTMLSpanElement>("manual-kb-drift");
const manualKbNitroEl = byId<HTMLSpanElement>("manual-kb-nitro");
const manualKbMiscEl = byId<HTMLSpanElement>("manual-kb-misc");

let keybindsModalOpen = false;
let capturingKeyTarget: { action: KeyAction; slot: KeySlotIndex } | null = null;
let justCapturedKeyCode: string | null = null;
let kbFlashTimer: number | null = null;

function clearKeys(): void {
  heldKeyCodes.clear();
}

function getKeyboardState() {
  if (keybindsModalOpen || capturingKeyTarget) {
    return { up: false, down: false, left: false, right: false, drift: false, nitro: false };
  }
  return {
    up: keybinds.isAnyKeyHeld("throttle", heldKeyCodes),
    down: keybinds.isAnyKeyHeld("brake", heldKeyCodes),
    left: keybinds.isAnyKeyHeld("left", heldKeyCodes),
    right: keybinds.isAnyKeyHeld("right", heldKeyCodes),
    drift: keybinds.isAnyKeyHeld("drift", heldKeyCodes),
    nitro: keybinds.isAnyKeyHeld("nitro", heldKeyCodes)
  };
}

function renderKbdTags(labels: string[], extraClass = ""): string {
  const cls = extraClass ? ` class="${extraClass}"` : "";
  if (labels.length === 0) return `<kbd${cls}>未設定</kbd>`;
  return labels.map((l) => `<kbd${cls}>${escapeHtml(l)}</kbd>`).join(" ");
}

function syncKeybindLabels(): void {
  const driftLbl = keybinds.getPrimaryLabel("drift");
  const nitroLbl = keybinds.getPrimaryLabel("nitro");
  const muteLbl = keybinds.getPrimaryLabel("mute");
  const restartLbl = keybinds.getPrimaryLabel("restart");
  const steerPair = `${keybinds.getPrimaryLabel("throttle")}${keybinds.getPrimaryLabel("left")}${keybinds.getPrimaryLabel("brake")}${keybinds.getPrimaryLabel("right")}`;

  hudDriftKeyLabelEl.textContent = `甩尾集氣（${driftLbl} / B）`;
  hudNitroKeyLabelEl.textContent = `氮氣加速（${nitroLbl} / Y）`;
  const muted = sound.isMuted() || sound.getVolume() <= 0.01;
  btnHudMute.textContent = muted ? `🔇 已靜音 [${muteLbl}]` : `🔊 音效 [${muteLbl}]`;

  quickKeysStripEl.innerHTML = `
    <span><kbd>${escapeHtml(steerPair)}</kbd> 駕駛</span>
    <span><kbd class="k-gold">${escapeHtml(driftLbl)}</kbd> 甩尾</span>
    <span><kbd class="k-nitro">${escapeHtml(nitroLbl)}</kbd> 氮氣</span>
    <span><kbd>${escapeHtml(restartLbl)}</kbd> 重開</span>
  `;

  manualKbThrottleEl.innerHTML = renderKbdTags(keybinds.getAllLabels("throttle"));
  manualKbBrakeEl.innerHTML = renderKbdTags(keybinds.getAllLabels("brake"));
  manualKbSteerEl.innerHTML = renderKbdTags([
    ...keybinds.getAllLabels("left"),
    ...keybinds.getAllLabels("right")
  ]);
  manualKbDriftEl.innerHTML = renderKbdTags(keybinds.getAllLabels("drift"), "k-gold");
  manualKbNitroEl.innerHTML = renderKbdTags(keybinds.getAllLabels("nitro"), "k-nitro");
  manualKbMiscEl.innerHTML = renderKbdTags([
    ...keybinds.getAllLabels("mute"),
    ...keybinds.getAllLabels("restart")
  ]);
}

function setKbLiveStatus(message: string, tone: "normal" | "ok" | "warn" = "normal", showClearBtn = false): void {
  kbLiveStatusEl.className = `kb-live-status${tone === "ok" ? " ok" : tone === "warn" ? " warn" : ""}`;
  kbLiveStatusEl.innerHTML = `<span>${escapeHtml(message)}</span>${
    showClearBtn ? `<button id="btn-kb-clear-slot" class="mini-btn" type="button">清除此格鍵位</button>` : ""
  }`;
  if (showClearBtn) {
    const clearBtn = document.getElementById("btn-kb-clear-slot") as HTMLButtonElement | null;
    clearBtn?.addEventListener("click", (ev) => {
      ev.stopPropagation();
      if (!capturingKeyTarget) return;
      const cleared = keybinds.clearSlot(capturingKeyTarget.action, capturingKeyTarget.slot);
      capturingKeyTarget = null;
      if (cleared) {
        sound.playUiClick();
        setKbLiveStatus("已清除該鍵位（每個動作會自動保留至少 1 個有效按鍵）", "ok");
      } else {
        setKbLiveStatus("無法清除最後一個鍵位，請改綁其他按鍵或先設定其他格！", "warn");
      }
      renderKeybindsModal();
      syncKeybindLabels();
    });
  }
}

function flashKeybindMatch(action: KeyAction, code: string): void {
  const slots = keybinds.bindings[action];
  const slotIdx = slots.indexOf(code);
  if (slotIdx < 0) return;
  const btn = kbListEl.querySelector<HTMLButtonElement>(
    `[data-kb-action="${action}"][data-kb-slot="${slotIdx}"]`
  );
  if (!btn) return;
  kbListEl.querySelectorAll(".kb-slot-btn.flash-hit").forEach((el) => el.classList.remove("flash-hit"));
  btn.classList.add("flash-hit");
  if (kbFlashTimer != null) window.clearTimeout(kbFlashTimer);
  kbFlashTimer = window.setTimeout(() => btn.classList.remove("flash-hit"), 420);
}

const SLOT_PREFIXES = ["主", "副", "備"] as const;

function renderKeybindsModal(): void {
  kbListEl.innerHTML = KEY_ACTION_META.map((meta) => {
    const slots = keybinds.bindings[meta.key];
    const buttonsHtml = ([0, 1, 2] as KeySlotIndex[])
      .map((slotIdx) => {
        const k = slots[slotIdx];
        const listening =
          capturingKeyTarget?.action === meta.key && capturingKeyTarget?.slot === slotIdx;
        const label = listening ? "請按鍵盤..." : `${SLOT_PREFIXES[slotIdx]}：${formatKeyCode(k)}`;
        return `
          <button
            type="button"
            class="kb-slot-btn ${listening ? "listening" : !k ? "empty" : ""}"
            data-kb-action="${meta.key}"
            data-kb-slot="${slotIdx}"
            title="左鍵點擊改鍵；右鍵快速清除"
          >${escapeHtml(label)}</button>
        `;
      })
      .join("");
    return `
      <div class="kb-row">
        <div>
          <div class="kb-name">${meta.label}</div>
          <div class="kb-desc">${meta.desc}</div>
        </div>
        ${buttonsHtml}
      </div>
    `;
  }).join("");

  kbListEl.querySelectorAll<HTMLButtonElement>("[data-kb-action]").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.blur();
      sound.playUiClick();
      const action = btn.dataset.kbAction as KeyAction;
      const slot = Math.min(2, Math.max(0, Number(btn.dataset.kbSlot) || 0)) as KeySlotIndex;
      if (capturingKeyTarget?.action === action && capturingKeyTarget?.slot === slot) {
        capturingKeyTarget = null;
        setKbLiveStatus("已取消改鍵，直接按鍵盤任一鍵可測試訊號。");
      } else {
        capturingKeyTarget = { action, slot };
        const meta = KEY_ACTION_META.find((m) => m.key === action);
        const canClear = keybinds.getActiveKeys(action).length > 1 && keybinds.bindings[action][slot] !== "";
        setKbLiveStatus(
          `正在為「${meta?.label ?? action}（${SLOT_PREFIXES[slot]}鍵）」偵測按鍵，請直接按下鍵盤（ESC 取消）...`,
          "normal",
          canClear
        );
      }
      renderKeybindsModal();
    });

    btn.addEventListener("contextmenu", (ev) => {
      ev.preventDefault();
      btn.blur();
      const action = btn.dataset.kbAction as KeyAction;
      const slot = Math.min(2, Math.max(0, Number(btn.dataset.kbSlot) || 0)) as KeySlotIndex;
      capturingKeyTarget = null;
      if (keybinds.clearSlot(action, slot)) {
        sound.playUiClick();
        setKbLiveStatus("已右鍵清除該鍵位。", "ok");
        renderKeybindsModal();
        syncKeybindLabels();
      } else {
        setKbLiveStatus("每個動作至少需保留 1 個鍵位。", "warn");
      }
    });
  });
}

function openKeybindsModal(): void {
  sound.unlock();
  sound.playUiClick();
  clearKeys();
  if (document.activeElement instanceof HTMLElement) {
    document.activeElement.blur();
  }
  capturingKeyTarget = null;
  keybindsModalOpen = true;
  keybindsModalEl.style.display = "flex";
  setKbLiveStatus("即時按鍵測試：在此視窗直接按任意鍵，即可驗證瀏覽器收到的鍵碼與對應動作");
  renderKeybindsModal();
}

function closeKeybindsModal(): void {
  sound.playUiClick();
  capturingKeyTarget = null;
  justCapturedKeyCode = null;
  keybindsModalOpen = false;
  keybindsModalEl.style.display = "none";
}

btnOpenKeybinds.addEventListener("click", () => {
  btnOpenKeybinds.blur();
  openKeybindsModal();
});
btnOpenKeybindsInline.addEventListener("click", () => {
  btnOpenKeybindsInline.blur();
  openKeybindsModal();
});
btnKbClose.addEventListener("click", closeKeybindsModal);
keybindsModalEl.addEventListener("click", (e) => {
  if (e.target === keybindsModalEl) closeKeybindsModal();
});
keybindsModalEl.querySelectorAll<HTMLButtonElement>("[data-kbpreset]").forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.blur();
    sound.playUiClick();
    capturingKeyTarget = null;
    keybinds.applyPreset(btn.dataset.kbpreset as KeyPresetId);
    setKbLiveStatus(`已套用預設配置「${btn.textContent?.trim() ?? ""}」並自動存檔！`, "ok");
    renderKeybindsModal();
    syncKeybindLabels();
  });
});

syncKeybindLabels();

const TEXT_INPUT_TYPES = new Set(["text", "search", "email", "password", "url", "tel", "number"]);

function isTypingInInput(e: KeyboardEvent): boolean {
  const target = (e.target as HTMLElement | null) ?? (document.activeElement as HTMLElement | null);
  if (!target) return false;
  if (target.isContentEditable) return true;
  const tag = target.tagName?.toUpperCase() ?? "";
  if (tag === "TEXTAREA") return true;
  if (tag === "INPUT") {
    const inputType = ((target as HTMLInputElement).type || "text").toLowerCase();
    // 只有文字輸入框會暫停快捷鍵；音量/手把滑桿 (<input type="range">) 絕對不可鎖死鍵盤！
    return TEXT_INPUT_TYPES.has(inputType);
  }
  return false;
}

window.addEventListener(
  "keydown",
  (e) => {
    const code = getNormalizedKeyCode(e);

    if (capturingKeyTarget) {
      e.preventDefault();
      e.stopPropagation();
      if (!code) {
        setKbLiveStatus("未能辨識該按鍵，請換另一個鍵再試一次。", "warn");
        return;
      }
      justCapturedKeyCode = code;
      if (code === "Escape") {
        capturingKeyTarget = null;
        setKbLiveStatus("已取消改鍵。");
        renderKeybindsModal();
        return;
      }
      const meta = KEY_ACTION_META.find((m) => m.key === capturingKeyTarget!.action);
      keybinds.setBinding(capturingKeyTarget.action, capturingKeyTarget.slot, code);
      sound.playUpgradeWrench();
      const warn = getReservedKeyWarning(code);
      if (warn) {
        setKbLiveStatus(`已綁定「${meta?.label ?? ""}」為 ${formatKeyCode(code)}（${code}）。${warn}`, "warn");
      } else {
        setKbLiveStatus(`已成功綁定「${meta?.label ?? ""}」→ ${formatKeyCode(code)}（${code}）！`, "ok");
      }
      capturingKeyTarget = null;
      renderKeybindsModal();
      syncKeybindLabels();
      return;
    }

    if (keybindsModalOpen) {
      if (code === "Escape") {
        e.preventDefault();
        closeKeybindsModal();
        return;
      }
      if (code) {
        e.preventDefault();
        const matched = keybinds.findActionForCode(code);
        if (matched) {
          const meta = KEY_ACTION_META.find((m) => m.key === matched);
          setKbLiveStatus(
            `偵測到按鍵：${formatKeyCode(code)}（${code}）→ 對應「${meta?.label ?? matched}」`,
            "ok"
          );
          flashKeybindMatch(matched, code);
        } else {
          setKbLiveStatus(`偵測到按鍵：${formatKeyCode(code)}（${code}）→ 目前尚未綁定任何動作`);
        }
      }
      return;
    }

    if (gamepadModalOpen) {
      if (code === "Escape") {
        e.preventDefault();
        closeGamepadModal();
      }
      return;
    }

    if (!code) return;
    if (isTypingInInput(e)) return;

    if (keybinds.shouldPreventDefault(code)) {
      e.preventDefault();
      // 若焦點停留在畫面上某顆按鈕（例如靜音鈕），攔截空白鍵/Enter 避免誤觸按鈕
      if (
        (code === "Space" || code === "Enter" || code === "NumpadEnter") &&
        document.activeElement instanceof HTMLButtonElement
      ) {
        document.activeElement.blur();
      }
    }

    if (!e.repeat && keybinds.matches("mute", code)) {
      handleToggleMute();
      syncKeybindLabels();
      return;
    }

    if (!e.repeat && keybinds.matches("restart", code)) {
      if (raceState === "racing" || raceState === "countdown" || raceState === "finished") {
        if (gameMode === "ai") {
          startSinglePlayerRace();
        } else if (gameMode === "mp" && mp.active && mp.isHost && raceState === "finished") {
          mp.hostStartRace(selectedMapId, selectedSpeedPreset);
        } else if (gameMode === "mp") {
          showTempBanner("多人連線進行中無法單獨重開，請等完賽由房主重開。", 2.4);
        }
        return;
      }
    }

    heldKeyCodes.add(code);
  },
  { capture: true, passive: false }
);

window.addEventListener(
  "keyup",
  (e) => {
    const code = getNormalizedKeyCode(e);
    if (justCapturedKeyCode && code === justCapturedKeyCode) {
      e.preventDefault();
      e.stopPropagation();
      justCapturedKeyCode = null;
      return;
    }
    if (code) {
      heldKeyCodes.delete(code);
      if (
        !isTypingInInput(e) &&
        !keybindsModalOpen &&
        (code === "AltLeft" || code === "AltRight") &&
        keybinds.findActionForCode(code) !== null
      ) {
        e.preventDefault();
      }
    }
  },
  { capture: true, passive: false }
);

window.addEventListener("blur", clearKeys);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) clearKeys();
});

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

function createAiMods(
  index: number,
  themeCss: string,
  difficulty: DifficultyId,
  playerMods: CarModConfig
): CarModConfig {
  const mods = createDefaultCarMods();
  const spoilers: SpoilerId[] = ["stock", "gt", "ducktail", "gt"];
  const kits: BodyKitId[] = ["stock", "street", "widebody", "street"];
  const rims: RimStyleId[] = ["five", "mesh", "aero"];
  const exhausts: ExhaustId[] = ["dual", "quad", "center"];
  mods.visual.spoiler = spoilers[index % spoilers.length];
  mods.visual.bodyKit = kits[index % kits.length];
  mods.visual.rimStyle = rims[index % rims.length];
  mods.visual.rimColor = themeCss;
  mods.visual.exhaust = exhausts[index % exhausts.length];
  mods.visual.underglow = index % 3 === 0 ? "cyan" : "none";

  // 依玩家改裝等級與所選難度同步強化電腦車性能（車神難度一律接近或達到全滿 Lv.3！）
  const diff = DIFFICULTY_PRESETS[difficulty] ?? DIFFICULTY_PRESETS.normal;
  const p = playerMods.perf;
  const minFloor = difficulty === "pro" ? 3 : difficulty === "hard" ? 2 : difficulty === "normal" ? 1 : 0;
  const scaleLv = (playerLv: number) =>
    clamp(Math.max(minFloor, Math.round(playerLv * diff.modScale)), 0, 3);

  mods.perf = {
    engine: scaleLv(p.engine),
    drift: scaleLv(p.drift),
    tires: scaleLv(p.tires),
    nitro: scaleLv(p.nitro),
    weight: scaleLv(p.weight)
  };
  return mods;
}

function createRacerEntity(opts: {
  id: string;
  name: string;
  type: "local" | "ai" | "remote";
  vehicleId: VehicleId;
  theme: PaintTheme;
  mods: CarModConfig;
  slotIndex: number;
  totalCount: number;
  aiSpeedScale: number;
}): Racer {
  if (!currentTrack) throw new Error("Track not loaded");
  const vehicleDef = getVehicleDef(opts.vehicleId);
  const spawn = getStartSlotTransform(currentTrack, opts.slotIndex, opts.totalCount);
  const label = opts.type === "local" ? null : opts.name;
  const visual = createRaceCarMesh(vehicleDef.id, opts.theme, label, opts.mods);
  scene.add(visual.root);

  const startTrackIdx = Math.floor(spawn.u * currentTrack.samples.length) % currentTrack.samples.length;

  const racer: Racer = {
    id: opts.id,
    name: opts.name,
    type: opts.type,
    vehicleDef,
    mods: cloneCarMods(opts.mods),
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

  // 幻彩流光底盤燈動態變色
  if (racer.visual.underglowMode === "rainbow" && racer.visual.underglowMats.length > 0) {
    const hue = (animTime * 0.22 + racer.hoverPhase * 0.1) % 1;
    for (const mat of racer.visual.underglowMats) {
      mat.color.setHSL(hue, 0.95, 0.58);
    }
  }

  if (racer.isBraking) {
    racer.visual.taillightMat.color.setHex(0xff1e1e);
  } else if (racer.isDrifting) {
    racer.visual.taillightMat.color.setHex(racer.driftCharge >= DRIFT_TIER2_TIME ? 0xfde047 : 0xf97316);
  } else {
    racer.visual.taillightMat.color.setHex(0x991b1b);
  }

  const showroomRevActive = raceState === "menu" && racer.type === "local" && showroomRevTimer > 0;
  const nitroActive = racer.isNitro || racer.netTargetNitro;
  const miniBoostActive = racer.boostTimer > 0 || racer.netTargetBoostTier > 0 || showroomRevActive;
  const tier = showroomRevActive ? 2 : racer.boostTimer > 0 ? racer.boostTier : racer.netTargetBoostTier;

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
function getTotalModLevel(mods: CarModConfig): number {
  const p = mods.perf;
  return p.engine + p.drift + p.tires + p.nitro + p.weight;
}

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
    mods: selectedMods,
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
  const eff = computeEffectiveStats(v, selectedMods);
  const totalLv = getTotalModLevel(selectedMods);

  summaryCarNameEl.textContent = v.name;
  summaryModBadgeEl.textContent = totalLv > 0 ? `已改裝 Lv.${totalLv} ›` : "改裝車庫 ›";
  spotlightEnEl.textContent = v.enName;
  spotlightZhEl.textContent = v.name;
  spotlightTagEl.textContent = totalLv > 0 ? `改裝 Lv.${totalLv} / 15` : v.tag;

  statSpeedEl.style.width = `${eff.speed}%`;
  statAccelEl.style.width = `${eff.accel}%`;
  statHandlingEl.style.width = `${eff.handling}%`;
  statDriftEl.style.width = `${eff.drift}%`;
  statSpeedValEl.textContent = String(eff.speed);
  statAccelValEl.textContent = String(eff.accel);
  statHandlingValEl.textContent = String(eff.handling);
  statDriftValEl.textContent = String(eff.drift);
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
  onRosterChange: (roster, isHost, myId, maxPlayers) => {
    mpPlayerListEl.innerHTML = roster
      .map((p, idx) => {
        const paint = getPaintTheme(p.paintId);
        const vName = getVehicleDef(p.vehicleId).name;
        const tag = idx === 0 ? "（房主）" : "";
        const meTag = p.id === myId ? " ← 你" : "";
        return `<li><span class="color-dot" style="background:${paint.css};"></span>${idx + 1}. ${escapeHtml(p.name)}${tag} · ${escapeHtml(vName)}${meTag}</li>`;
      })
      .join("");

    mpMaxGroupEl.style.display = isHost ? "block" : "none";
    if (isHost) {
      btnMpStart.style.display = "block";
      const enough = roster.length >= 2;
      btnMpStart.disabled = !enough;
      btnMpStart.textContent = enough
        ? `開始連線比賽（目前 ${roster.length} / ${maxPlayers} 人）`
        : `開始連線比賽（需至少 2 人 · 上限 ${maxPlayers} 人）`;
    } else {
      btnMpStart.style.display = "none";
    }
  },
  onDisconnectedToMenu: () => {
    mpRoomCodeBoxEl.style.display = "none";
    mpLobbyActionsEl.style.display = "none";
    mpChoiceRowEl.style.display = "flex";
    mpMaxGroupEl.style.display = "block";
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
  sound.unlock();
  sound.playUiClick();
  mp.leave();
  mpRoomCodeBoxEl.style.display = "none";
  mpLobbyActionsEl.style.display = "none";
  mpChoiceRowEl.style.display = "flex";
  mpMaxGroupEl.style.display = "block";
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
        mods: selectedMods,
        slotIndex: slot,
        totalCount,
        aiSpeedScale: 1.0
      });
      racers.push(me);
      localRacer = me;
    } else {
      // 前排對手節奏更緊湊、實力強勁，避免電腦掉隊過遠
      const spread = aiCount > 1 ? ((aiCount - 1 - aiCreated) / (aiCount - 1) - 0.35) * 0.08 : 0.02;
      const aiRatio = clamp(diffPreset.aiRatio + spread, 0.72, 1.15);
      const aiVehicle = VEHICLE_DEFS[(aiCreated + 1) % VEHICLE_DEFS.length].id;
      const aiTheme = AI_PAINTS[aiCreated % AI_PAINTS.length];
      const bot = createRacerEntity({
        id: `ai-${aiCreated + 1}`,
        name: AI_CALLSIGNS[aiCreated % AI_CALLSIGNS.length],
        type: "ai",
        vehicleId: aiVehicle,
        theme: aiTheme,
        mods: createAiMods(aiCreated, aiTheme.css, activeDifficulty, selectedMods),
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
  sound.unlock();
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
      mods: isMe ? selectedMods : sanitizeCarMods(p.mods),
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
  touchControls.setRaceVisible(true);
  effects.clear();
  mp.resetSyncTimer();
  if (document.activeElement instanceof HTMLElement) {
    document.activeElement.blur();
  }

  raceState = "countdown";
  countdownTimer = 3.0;
  lastCountdownStep = 4;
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
  sound.playUiClick();
  sound.silenceContinuous();
  touchControls.setRaceVisible(false);
  mp.leave();
  mpRoomCodeBoxEl.style.display = "none";
  mpLobbyActionsEl.style.display = "none";
  mpChoiceRowEl.style.display = "flex";
  mpMaxGroupEl.style.display = "block";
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
  const modSpeedMult = computeModMultipliers(localRacer.mods).speedMult;
  const refMax = GAME_CONFIG.maxSpeed * sPreset.speedMult * localRacer.vehicleDef.speedMult * modSpeedMult;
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
  touchControls.setRaceVisible(false);
  sound.silenceContinuous();
  hudEl.style.display = "none";
  countdownOverlayEl.style.display = "none";
  resultScreenEl.style.display = "flex";
  const sorted = getSortedRacers();
  const winner = sorted[0];
  const iWon = !!(localRacer && winner && winner.id === localRacer.id && localRacer.finished);
  sound.playFinish(iWon);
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
// 主選單分頁、車庫自由改裝工坊與互動綁定
// ============================================================================
function switchMenuTab(tabName: string): void {
  document.querySelectorAll<HTMLButtonElement>(".nav-tab").forEach((b) => {
    b.classList.toggle("active", b.dataset.tab === tabName);
  });
  document.querySelectorAll<HTMLElement>(".tab-pane").forEach((p) => {
    p.classList.toggle("active", p.dataset.pane === tabName);
  });
}

function switchGarageSubtab(subName: string): void {
  document.querySelectorAll<HTMLButtonElement>(".subtab-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.gsub === subName);
  });
  document.querySelectorAll<HTMLElement>(".gsub-pane").forEach((p) => {
    p.classList.toggle("active", p.dataset.gpane === subName);
  });
}

document.querySelectorAll<HTMLButtonElement>(".nav-tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    sound.playUiClick();
    switchMenuTab(btn.dataset.tab || "race");
  });
});

document.querySelectorAll<HTMLButtonElement>(".subtab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    sound.playUiClick();
    switchGarageSubtab(btn.dataset.gsub || "base");
  });
});

chipGotoGarage.addEventListener("click", () => {
  sound.playUiClick();
  switchMenuTab("garage");
});
chipGotoTracks.addEventListener("click", () => {
  sound.playUiClick();
  switchMenuTab("tracks");
});

function triggerShowroomRev(): void {
  showroomRevTimer = 0.72;
  sound.playGarageRev(selectedMods.visual.engineTone, selectedMods.perf.engine);
}

btnRevPreview.addEventListener("click", triggerShowroomRev);

function applyGarageChange(revSound = false): void {
  persistGarage();
  setupShowroomPreview();
  mp.updateMyLoadout(selectedVehicleId, selectedPaintId, selectedMods);
  if (revSound) {
    triggerShowroomRev();
  } else {
    sound.playUpgradeWrench();
  }
}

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
      applyGarageChange(false);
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
      applyGarageChange(false);
    });
  });
}

function renderVisualModsPanel(): void {
  const v = selectedMods.visual;

  visualModsPanelEl.innerHTML = `
    <div class="mod-group">
      <div class="mod-group-title">尾翼樣式</div>
      <div class="mod-pill-grid">
        ${SPOILER_OPTIONS.map(
          (o) => `<button type="button" class="mod-pill ${v.spoiler === o.id ? "selected" : ""}" data-spoiler="${o.id}">${o.label}</button>`
        ).join("")}
      </div>
    </div>

    <div class="mod-group">
      <div class="mod-group-title">空力寬體套件</div>
      <div class="mod-pill-grid">
        ${BODYKIT_OPTIONS.map(
          (o) => `<button type="button" class="mod-pill ${v.bodyKit === o.id ? "selected" : ""}" data-bodykit="${o.id}">${o.label}</button>`
        ).join("")}
      </div>
    </div>

    <div class="mod-group">
      <div class="mod-group-title">懸吊姿態 ／ 外八傾角</div>
      <div class="mod-pill-grid">
        ${STANCE_OPTIONS.map(
          (o) => `<button type="button" class="mod-pill ${v.stance === o.id ? "selected" : ""}" data-stance="${o.id}">${o.label}</button>`
        ).join("")}
      </div>
    </div>

    <div class="mod-group">
      <div class="mod-group-title">輪框樣式與配色</div>
      <div class="mod-pill-grid" style="margin-bottom:8px;">
        ${RIM_STYLE_OPTIONS.map(
          (o) => `<button type="button" class="mod-pill ${v.rimStyle === o.id ? "selected" : ""}" data-rimstyle="${o.id}">${o.label}</button>`
        ).join("")}
      </div>
      <div class="mod-pill-grid">
        ${RIM_COLOR_OPTIONS.map(
          (o) => `<button type="button" class="mod-pill ${v.rimColor.toLowerCase() === o.id.toLowerCase() ? "selected" : ""}" data-rimcolor="${o.id}"><span class="mini-dot" style="background:${o.css};"></span>${o.label}</button>`
        ).join("")}
      </div>
    </div>

    <div class="mod-group">
      <div class="mod-group-title">車底霓虹燈</div>
      <div class="mod-pill-grid">
        ${UNDERGLOW_OPTIONS.map(
          (o) => `<button type="button" class="mod-pill ${v.underglow === o.id ? "selected" : ""}" data-underglow="${o.id}"><span class="mini-dot" style="background:${o.css};"></span>${o.label}</button>`
        ).join("")}
      </div>
    </div>

    <div class="mod-group">
      <div class="mod-group-title">排氣尾管與引擎聲浪</div>
      <div class="mod-pill-grid" style="margin-bottom:8px;">
        ${EXHAUST_OPTIONS.map(
          (o) => `<button type="button" class="mod-pill ${v.exhaust === o.id ? "selected" : ""}" data-exhaust="${o.id}">${o.label}</button>`
        ).join("")}
      </div>
      <div class="mod-pill-grid">
        ${ENGINE_TONE_OPTIONS.map(
          (o) => `<button type="button" class="mod-pill ${v.engineTone === o.id ? "selected" : ""}" data-tone="${o.id}">🔊 ${o.label}</button>`
        ).join("")}
      </div>
    </div>
  `;

  visualModsPanelEl.querySelectorAll<HTMLButtonElement>("[data-spoiler]").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedMods.visual.spoiler = btn.dataset.spoiler as SpoilerId;
      renderVisualModsPanel();
      applyGarageChange(false);
    });
  });
  visualModsPanelEl.querySelectorAll<HTMLButtonElement>("[data-bodykit]").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedMods.visual.bodyKit = btn.dataset.bodykit as BodyKitId;
      renderVisualModsPanel();
      applyGarageChange(false);
    });
  });
  visualModsPanelEl.querySelectorAll<HTMLButtonElement>("[data-stance]").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedMods.visual.stance = btn.dataset.stance as StanceId;
      renderVisualModsPanel();
      applyGarageChange(false);
    });
  });
  visualModsPanelEl.querySelectorAll<HTMLButtonElement>("[data-rimstyle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedMods.visual.rimStyle = btn.dataset.rimstyle as RimStyleId;
      renderVisualModsPanel();
      applyGarageChange(false);
    });
  });
  visualModsPanelEl.querySelectorAll<HTMLButtonElement>("[data-rimcolor]").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedMods.visual.rimColor = btn.dataset.rimcolor || "#38bdf8";
      renderVisualModsPanel();
      applyGarageChange(false);
    });
  });
  visualModsPanelEl.querySelectorAll<HTMLButtonElement>("[data-underglow]").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedMods.visual.underglow = btn.dataset.underglow as UnderglowId;
      renderVisualModsPanel();
      applyGarageChange(false);
    });
  });
  visualModsPanelEl.querySelectorAll<HTMLButtonElement>("[data-exhaust]").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedMods.visual.exhaust = btn.dataset.exhaust as ExhaustId;
      renderVisualModsPanel();
      applyGarageChange(true);
    });
  });
  visualModsPanelEl.querySelectorAll<HTMLButtonElement>("[data-tone]").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedMods.visual.engineTone = btn.dataset.tone as EngineToneId;
      renderVisualModsPanel();
      applyGarageChange(true);
    });
  });
}

function renderPerfModsPanel(): void {
  perfPresetsRowEl.innerHTML = MOD_PRESETS.map(
    (pr) => `<button type="button" class="preset-btn" data-preset="${pr.id}">${pr.label}</button>`
  ).join("");

  perfPresetsRowEl.querySelectorAll<HTMLButtonElement>("[data-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const found = MOD_PRESETS.find((p) => p.id === btn.dataset.preset);
      if (!found) return;
      selectedMods = cloneCarMods(found.mods);
      renderVisualModsPanel();
      renderPerfModsPanel();
      applyGarageChange(true);
    });
  });

  perfModsPanelEl.innerHTML = PERF_UPGRADE_DEFS.map((def) => {
    const curLv = selectedMods.perf[def.key];
    return `
      <div class="perf-card">
        <div class="perf-head">
          <span class="perf-name">${def.name}</span>
          <span class="perf-lv-badge ${curLv >= 3 ? "max" : ""}">Lv.${curLv} · ${def.levels[curLv]}</span>
        </div>
        <div class="perf-desc">${def.desc}</div>
        <div class="perf-levels">
          ${def.levels
            .map(
              (lvLabel, lvIdx) => `
              <button type="button" class="lv-btn ${curLv === lvIdx ? "selected" : ""}" data-pkey="${def.key}" data-plv="${lvIdx}">
                Lv.${lvIdx}<br />${lvLabel}
              </button>`
            )
            .join("")}
        </div>
      </div>
    `;
  }).join("");

  perfModsPanelEl.querySelectorAll<HTMLButtonElement>("[data-pkey]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.pkey as keyof CarPerformanceMods;
      const lv = Number(btn.dataset.plv) || 0;
      selectedMods.perf[key] = clamp(lv, 0, 3);
      renderPerfModsPanel();
      applyGarageChange(key === "engine");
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
      sound.playUiClick();
      selectedMapId = btn.dataset.map as MapId;
      renderMapPicker();
      loadMap(selectedMapId);
      setupShowroomPreview();
    });
  });
}

diffPillsEl.querySelectorAll<HTMLButtonElement>("[data-diff]").forEach((btn) => {
  btn.addEventListener("click", () => {
    sound.playUiClick();
    selectedDifficulty = btn.dataset.diff as DifficultyId;
    diffPillsEl.querySelectorAll(".seg-btn").forEach((b) => b.classList.remove("selected"));
    btn.classList.add("selected");
    updateStartCtaSub();
  });
});

speedPillsEl.querySelectorAll<HTMLButtonElement>("[data-speed]").forEach((btn) => {
  btn.addEventListener("click", () => {
    sound.playUiClick();
    selectedSpeedPreset = btn.dataset.speed as SpeedPresetId;
    speedPillsEl.querySelectorAll(".seg-btn").forEach((b) => b.classList.remove("selected"));
    btn.classList.add("selected");
    updateStartCtaSub();
  });
});

aiCountPillsEl.querySelectorAll<HTMLButtonElement>("[data-count]").forEach((btn) => {
  btn.addEventListener("click", () => {
    sound.playUiClick();
    selectedAiCount = Number(btn.dataset.count) || 12;
    aiCountPillsEl.querySelectorAll(".seg-btn").forEach((b) => b.classList.remove("selected"));
    btn.classList.add("selected");
    updateStartCtaSub();
  });
});

btnStartAi.addEventListener("click", startSinglePlayerRace);

mpMaxPillsEl.querySelectorAll<HTMLButtonElement>("[data-mpmax]").forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.blur();
    sound.playUiClick();
    selectedMpMaxPlayers = Number(btn.dataset.mpmax) || DEFAULT_MP_PLAYERS;
    mpMaxPillsEl.querySelectorAll(".seg-btn").forEach((b) => b.classList.remove("selected"));
    btn.classList.add("selected");
    if (mp.active && mp.isHost) {
      mp.setMaxPlayers(selectedMpMaxPlayers);
    }
  });
});

btnMpHost.addEventListener("click", () => {
  sound.playUiClick();
  const myName = mpNameInput.value.trim() || "房主車手";
  mp.createRoom(myName, selectedVehicleId, selectedPaintId, selectedMods, selectedMpMaxPlayers);
});

btnMpJoin.addEventListener("click", () => {
  sound.playUiClick();
  const myName = mpNameInput.value.trim() || "挑戰車手";
  mpChoiceRowEl.style.display = "none";
  mpMaxGroupEl.style.display = "none";
  mpLobbyActionsEl.style.display = "flex";
  btnMpStart.style.display = "none";
  mp.joinRoom(mpCodeInput.value, myName, selectedVehicleId, selectedPaintId, selectedMods);
});

btnMpCopy.addEventListener("click", () => {
  sound.playUiClick();
  if (!mp.roomCode || !navigator.clipboard?.writeText) return;
  navigator.clipboard.writeText(mp.roomCode).then(() => {
    btnMpCopy.textContent = "已複製！";
    setTimeout(() => { btnMpCopy.textContent = "複製代碼"; }, 1400);
  }).catch(() => {});
});

btnMpCopyLink.addEventListener("click", () => {
  sound.playUiClick();
  if (!mp.roomCode || !navigator.clipboard?.writeText) return;
  const inviteUrl = new URL(window.location.href);
  inviteUrl.searchParams.set("room", mp.roomCode);
  navigator.clipboard.writeText(inviteUrl.toString()).then(() => {
    btnMpCopyLink.textContent = "已複製連結！";
    setTimeout(() => { btnMpCopyLink.textContent = "複製邀請連結"; }, 1600);
  }).catch(() => {});
});

btnMpStart.addEventListener("click", () => {
  sound.playUiClick();
  mp.hostStartRace(selectedMapId, selectedSpeedPreset);
});

btnMpLeave.addEventListener("click", () => {
  sound.playUiClick();
  mp.leave();
  mpRoomCodeBoxEl.style.display = "none";
  mpLobbyActionsEl.style.display = "none";
  mpChoiceRowEl.style.display = "flex";
  mpMaxGroupEl.style.display = "block";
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
// 遊戲手把支援（Xbox / PS / Switch Pro 類比駕駛＋震動＋選單導覽）
// ============================================================================
const MENU_TAB_ORDER = ["race", "garage", "tracks", "online", "controls"] as const;
let gpFocusedEl: HTMLElement | null = null;

function clearGamepadFocus(): void {
  if (gpFocusedEl) {
    gpFocusedEl.classList.remove("gp-focus");
    gpFocusedEl = null;
  }
}

window.addEventListener("pointermove", clearGamepadFocus, { passive: true });

function getActiveMenuButtons(): HTMLButtonElement[] {
  const activePane = document.querySelector<HTMLElement>(".tab-pane.active");
  if (!activePane) return [];
  const list = Array.from(activePane.querySelectorAll<HTMLButtonElement>("button:not(:disabled)"));
  return list.filter((btn) => btn.offsetParent !== null);
}

function setGamepadFocus(el: HTMLElement | null): void {
  clearGamepadFocus();
  if (!el) return;
  gpFocusedEl = el;
  gpFocusedEl.classList.add("gp-focus");
  gpFocusedEl.scrollIntoView({ block: "nearest", behavior: "smooth" });
}

function getCurrentMenuTabIndex(): number {
  const active = document.querySelector<HTMLButtonElement>(".nav-tab.active");
  const tabName = active?.dataset.tab || "race";
  const idx = MENU_TAB_ORDER.indexOf(tabName as (typeof MENU_TAB_ORDER)[number]);
  return idx >= 0 ? idx : 0;
}

const gamepadPillBtn = byId<HTMLButtonElement>("gamepad-pill");
const btnOpenGpModal = byId<HTMLButtonElement>("btn-open-gp-modal");
const gamepadModalEl = byId<HTMLDivElement>("gamepad-modal");
const btnGpClose = byId<HTMLButtonElement>("btn-gp-close");
const gpStatusBannerEl = byId<HTMLDivElement>("gp-status-banner");
const gpDeviceListEl = byId<HTMLDivElement>("gp-device-list");
const btnGpRescan = byId<HTMLButtonElement>("btn-gp-rescan");
const btnGpRumbleTest = byId<HTMLButtonElement>("btn-gp-rumble-test");
const gpMeterSteerEl = byId<HTMLDivElement>("gp-meter-steer");
const gpMeterSteerTxtEl = byId<HTMLSpanElement>("gp-meter-steer-txt");
const gpMeterThrottleEl = byId<HTMLDivElement>("gp-meter-throttle");
const gpMeterThrottleTxtEl = byId<HTMLSpanElement>("gp-meter-throttle-txt");
const gpMeterBrakeEl = byId<HTMLDivElement>("gp-meter-brake");
const gpMeterBrakeTxtEl = byId<HTMLSpanElement>("gp-meter-brake-txt");
const gpFlagDriftEl = byId<HTMLSpanElement>("gp-flag-drift");
const gpFlagNitroEl = byId<HTMLSpanElement>("gp-flag-nitro");
const gpRawReadoutEl = byId<HTMLSpanElement>("gp-raw-readout");
const gpPresetPillsEl = byId<HTMLDivElement>("gp-preset-pills");
const gpBindGridEl = byId<HTMLDivElement>("gp-bind-grid");
const gpDeadzoneSlider = byId<HTMLInputElement>("gp-deadzone-slider");
const gpDeadzoneValEl = byId<HTMLElement>("gp-deadzone-val");
const gpSensSlider = byId<HTMLInputElement>("gp-sens-slider");
const gpSensValEl = byId<HTMLElement>("gp-sens-val");
const btnGpToggleRumble = byId<HTMLButtonElement>("btn-gp-toggle-rumble");
const btnGpInvertSteer = byId<HTMLButtonElement>("btn-gp-invert-steer");

let gamepadModalOpen = false;
let listeningAction: GamepadActionKey | null = null;
let lastRenderedDeviceKey = "";

const GP_ACTION_META: { key: GamepadActionKey; label: string }[] = [
  { key: "throttle", label: "油門加速" },
  { key: "brake", label: "煞車 / 倒車" },
  { key: "drift", label: "街頭甩尾" },
  { key: "nitro", label: "氮氣加速" }
];

const gamepad = new GamepadManager({
  onConnectionChange: (connected, label) => {
    if (connected) {
      gamepadPillEl.classList.add("connected");
      gamepadPillTextEl.textContent = label || "手把已連線";
      sound.playUiClick();
      if (raceState !== "menu") {
        showTempBanner(`🎮 已連線手把：${label || "遊戲手把"}`, 2.8);
      }
    } else {
      gamepadPillEl.classList.remove("connected");
      gamepadPillTextEl.textContent = "連接手把";
      clearGamepadFocus();
      if (raceState !== "menu") {
        showTempBanner("🎮 手把已斷線，可改用鍵盤繼續駕駛", 2.8);
      }
    }
    if (gamepadModalOpen) {
      lastRenderedDeviceKey = "";
      refreshGamepadModalLive();
    }
  }
});

function renderGamepadSettingsUi(): void {
  const s = gamepad.settings;
  gpPresetPillsEl.querySelectorAll<HTMLButtonElement>("[data-gppreset]").forEach((btn) => {
    btn.classList.toggle("selected", btn.dataset.gppreset === s.preset);
  });

  gpBindGridEl.innerHTML = GP_ACTION_META.map((item) => {
    const isListening = listeningAction === item.key;
    const valLabel = formatBindingLabel(s.bindings[item.key], s.preset);
    return `
      <div class="gp-bind-row">
        <div>
          <div class="gp-bind-name">${item.label}</div>
          <div class="gp-bind-val">${escapeHtml(valLabel)}</div>
        </div>
        <button type="button" class="gp-bind-btn ${isListening ? "listening" : ""}" data-bind-action="${item.key}">
          ${isListening ? "請按手把鍵..." : "改鍵"}
        </button>
      </div>
    `;
  }).join("");

  gpBindGridEl.querySelectorAll<HTMLButtonElement>("[data-bind-action]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const action = btn.dataset.bindAction as GamepadActionKey;
      if (!gamepad.connected) {
        sound.playUiClick();
        gpStatusBannerEl.innerHTML =
          "請先接上手把並<strong>按一下手把任意鍵</strong>讓瀏覽器偵測到，再點「改鍵」！";
        return;
      }
      if (listeningAction === action) {
        gamepad.cancelCaptureBinding();
        listeningAction = null;
        renderGamepadSettingsUi();
        return;
      }
      sound.playUiClick();
      listeningAction = action;
      renderGamepadSettingsUi();
      gamepad.startCaptureBinding(action).then((captured) => {
        listeningAction = null;
        if (captured) {
          sound.playUpgradeWrench();
          gamepad.rumble(0.25, 0.4, 120, 0, true);
        }
        renderGamepadSettingsUi();
      });
    });
  });

  const dzPct = Math.round(s.deadzone * 100);
  gpDeadzoneSlider.value = String(dzPct);
  gpDeadzoneValEl.textContent = `${dzPct}%`;

  const sensPct = Math.round(s.sensitivity * 100);
  gpSensSlider.value = String(sensPct);
  gpSensValEl.textContent = `${sensPct}%`;

  btnGpToggleRumble.textContent = s.rumbleEnabled ? "手把震動：開啟" : "手把震動：關閉";
  btnGpToggleRumble.classList.toggle("selected", s.rumbleEnabled);

  btnGpInvertSteer.textContent = s.invertSteer ? "轉向方向：反轉" : "轉向方向：標準";
  btnGpInvertSteer.classList.toggle("selected", s.invertSteer);
}

function refreshGamepadModalLive(): void {
  const diag = gamepad.getDiagnostics();

  if (diag.connected) {
    gpStatusBannerEl.classList.add("connected");
    const modeTag =
      diag.mapping === "steam-hid"
        ? "Steam WebHID 直連（支援背鍵 LG/RG 與觸覺震動）"
        : diag.mapping === "standard"
          ? "標準配置（即插即玩）"
          : "原始 HID 模式（可點下方「改鍵」自訂）";
    const slotTag = diag.mapping === "steam-hid" ? "USB / 接收器直連" : `槽位 #${(diag.activeIndex ?? 0) + 1}`;
    const rumbleTag = diag.hasRumble ? "支援震動" : "無震動馬達";
    gpStatusBannerEl.innerHTML =
      `已連線：<strong>${escapeHtml(diag.activeLabel)}</strong>（${slotTag} · ${modeTag} · ${rumbleTag}）`;
  } else {
    gpStatusBannerEl.classList.remove("connected");
    gpStatusBannerEl.innerHTML =
      "尚未偵測到手把：請先用 USB 或藍牙將手把連上裝置並<strong>按任意鍵</strong>喚醒；使用 <strong>Steam 手把</strong>（未開 Steam 時）可直接點下方「🔌 直連 Steam 手把」！";
  }

  const deviceKey = diag.devices.map((d) => `${d.index}:${d.active ? 1 : 0}:${d.label}`).join("|");
  if (deviceKey !== lastRenderedDeviceKey) {
    lastRenderedDeviceKey = deviceKey;
    if (diag.devices.length === 0) {
      gpDeviceListEl.innerHTML = "";
    } else {
      gpDeviceListEl.innerHTML = diag.devices
        .map(
          (d) => `
          <button type="button" class="gp-device-btn ${d.active ? "active" : ""}" data-gpdevice="${d.index}">
            ${d.mapping === "steam-hid" ? "🔌" : `#${d.index + 1}`} ${escapeHtml(d.label)}${d.active ? " ✓ 使用中" : ""}
          </button>`
        )
        .join("");
      gpDeviceListEl.querySelectorAll<HTMLButtonElement>("[data-gpdevice]").forEach((btn) => {
        btn.addEventListener("click", () => {
          sound.playUiClick();
          gamepad.selectGamepad(Number(btn.dataset.gpdevice));
          lastRenderedDeviceKey = "";
          renderGamepadSettingsUi();
          refreshGamepadModalLive();
        });
      });
    }
  }

  // 即時轉向／油門／煞車／按鍵顯示
  const steerPctPos = clamp(50 - diag.steer * 46, 4, 96);
  gpMeterSteerEl.style.left = `${steerPctPos.toFixed(1)}%`;
  const steerDisplay = Math.round(-diag.steer * 100);
  gpMeterSteerTxtEl.textContent = steerDisplay === 0 ? "0%" : steerDisplay > 0 ? `右 ${steerDisplay}%` : `左 ${Math.abs(steerDisplay)}%`;

  const thPct = Math.round(diag.throttle * 100);
  gpMeterThrottleEl.style.width = `${thPct}%`;
  gpMeterThrottleTxtEl.textContent = `${thPct}%`;

  const brPct = Math.round(diag.brake * 100);
  gpMeterBrakeEl.style.width = `${brPct}%`;
  gpMeterBrakeTxtEl.textContent = `${brPct}%`;

  gpFlagDriftEl.classList.toggle("on", diag.drift);
  gpFlagNitroEl.classList.toggle("on", diag.nitro);

  if (!diag.connected) {
    gpRawReadoutEl.textContent = "等待手把訊號...";
  } else if (diag.pressedButtons.length > 0) {
    gpRawReadoutEl.textContent = `偵測到按鍵：Btn ${diag.pressedButtons.join(", ")}`;
  } else {
    gpRawReadoutEl.textContent = `軸數：${diag.axes.length}（正常連線中）`;
  }
}

function openGamepadModal(): void {
  sound.unlock();
  sound.playUiClick();
  gamepad.rescan();
  gamepadModalOpen = true;
  lastRenderedDeviceKey = "";
  gamepadModalEl.style.display = "flex";
  renderGamepadSettingsUi();
  refreshGamepadModalLive();
}

function closeGamepadModal(): void {
  sound.playUiClick();
  gamepad.cancelCaptureBinding();
  listeningAction = null;
  gamepadModalOpen = false;
  gamepadModalEl.style.display = "none";
}

gamepadPillBtn.addEventListener("click", openGamepadModal);
btnOpenGpModal.addEventListener("click", openGamepadModal);
btnGpClose.addEventListener("click", closeGamepadModal);
gamepadModalEl.addEventListener("click", (e) => {
  if (e.target === gamepadModalEl) closeGamepadModal();
});

const btnGpSteamHid = byId<HTMLButtonElement>("btn-gp-steam-hid");
btnGpSteamHid.addEventListener("click", async () => {
  sound.unlock();
  sound.playUiClick();
  const res = await gamepad.connectSteamHid();
  if (res.ok) {
    sound.playUpgradeWrench();
    gamepad.rumble(0.55, 0.75, 220, 0, true);
    lastRenderedDeviceKey = "";
    renderGamepadSettingsUi();
    refreshGamepadModalLive();
  } else {
    gpStatusBannerEl.classList.remove("connected");
    gpStatusBannerEl.textContent = res.message;
  }
});

btnGpRescan.addEventListener("click", () => {
  sound.playUiClick();
  gamepad.rescan();
  lastRenderedDeviceKey = "";
  renderGamepadSettingsUi();
  refreshGamepadModalLive();
});

btnGpRumbleTest.addEventListener("click", () => {
  sound.playUiClick();
  if (!gamepad.connected) {
    gpStatusBannerEl.innerHTML = "尚未偵測到手把，請先插上手把並按任意鍵喚醒！";
    return;
  }
  gamepad.rumble(0.75, 0.9, 340, 0, true);
});

gpPresetPillsEl.querySelectorAll<HTMLButtonElement>("[data-gppreset]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const preset = btn.dataset.gppreset as GamepadPresetId;
    if (preset === "custom") return;
    sound.playUiClick();
    gamepad.cancelCaptureBinding();
    listeningAction = null;
    gamepad.applyPreset(preset);
    renderGamepadSettingsUi();
  });
});

gpDeadzoneSlider.addEventListener("input", () => {
  gamepad.settings.deadzone = clamp(Number(gpDeadzoneSlider.value) / 100, 0.04, 0.35);
  gamepad.saveSettings();
  gpDeadzoneValEl.textContent = `${Math.round(gamepad.settings.deadzone * 100)}%`;
});

gpSensSlider.addEventListener("input", () => {
  gamepad.settings.sensitivity = clamp(Number(gpSensSlider.value) / 100, 0.6, 1.6);
  gamepad.saveSettings();
  gpSensValEl.textContent = `${Math.round(gamepad.settings.sensitivity * 100)}%`;
});

btnGpToggleRumble.addEventListener("click", () => {
  sound.playUiClick();
  gamepad.settings.rumbleEnabled = !gamepad.settings.rumbleEnabled;
  gamepad.saveSettings();
  renderGamepadSettingsUi();
  if (gamepad.settings.rumbleEnabled) {
    gamepad.rumble(0.35, 0.5, 160, 0, true);
  }
});

btnGpInvertSteer.addEventListener("click", () => {
  sound.playUiClick();
  gamepad.settings.invertSteer = !gamepad.settings.invertSteer;
  gamepad.saveSettings();
  renderGamepadSettingsUi();
});

function handleGamepadMenuInput(gp: GamepadFrameState): void {
  if (!gp.connected || gamepadModalOpen || keybindsModalOpen) return;

  if (gp.tabPrev || gp.tabNext) {
    sound.unlock();
    sound.playUiClick();
    const cur = getCurrentMenuTabIndex();
    const next = (cur + (gp.tabNext ? 1 : -1) + MENU_TAB_ORDER.length) % MENU_TAB_ORDER.length;
    switchMenuTab(MENU_TAB_ORDER[next]);
    const btns = getActiveMenuButtons();
    setGamepadFocus(btns[0] ?? null);
    return;
  }

  if (gp.revPressed) {
    sound.unlock();
    triggerShowroomRev();
    gamepad.rumble(0.28, 0.45, 220, 80);
  }

  if (gp.startPressed) {
    sound.unlock();
    if (gameMode === "mp" && mp.active) {
      if (mp.isHost && mp.roster.length >= 2) {
        mp.hostStartRace(selectedMapId, selectedSpeedPreset);
      }
    } else {
      startSinglePlayerRace();
    }
    return;
  }

  if (gp.navUp || gp.navDown || gp.navLeft || gp.navRight) {
    sound.unlock();
    const btns = getActiveMenuButtons();
    if (btns.length === 0) return;
    const curIdx = gpFocusedEl ? btns.indexOf(gpFocusedEl as HTMLButtonElement) : -1;
    const delta = gp.navDown || gp.navRight ? 1 : -1;
    const nextIdx = curIdx < 0 ? 0 : (curIdx + delta + btns.length) % btns.length;
    setGamepadFocus(btns[nextIdx]);
    sound.playUiClick();
  }

  if (gp.confirm) {
    sound.unlock();
    const btns = getActiveMenuButtons();
    if (gpFocusedEl && btns.includes(gpFocusedEl as HTMLButtonElement)) {
      gpFocusedEl.click();
      // 點擊後部分車庫區塊會重繪 DOM，嘗試恢復焦點到有效按鈕
      window.setTimeout(() => {
        if (gpFocusedEl && !document.body.contains(gpFocusedEl)) {
          const fresh = getActiveMenuButtons();
          setGamepadFocus(fresh[0] ?? null);
        }
      }, 0);
    } else if (btns.length > 0) {
      setGamepadFocus(btns[0]);
      sound.playUiClick();
    }
  }
}

const physicsSoundCallbacks: PhysicsSoundCallbacks = {
  onWallHit: (strength) => {
    sound.playWallHit(strength);
    gamepad.rumble(clamp(strength * 0.85, 0.25, 0.9), clamp(strength, 0.35, 1.0), 140, 120);
  },
  onMiniTurbo: (tier) => {
    sound.playMiniTurbo(tier);
    gamepad.rumble(tier >= 2 ? 0.45 : 0.25, tier >= 2 ? 0.72 : 0.45, tier >= 2 ? 220 : 140, 80);
  },
  onNitroIgnite: () => {
    sound.playNitroIgnite();
    gamepad.rumble(0.42, 0.68, 200, 80);
  },
  onCheckpoint: () => sound.playCheckpoint(),
  onLapComplete: (isFinalLap) => {
    sound.playLapComplete(isFinalLap);
    gamepad.rumble(0.25, 0.45, 160, 80);
    if (isFinalLap) showTempBanner("最後一圈！全力衝刺！", 2.6);
  }
};

// ============================================================================
// 啟動初始化與主迴圈
// ============================================================================
loadMap(selectedMapId);
renderVehiclePicker();
renderPaintPicker();
renderVisualModsPanel();
renderPerfModsPanel();
renderMapPicker();
renderGamepadSettingsUi();
updateStartCtaSub();
setupShowroomPreview();

let lastTimestamp = performance.now();
let totalAnimTime = 0;

function animate(now: number): void {
  requestAnimationFrame(animate);

  const dt = Math.min((now - lastTimestamp) / 1000, 0.05);
  lastTimestamp = now;
  totalAnimTime += dt;

  const gp = gamepad.poll(dt);
  if (gamepadModalOpen) {
    refreshGamepadModalLive();
  }
  if (gp.mutePressed && !gamepadModalOpen) {
    handleToggleMute();
  }

  if (bannerInfoTimer > 0) {
    bannerInfoTimer -= dt;
    if (bannerInfoTimer <= 0) {
      bannerInfoEl.style.display = "none";
    }
  }

  effects.update(dt);

  if (raceState === "menu") {
    handleGamepadMenuInput(gp);

    if (showroomRevTimer > 0) {
      showroomRevTimer = Math.max(0, showroomRevTimer - dt);
    }
    if (Math.abs(gp.rightStickX) > 0.02) {
      menuOrbitAngle -= gp.rightStickX * dt * 2.3;
      menuDragPauseTimer = 2.6;
    }
    if (menuDragPauseTimer > 0) {
      menuDragPauseTimer = Math.max(0, menuDragPauseTimer - dt);
    } else if (!isDraggingOrbit) {
      menuOrbitAngle += dt * 0.28;
    }

    if (localRacer) {
      const dist = 10.6;
      const cx = localRacer.x + Math.sin(menuOrbitAngle) * dist;
      const cz = localRacer.z + Math.cos(menuOrbitAngle) * dist;
      camera.position.set(cx, 3.6 + Math.sin(menuOrbitAngle * 1.3) * 0.35, cz);

      const camRight = new THREE.Vector3(Math.cos(menuOrbitAngle), 0, -Math.sin(menuOrbitAngle));
      const lookTarget = new THREE.Vector3(localRacer.x, 1.05, localRacer.z).addScaledVector(camRight, -2.2);
      camera.lookAt(lookTarget);

      localRacer.frontWheelAngle = Math.sin(totalAnimTime * 0.8) * 0.16;
      localRacer.wheelSpin += dt * (showroomRevTimer > 0 ? 5.5 : 0.8);
      localRacer.pitch = showroomRevTimer > 0 ? 0.055 * Math.sin(showroomRevTimer * 18) : 0;
      syncRacerVisual(localRacer, totalAnimTime);
    }
  } else if (raceState === "countdown") {
    countdownTimer -= dt;
    let stepNow = 0;
    if (countdownTimer > 2.0) {
      countdownTextEl.textContent = "3";
      stepNow = 3;
    } else if (countdownTimer > 1.0) {
      countdownTextEl.textContent = "2";
      stepNow = 2;
    } else if (countdownTimer > 0.0) {
      countdownTextEl.textContent = "1";
      stepNow = 1;
    } else {
      raceState = "racing";
      countdownTextEl.textContent = "出發！";
      goBannerTimer = 0.75;
      stepNow = 0;
      gamepad.rumble(0.35, 0.55, 180, 50);
    }

    if (stepNow !== lastCountdownStep) {
      lastCountdownStep = stepNow;
      sound.playCountdownBeep(stepNow === 0);
    }

    if (localRacer) {
      const kb = getKeyboardState();
      const touchCd = touchControls.getInput(true);
      const revving = kb.up || gp.throttle > 0.15 || touchCd.throttle > 0.15;
      sound.updateContinuous({
        active: true,
        speedRatio: 0,
        throttle: revving,
        braking: false,
        isDrifting: false,
        slipRad: 0,
        isNitro: false,
        isBoost: false,
        tone: localRacer.mods.visual.engineTone,
        engineLevel: localRacer.mods.perf.engine,
        countdownRev: true
      });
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
      localRacer,
      sound: physicsSoundCallbacks
    };

    const kb = getKeyboardState();
    const touchIn = touchControls.getInput(false);
    const kbSteer = (kb.left ? 1 : 0) - (kb.right ? 1 : 0);
    const mergedSteer =
      Math.abs(touchIn.steer) > 0.01
        ? touchIn.steer
        : Math.abs(gp.steer) > 0.01
          ? gp.steer
          : kbSteer;
    const mergedThrottle = Math.max(kb.up ? 1 : 0, gp.throttle, touchIn.throttle);
    const mergedBrake = Math.max(kb.down ? 1 : 0, gp.brake, touchIn.brake);
    const mergedDrift = kb.drift || gp.drift || touchIn.drift;
    const mergedNitro = kb.nitro || gp.nitro || touchIn.nitro;

    if (localRacer) {
      if (gp.connected && (gp.throttle > 0.1 || gp.drift || gp.nitro)) {
        sound.unlock();
      }
      const localFinishedNow = stepRacerPhysics(
        localRacer,
        {
          throttle: mergedThrottle,
          brake: mergedBrake,
          steer: mergedSteer,
          drift: mergedDrift,
          nitro: mergedNitro
        },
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

      // 甩尾輪胎滑移輕微震動回饋
      if (gp.connected && localRacer.isDrifting && Math.abs(localRacer.slipAngle) > 0.16 && Math.abs(localRacer.speed) > 16) {
        const slideMag = clamp(Math.abs(localRacer.slipAngle) / 0.65, 0.2, 1.0);
        gamepad.rumble(0.06 * slideMag, 0.24 * slideMag, 85, 110);
      }

      const sPreset = SPEED_PRESETS[activeSpeedPreset];
      const modMult = computeModMultipliers(localRacer.mods);
      const refMax = GAME_CONFIG.maxSpeed * sPreset.speedMult * localRacer.vehicleDef.speedMult * modMult.speedMult;
      sound.updateContinuous({
        active: true,
        speedRatio: Math.abs(localRacer.speed) / (refMax || 1),
        throttle: mergedThrottle > 0.08,
        braking: localRacer.isBraking,
        isDrifting: localRacer.isDrifting,
        slipRad: localRacer.slipAngle,
        isNitro: localRacer.isNitro,
        isBoost: localRacer.boostTimer > 0,
        tone: localRacer.mods.visual.engineTone,
        engineLevel: localRacer.mods.perf.engine,
        countdownRev: false
      });
    }

    if (gameMode === "ai") {
      for (const r of racers) {
        if (r.type !== "ai") continue;
        const aiRes = computeAiInput(
          currentTrack,
          r,
          dt,
          activeDifficulty,
          activeSpeedPreset,
          racers,
          localRacer
        );
        const aiFinishedNow = stepRacerPhysics(r, aiRes.input, dt, aiRes.dynamicSpeedScale, physicsCtx);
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

    resolveSoftCollisions(racers, () => {
      sound.playCarBump();
      gamepad.rumble(0.38, 0.48, 95, 160);
    });
    for (const r of racers) syncRacerVisual(r, totalAnimTime);
    updateFollowCamera(dt, localRacer ? localRacer.smoothSteer : 0);
    updateHud();
    drawRaceMinimap(minimapCtx, minimapCanvas.width, minimapCanvas.height, currentTrack, racers, localRacer);

    if (finishHoldTimer > 0) {
      finishHoldTimer -= dt;
      if (finishHoldTimer <= 0) showResultScreen();
    }
  } else if (raceState === "finished" && currentTrack) {
    if (gp.connected) {
      if (gp.startPressed || gp.confirm) {
        if (btnPlayAgain.style.display !== "none") {
          btnPlayAgain.click();
        }
      } else if (gp.cancel) {
        btnBackMenu.click();
      }
    }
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
          const aiRes = computeAiInput(
            currentTrack,
            r,
            dt,
            activeDifficulty,
            activeSpeedPreset,
            racers,
            localRacer
          );
          if (stepRacerPhysics(r, aiRes.input, dt, aiRes.dynamicSpeedScale, physicsCtx)) anyAiUpdated = true;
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
