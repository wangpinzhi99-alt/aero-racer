import { clamp } from "./utils";

export interface GamepadFrameState {
  connected: boolean;
  label: string;
  // 駕駛類比與按鈕輸入
  steer: number;       // -1 (右) .. +1 (左) — 與遊戲既有座標方向一致：左轉為 +1、右轉為 -1
  throttle: number;    // 0 .. 1（RT / R2 類比或 A / ✕）
  brake: number;       // 0 .. 1（LT / L2 類比或 X / □）
  drift: boolean;      // B / ○ 或 LB / L1
  nitro: boolean;      // Y / △ 或 RB / R1
  rightStickX: number; // -1 .. +1（展示間 360° 旋轉賞車）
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

const DEADZONE = 0.13;
const NAV_AXIS_THRESHOLD = 0.55;
const NAV_REPEAT_INITIAL = 0.34;
const NAV_REPEAT_INTERVAL = 0.15;

function applyStickCurve(raw: number, deadzone = DEADZONE): number {
  const abs = Math.abs(raw);
  if (abs <= deadzone) return 0;
  const norm = clamp((abs - deadzone) / (1 - deadzone), 0, 1);
  // 輕微指數曲線：中央微調細膩、打底滿舵依然靈敏
  return Math.sign(raw) * Math.pow(norm, 1.32);
}

export function formatGamepadName(rawId: string): string {
  const s = (rawId || "").toLowerCase();
  if (s.includes("dualsense") || s.includes("054c-0ce6")) return "PS5 DualSense 手把";
  if (s.includes("dualshock") || s.includes("054c") || s.includes("playstation")) return "PlayStation 手把";
  if (s.includes("xbox") || s.includes("xinput") || s.includes("045e")) return "Xbox 控制器";
  if (s.includes("pro controller") || s.includes("057e") || s.includes("nintendo")) return "Switch Pro 手把";
  const cleaned = rawId.replace(/\s*\(.*?\)\s*/g, " ").trim();
  return cleaned.length > 0 ? `${cleaned.slice(0, 18)}` : "遊戲手把";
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

export class GamepadManager {
  connected = false;
  label = "";

  private activeIndex: number | null = null;
  private prevButtons: boolean[] = [];
  private prevRevHeld = false;
  private navTimers = { up: 0, down: 0, left: 0, right: 0 };
  private lastRumbleAt = 0;
  private readonly cb: GamepadCallbacks;

  constructor(cb: GamepadCallbacks = {}) {
    this.cb = cb;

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
        if (gp && this.activeIndex === gp.index) {
          this.activeIndex = null;
        }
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

  private findActiveGamepad(): Gamepad | null {
    if (typeof navigator === "undefined" || typeof navigator.getGamepads !== "function") {
      return null;
    }
    let list: (Gamepad | null)[];
    try {
      list = Array.from(navigator.getGamepads() || []);
    } catch {
      return null;
    }

    if (this.activeIndex != null) {
      const current = list[this.activeIndex];
      if (current && current.connected) return current;
    }
    for (const gp of list) {
      if (gp && gp.connected) {
        this.activeIndex = gp.index;
        return gp;
      }
    }
    return null;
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

    // 某些瀏覽器會在首次按鍵後才出現於 getGamepads() 而不必等 connected 事件
    if (!this.connected) {
      this.connected = true;
      this.label = formatGamepadName(gp.id);
      this.cb.onConnectionChange?.(true, this.label);
    }

    const curBtns = gp.buttons.map((b) => !!(b && (b.pressed || b.value > 0.5)));
    const justPressed = (idx: number): boolean => !!curBtns[idx] && !this.prevButtons[idx];

    // 類比搖桿（W3C standard mapping: axes[0]=LX, axes[1]=LY, axes[2]=RX）
    const lx = gp.axes[0] ?? 0;
    const ly = gp.axes[1] ?? 0;
    const rx = gp.axes[2] ?? 0;

    // 左轉 +1、右轉 -1（與鍵盤 (left - right) 一致）
    const stickSteer = -applyStickCurve(lx);
    const dpadLeft = btnPressed(gp, 14);
    const dpadRight = btnPressed(gp, 15);
    const dpadUp = btnPressed(gp, 12);
    const dpadDown = btnPressed(gp, 13);
    const dpadSteer = (dpadLeft ? 1 : 0) - (dpadRight ? 1 : 0);
    const steer = Math.abs(stickSteer) > 0.01 ? stickSteer : dpadSteer;

    // 類比板機油門（RT / R2 = buttons[7]）或 A / ✕（buttons[0]）
    const rtRaw = btnValue(gp, 7);
    const rtAnalog = rtRaw > 0.06 ? clamp((rtRaw - 0.06) / 0.94, 0, 1) : 0;
    const throttle = Math.max(rtAnalog, btnPressed(gp, 0) ? 1 : 0);

    // 類比板機煞車（LT / L2 = buttons[6]）或 X / □（buttons[2]）
    const ltRaw = btnValue(gp, 6);
    const ltAnalog = ltRaw > 0.06 ? clamp((ltRaw - 0.06) / 0.94, 0, 1) : 0;
    const brake = Math.max(ltAnalog, btnPressed(gp, 2) ? 1 : 0);

    // 甩尾（B / ○ = 1，或 LB / L1 = 4）
    const drift = btnPressed(gp, 1) || btnPressed(gp, 4);
    // 氮氣（Y / △ = 3，或 RB / R1 = 5）
    const nitro = btnPressed(gp, 3) || btnPressed(gp, 5);

    const rightStickX = applyStickCurve(rx, 0.16);

    // 選單導覽（方向鍵或左搖桿皆可）
    const navUp = this.tickNavRepeat("up", dpadUp || ly < -NAV_AXIS_THRESHOLD, dt);
    const navDown = this.tickNavRepeat("down", dpadDown || ly > NAV_AXIS_THRESHOLD, dt);
    const navLeft = this.tickNavRepeat("left", dpadLeft || lx < -NAV_AXIS_THRESHOLD, dt);
    const navRight = this.tickNavRepeat("right", dpadRight || lx > NAV_AXIS_THRESHOLD, dt);

    const confirm = justPressed(0);
    const cancel = justPressed(1);
    const tabPrev = justPressed(4);
    const tabNext = justPressed(5);
    const startPressed = justPressed(9);
    const mutePressed = justPressed(8);

    const revHeld = rtRaw > 0.35;
    const revPressed = revHeld && !this.prevRevHeld;
    this.prevRevHeld = revHeld;
    this.prevButtons = curBtns;

    return {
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
  }

  rumble(strongMagnitude: number, weakMagnitude: number, durationMs: number, minGapMs = 60): void {
    const gp = this.findActiveGamepad();
    if (!gp) return;
    const now = performance.now();
    if (now - this.lastRumbleAt < minGapMs) return;
    this.lastRumbleAt = now;

    const actuator = (gp as unknown as { vibrationActuator?: GamepadHapticActuatorLike }).vibrationActuator;
    if (!actuator || typeof actuator.playEffect !== "function") return;
    try {
      actuator
        .playEffect("dual-rumble", {
          startDelay: 0,
          duration: Math.round(clamp(durationMs, 30, 500)),
          strongMagnitude: clamp(strongMagnitude, 0, 1),
          weakMagnitude: clamp(weakMagnitude, 0, 1)
        })
        .catch(() => {});
    } catch {
      /* ignore unsupported browsers */
    }
  }
}
