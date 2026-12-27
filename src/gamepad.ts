import { clamp } from "./utils";

export type GamepadPresetId = "standard" | "nintendo" | "custom";

export type GamepadActionKey = "throttle" | "brake" | "drift" | "nitro";

export type GamepadBinding =
  | { type: "button"; index: number }
  | { type: "axis"; index: number; dir: 1 | -1; baseline: number };

export interface GamepadSettings {
  preset: GamepadPresetId;
  deadzone: number;     // 0.04 .. 0.35
  sensitivity: number;  // 0.6 .. 1.6
  rumbleEnabled: boolean;
  steerAxis: number;
  rightStickAxis: number;
  invertSteer: boolean;
  bindings: Record<GamepadActionKey, GamepadBinding>;
}

export interface GamepadDeviceSummary {
  index: number;
  id: string;
  label: string;
  mapping: string;
  buttonsCount: number;
  axesCount: number;
  hasRumble: boolean;
  active: boolean;
}

export interface GamepadDiagnostics {
  connected: boolean;
  devices: GamepadDeviceSummary[];
  activeIndex: number | null;
  activeLabel: string;
  mapping: string;
  hasRumble: boolean;
  axes: number[];
  pressedButtons: number[];
  steer: number;
  throttle: number;
  brake: number;
  drift: boolean;
  nitro: boolean;
}

export interface GamepadFrameState {
  connected: boolean;
  label: string;
  // 駕駛類比與按鈕輸入
  steer: number;       // -1 (右) .. +1 (左)
  throttle: number;    // 0 .. 1
  brake: number;       // 0 .. 1
  drift: boolean;
  nitro: boolean;
  rightStickX: number; // -1 .. +1
  // 選單與快捷鍵單次觸發（Edge-triggered）
  navUp: boolean;
  navDown: boolean;
  navLeft: boolean;
  navRight: boolean;
  confirm: boolean;
  cancel: boolean;
  tabPrev: boolean;
  tabNext: boolean;
  startPressed: boolean;
  mutePressed: boolean;
  revPressed: boolean;
}

export interface GamepadCallbacks {
  onConnectionChange?: (connected: boolean, label: string) => void;
}

interface GamepadHapticActuatorLike {
  playEffect?: (
    type: string,
    params: {
      startDelay?: number;
      duration: number;
      weakMagnitude: number;
      strongMagnitude: number;
    }
  ) => Promise<unknown>;
}

const STORAGE_KEY = "aero-gt-gamepad-v8";
const NAV_AXIS_THRESHOLD = 0.55;
const NAV_REPEAT_INITIAL = 0.34;
const NAV_REPEAT_INTERVAL = 0.15;

export function createDefaultGamepadSettings(preset: GamepadPresetId = "standard"): GamepadSettings {
  if (preset === "nintendo") {
    // Switch Pro / Joy-Con：右邊 A（buttons[1]）確認/油門、下邊 B（buttons[0]）甩尾
    return {
      preset: "nintendo",
      deadzone: 0.13,
      sensitivity: 1.0,
      rumbleEnabled: true,
      steerAxis: 0,
      rightStickAxis: 2,
      invertSteer: false,
      bindings: {
        throttle: { type: "button", index: 7 }, // ZR（同時支援 A）
        brake: { type: "button", index: 6 },    // ZL（同時支援 Y）
        drift: { type: "button", index: 0 },    // B（同時支援 L）
        nitro: { type: "button", index: 2 }     // X（同時支援 R）
      }
    };
  }
  return {
    preset: "standard",
    deadzone: 0.13,
    sensitivity: 1.0,
    rumbleEnabled: true,
    steerAxis: 0,
    rightStickAxis: 2,
    invertSteer: false,
    bindings: {
      throttle: { type: "button", index: 7 }, // RT / R2（預設同時相容 A / ✕）
      brake: { type: "button", index: 6 },    // LT / L2（預設同時相容 X / □）
      drift: { type: "button", index: 1 },    // B / ○（預設同時相容 LB / L1）
      nitro: { type: "button", index: 3 }     // Y / △（預設同時相容 RB / R1）
    }
  };
}

export function formatBindingLabel(binding: GamepadBinding, preset: GamepadPresetId): string {
  if (binding.type === "axis") {
    const dirLabel = binding.dir > 0 ? "+" : "-";
    return `類比軸 ${binding.index} (${dirLabel})`;
  }
  const idx = binding.index;
  if (preset === "nintendo") {
    const map: Record<number, string> = {
      0: "B (Btn 0)",
      1: "A (Btn 1)",
      2: "X (Btn 2)",
      3: "Y (Btn 3)",
      4: "L (Btn 4)",
      5: "R (Btn 5)",
      6: "ZL (Btn 6)",
      7: "ZR (Btn 7)"
    };
    return map[idx] ?? `按鍵 ${idx}`;
  }
  const map: Record<number, string> = {
    0: "A / ✕ (Btn 0)",
    1: "B / ○ (Btn 1)",
    2: "X / □ (Btn 2)",
    3: "Y / △ (Btn 3)",
    4: "LB / L1 (Btn 4)",
    5: "RB / R1 (Btn 5)",
    6: "LT / L2 (Btn 6)",
    7: "RT / R2 (Btn 7)"
  };
  return map[idx] ?? `按鍵 ${idx}`;
}

export function formatGamepadName(rawId: string): string {
  const s = (rawId || "").toLowerCase();
  if (s.includes("dualsense") || s.includes("054c-0ce6")) return "PS5 DualSense 手把";
  if (s.includes("dualshock") || s.includes("054c") || s.includes("playstation")) return "PlayStation 手把";
  if (s.includes("xbox") || s.includes("xinput") || s.includes("045e")) return "Xbox 控制器";
  if (s.includes("pro controller") || s.includes("057e") || s.includes("nintendo") || s.includes("joy-con")) {
    return "Nintendo Switch 手把";
  }
  const cleaned = rawId.replace(/\s*\(.*?\)\s*/g, " ").trim();
  return cleaned.length > 0 ? cleaned.slice(0, 20) : "遊戲手把";
}

function btnPressed(gp: Gamepad, idx: number): boolean {
  const b = gp.buttons[idx];
  return !!(b && (b.pressed || b.value > 0.5));
}

function btnValue(gp: Gamepad, idx: number): number {
  const b = gp.buttons[idx];
  if (!b) return 0;
  if (typeof b.value === "number" && Number.isFinite(b.value)) {
    return clamp(b.value, 0, 1);
  }
  return b.pressed ? 1 : 0;
}

function hasRumbleSupport(gp: Gamepad): boolean {
  const act = (gp as unknown as { vibrationActuator?: GamepadHapticActuatorLike }).vibrationActuator;
  return !!(act && typeof act.playEffect === "function");
}

function applyStickCurve(raw: number, deadzone: number, sensitivity = 1.0): number {
  const abs = Math.abs(raw);
  if (abs <= deadzone) return 0;
  const norm = clamp((abs - deadzone) / Math.max(0.1, 1 - deadzone), 0, 1);
  return clamp(Math.sign(raw) * Math.pow(norm, 1.28) * sensitivity, -1, 1);
}

function readBindingValue(gp: Gamepad, binding: GamepadBinding): number {
  if (binding.type === "button") {
    const raw = btnValue(gp, binding.index);
    return raw > 0.06 ? clamp((raw - 0.06) / 0.94, 0, 1) : 0;
  }
  const axisVal = gp.axes[binding.index] ?? binding.baseline;
  const delta = (axisVal - binding.baseline) * binding.dir;
  if (delta <= 0.08) return 0;
  // 若基準值在 -1（常見非標準板機），滿行程為 2；若在 0，滿行程為 1
  const fullSpan = Math.abs(binding.baseline) > 0.6 ? 1.9 : 0.92;
  return clamp((delta - 0.08) / fullSpan, 0, 1);
}

export class GamepadManager {
  connected = false;
  label = "";
  settings: GamepadSettings;

  private activeIndex: number | null = null;
  private pinnedIndex: number | null = null;
  private prevButtons: boolean[] = [];
  private prevRevHeld = false;
  private navTimers = { up: 0, down: 0, left: 0, right: 0 };
  private lastRumbleAt = 0;
  private lastFrameState: GamepadFrameState;
  private readonly cb: GamepadCallbacks;

  // 自訂按鍵錄製狀態
  private capturingAction: GamepadActionKey | null = null;
  private captureAxisBaselines: number[] = [];
  private capturePrevButtons: boolean[] = [];
  private captureResolve: ((binding: GamepadBinding | null) => void) | null = null;

  constructor(cb: GamepadCallbacks = {}) {
    this.cb = cb;
    this.settings = this.loadSettings();
    this.lastFrameState = this.emptyFrame();

    if (typeof window !== "undefined") {
      window.addEventListener("gamepadconnected", (e: Event) => {
        const gp = (e as GamepadEvent).gamepad;
        if (!gp) return;
        this.activeIndex = gp.index;
        this.connected = true;
        this.label = formatGamepadName(gp.id);
        this.prevButtons = [];
        this.cb.onConnectionChange?.(true, this.label);
      });

      window.addEventListener("gamepaddisconnected", (e: Event) => {
        const gp = (e as GamepadEvent).gamepad;
        if (gp && this.activeIndex === gp.index) this.activeIndex = null;
        if (gp && this.pinnedIndex === gp.index) this.pinnedIndex = null;
        const next = this.findActiveGamepad();
        if (next) {
          this.activeIndex = next.index;
          this.connected = true;
          this.label = formatGamepadName(next.id);
          this.cb.onConnectionChange?.(true, this.label);
        } else {
          this.connected = false;
          this.label = "";
          this.prevButtons = [];
          this.cb.onConnectionChange?.(false, "");
        }
      });
    }
  }

  private emptyFrame(): GamepadFrameState {
    return {
      connected: false,
      label: "",
      steer: 0,
      throttle: 0,
      brake: 0,
      drift: false,
      nitro: false,
      rightStickX: 0,
      navUp: false,
      navDown: false,
      navLeft: false,
      navRight: false,
      confirm: false,
      cancel: false,
      tabPrev: false,
      tabNext: false,
      startPressed: false,
      mutePressed: false,
      revPressed: false
    };
  }

  private loadSettings(): GamepadSettings {
    const def = createDefaultGamepadSettings("standard");
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return def;
      const p = JSON.parse(raw) as Partial<GamepadSettings>;
      const preset: GamepadPresetId =
        p.preset === "nintendo" || p.preset === "custom" ? p.preset : "standard";
      return {
        preset,
        deadzone: clamp(Number(p.deadzone ?? def.deadzone), 0.04, 0.35),
        sensitivity: clamp(Number(p.sensitivity ?? def.sensitivity), 0.6, 1.6),
        rumbleEnabled: typeof p.rumbleEnabled === "boolean" ? p.rumbleEnabled : true,
        steerAxis: Number.isInteger(p.steerAxis) ? Number(p.steerAxis) : 0,
        rightStickAxis: Number.isInteger(p.rightStickAxis) ? Number(p.rightStickAxis) : 2,
        invertSteer: !!p.invertSteer,
        bindings: {
          throttle: p.bindings?.throttle ?? def.bindings.throttle,
          brake: p.bindings?.brake ?? def.bindings.brake,
          drift: p.bindings?.drift ?? def.bindings.drift,
          nitro: p.bindings?.nitro ?? def.bindings.nitro
        }
      };
    } catch {
      return def;
    }
  }

  saveSettings(): void {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.settings));
    } catch {
      /* ignore */
    }
  }

  applyPreset(preset: GamepadPresetId): void {
    const fresh = createDefaultGamepadSettings(preset);
    fresh.deadzone = this.settings.deadzone;
    fresh.sensitivity = this.settings.sensitivity;
    fresh.rumbleEnabled = this.settings.rumbleEnabled;
    this.settings = fresh;
    this.saveSettings();
  }

  getAllGamepads(): Gamepad[] {
    if (typeof navigator === "undefined" || typeof navigator.getGamepads !== "function") {
      return [];
    }
    try {
      return Array.from(navigator.getGamepads() || []).filter(
        (gp): gp is Gamepad => !!(gp && gp.connected)
      );
    } catch {
      return [];
    }
  }

  selectGamepad(index: number): void {
    const list = this.getAllGamepads();
    const target = list.find((g) => g.index === index);
    if (!target) return;
    this.pinnedIndex = target.index;
    this.activeIndex = target.index;
    this.connected = true;
    this.label = formatGamepadName(target.id);
    this.prevButtons = [];
    this.cb.onConnectionChange?.(true, this.label);
  }

  rescan(): GamepadDeviceSummary[] {
    const list = this.getAllGamepads();
    if (list.length > 0 && this.activeIndex == null) {
      this.activeIndex = list[0].index;
      this.connected = true;
      this.label = formatGamepadName(list[0].id);
      this.cb.onConnectionChange?.(true, this.label);
    }
    return this.getDeviceSummaries();
  }

  getDeviceSummaries(): GamepadDeviceSummary[] {
    const list = this.getAllGamepads();
    return list.map((gp) => ({
      index: gp.index,
      id: gp.id,
      label: formatGamepadName(gp.id),
      mapping: gp.mapping || "raw",
      buttonsCount: gp.buttons.length,
      axesCount: gp.axes.length,
      hasRumble: hasRumbleSupport(gp),
      active: gp.index === this.activeIndex
    }));
  }

  private findActiveGamepad(): Gamepad | null {
    const list = this.getAllGamepads();
    if (list.length === 0) return null;

    // 若未手動鎖定裝置，偵測哪支手把正在被按下／推動就自動切換過去（避免被虛擬裝置 slot 0 卡死！）
    if (this.pinnedIndex == null && list.length > 1) {
      for (const gp of list) {
        const anyBtn = gp.buttons.some((b) => b && (b.pressed || b.value > 0.5));
        const anyAxis = gp.axes.some((a) => Math.abs(a) > 0.45 && Math.abs(a) < 0.995);
        if (anyBtn || anyAxis) {
          if (this.activeIndex !== gp.index) {
            this.activeIndex = gp.index;
            this.label = formatGamepadName(gp.id);
            this.prevButtons = [];
            this.cb.onConnectionChange?.(true, this.label);
          }
          return gp;
        }
      }
    }

    if (this.pinnedIndex != null) {
      const pinned = list.find((g) => g.index === this.pinnedIndex);
      if (pinned) {
        this.activeIndex = pinned.index;
        return pinned;
      }
      this.pinnedIndex = null;
    }

    if (this.activeIndex != null) {
      const current = list.find((g) => g.index === this.activeIndex);
      if (current) return current;
    }

    // 優先挑 mapping === "standard" 的實體手把
    const std = list.find((g) => g.mapping === "standard");
    const picked = std ?? list[0];
    this.activeIndex = picked.index;
    return picked;
  }

  // 開始自訂按鍵錄製（按下手把任一鍵或類比板機即可綁定）
  startCaptureBinding(action: GamepadActionKey): Promise<GamepadBinding | null> {
    this.cancelCaptureBinding();
    const gp = this.findActiveGamepad();
    if (!gp) return Promise.resolve(null);

    this.capturingAction = action;
    this.captureAxisBaselines = Array.from(gp.axes);
    this.capturePrevButtons = gp.buttons.map((b) => !!(b && (b.pressed || b.value > 0.5)));

    return new Promise((resolve) => {
      this.captureResolve = resolve;
    });
  }

  cancelCaptureBinding(): void {
    if (this.captureResolve) {
      const fn = this.captureResolve;
      this.captureResolve = null;
      this.capturingAction = null;
      fn(null);
    }
  }

  isCapturing(): boolean {
    return this.capturingAction !== null;
  }

  private pollCapture(gp: Gamepad): void {
    if (!this.capturingAction || !this.captureResolve) return;

    // 1. 偵測新按下的按鍵（含標準 RT/LT）
    for (let i = 0; i < gp.buttons.length; i++) {
      const b = gp.buttons[i];
      const pressed = !!(b && (b.pressed || b.value > 0.55));
      if (pressed && !this.capturePrevButtons[i]) {
        const binding: GamepadBinding = { type: "button", index: i };
        this.settings.bindings[this.capturingAction] = binding;
        this.settings.preset = "custom";
        this.saveSettings();
        const resolve = this.captureResolve;
        this.captureResolve = null;
        this.capturingAction = null;
        this.prevButtons = gp.buttons.map((btn) => !!(btn && (btn.pressed || btn.value > 0.5)));
        resolve(binding);
        return;
      }
      this.capturePrevButtons[i] = pressed;
    }

    // 2. 偵測大幅移動的類比軸（相容非標準手把將板機做在 axis 上）
    for (let i = 0; i < gp.axes.length; i++) {
      const base = this.captureAxisBaselines[i] ?? 0;
      const cur = gp.axes[i] ?? 0;
      const diff = cur - base;
      if (Math.abs(diff) > 0.65) {
        const binding: GamepadBinding = {
          type: "axis",
          index: i,
          dir: diff > 0 ? 1 : -1,
          baseline: Math.round(base * 100) / 100
        };
        this.settings.bindings[this.capturingAction] = binding;
        this.settings.preset = "custom";
        this.saveSettings();
        const resolve = this.captureResolve;
        this.captureResolve = null;
        this.capturingAction = null;
        resolve(binding);
        return;
      }
    }
  }

  private tickNavRepeat(key: keyof typeof this.navTimers, held: boolean, dt: number): boolean {
    if (!held) {
      this.navTimers[key] = 0;
      return false;
    }
    if (this.navTimers[key] <= 0) {
      this.navTimers[key] = NAV_REPEAT_INITIAL;
      return true;
    }
    this.navTimers[key] -= dt;
    if (this.navTimers[key] <= 0) {
      this.navTimers[key] = NAV_REPEAT_INTERVAL;
      return true;
    }
    return false;
  }

  poll(dt: number): GamepadFrameState {
    const gp = this.findActiveGamepad();
    if (!gp) {
      if (this.connected) {
        this.connected = false;
        this.label = "";
        this.prevButtons = [];
        this.cb.onConnectionChange?.(false, "");
      }
      this.navTimers.up = 0;
      this.navTimers.down = 0;
      this.navTimers.left = 0;
      this.navTimers.right = 0;
      this.prevRevHeld = false;
      this.lastFrameState = this.emptyFrame();
      return this.lastFrameState;
    }

    if (!this.connected) {
      this.connected = true;
      this.label = formatGamepadName(gp.id);
      this.cb.onConnectionChange?.(true, this.label);
    }

    // 若正在錄製自訂按鍵，攔截輸入避免誤觸選單
    if (this.capturingAction) {
      this.pollCapture(gp);
      this.lastFrameState = { ...this.emptyFrame(), connected: true, label: this.label };
      return this.lastFrameState;
    }

    const curBtns = gp.buttons.map((b) => !!(b && (b.pressed || b.value > 0.5)));
    const justPressed = (idx: number): boolean => !!curBtns[idx] && !this.prevButtons[idx];

    const lx = gp.axes[this.settings.steerAxis] ?? gp.axes[0] ?? 0;
    const ly = gp.axes[1] ?? 0;
    const rx = gp.axes[this.settings.rightStickAxis] ?? gp.axes[2] ?? 0;

    const steerSign = this.settings.invertSteer ? 1 : -1;
    const stickSteer = steerSign * applyStickCurve(lx, this.settings.deadzone, this.settings.sensitivity);
    const dpadLeft = btnPressed(gp, 14);
    const dpadRight = btnPressed(gp, 15);
    const dpadUp = btnPressed(gp, 12);
    const dpadDown = btnPressed(gp, 13);
    const dpadSteer = (dpadLeft ? 1 : 0) - (dpadRight ? 1 : 0);
    const steer = Math.abs(stickSteer) > 0.01 ? stickSteer : dpadSteer;

    // 依設定讀取油門／煞車／甩尾／氮氣（預設模式同時保留順手備用鍵）
    const b = this.settings.bindings;
    const isNintendo = this.settings.preset === "nintendo";
    const isCustom = this.settings.preset === "custom";

    let throttle = readBindingValue(gp, b.throttle);
    let brake = readBindingValue(gp, b.brake);
    let drift = readBindingValue(gp, b.drift) > 0.35;
    let nitro = readBindingValue(gp, b.nitro) > 0.35;

    if (!isCustom) {
      if (isNintendo) {
        throttle = Math.max(throttle, btnPressed(gp, 1) ? 1 : 0);
        brake = Math.max(brake, btnPressed(gp, 3) ? 1 : 0);
        drift = drift || btnPressed(gp, 4);
        nitro = nitro || btnPressed(gp, 5);
      } else {
        throttle = Math.max(throttle, btnPressed(gp, 0) ? 1 : 0);
        brake = Math.max(brake, btnPressed(gp, 2) ? 1 : 0);
        drift = drift || btnPressed(gp, 4);
        nitro = nitro || btnPressed(gp, 5);
      }
    }

    const rightStickX = applyStickCurve(rx, Math.max(0.14, this.settings.deadzone), 1.0);

    const navUp = this.tickNavRepeat("up", dpadUp || ly < -NAV_AXIS_THRESHOLD, dt);
    const navDown = this.tickNavRepeat("down", dpadDown || ly > NAV_AXIS_THRESHOLD, dt);
    const navLeft = this.tickNavRepeat("left", dpadLeft || lx < -NAV_AXIS_THRESHOLD, dt);
    const navRight = this.tickNavRepeat("right", dpadRight || lx > NAV_AXIS_THRESHOLD, dt);

    const confirm = justPressed(isNintendo ? 1 : 0);
    const cancel = justPressed(isNintendo ? 0 : 1);
    const tabPrev = justPressed(4);
    const tabNext = justPressed(5);
    const startPressed = justPressed(9);
    const mutePressed = justPressed(8);

    const revHeld = readBindingValue(gp, b.throttle) > 0.35;
    const revPressed = revHeld && !this.prevRevHeld;
    this.prevRevHeld = revHeld;
    this.prevButtons = curBtns;

    this.lastFrameState = {
      connected: true,
      label: this.label,
      steer,
      throttle,
      brake,
      drift,
      nitro,
      rightStickX,
      navUp,
      navDown,
      navLeft,
      navRight,
      confirm,
      cancel,
      tabPrev,
      tabNext,
      startPressed,
      mutePressed,
      revPressed
    };
    return this.lastFrameState;
  }

  getDiagnostics(): GamepadDiagnostics {
    const gp = this.findActiveGamepad();
    const devices = this.getDeviceSummaries();
    if (!gp) {
      return {
        connected: false,
        devices,
        activeIndex: null,
        activeLabel: "",
        mapping: "",
        hasRumble: false,
        axes: [],
        pressedButtons: [],
        steer: 0,
        throttle: 0,
        brake: 0,
        drift: false,
        nitro: false
      };
    }

    const pressedButtons: number[] = [];
    gp.buttons.forEach((btn, i) => {
      if (btn && (btn.pressed || btn.value > 0.2)) pressedButtons.push(i);
    });

    return {
      connected: true,
      devices,
      activeIndex: gp.index,
      activeLabel: formatGamepadName(gp.id),
      mapping: gp.mapping || "raw",
      hasRumble: hasRumbleSupport(gp),
      axes: Array.from(gp.axes).map((v) => Math.round(v * 100) / 100),
      pressedButtons,
      steer: this.lastFrameState.steer,
      throttle: this.lastFrameState.throttle,
      brake: this.lastFrameState.brake,
      drift: this.lastFrameState.drift,
      nitro: this.lastFrameState.nitro
    };
  }

  rumble(strongMagnitude: number, weakMagnitude: number, durationMs: number, minGapMs = 60, force = false): void {
    if (!this.settings.rumbleEnabled && !force) return;
    const gp = this.findActiveGamepad();
    if (!gp) return;
    const now = performance.now();
    if (!force && now - this.lastRumbleAt < minGapMs) return;
    this.lastRumbleAt = now;

    const actuator = (gp as unknown as { vibrationActuator?: GamepadHapticActuatorLike }).vibrationActuator;
    if (!actuator || typeof actuator.playEffect !== "function") return;
    try {
      actuator
        .playEffect("dual-rumble", {
          startDelay: 0,
          duration: Math.round(clamp(durationMs, 30, 600)),
          strongMagnitude: clamp(strongMagnitude, 0, 1),
          weakMagnitude: clamp(weakMagnitude, 0, 1)
        })
        .catch(() => {});
    } catch {
      /* ignore unsupported browsers */
    }
  }
}
