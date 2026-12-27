import { clamp } from "./utils";

export type TouchDisplayMode = "auto" | "on" | "off";
export type TouchSteerStyle = "buttons" | "slider";

export interface TouchInputState {
  active: boolean;
  steer: number;    // -1 (右) .. +1 (左)
  throttle: number; // 0 .. 1
  brake: number;    // 0 .. 1
  drift: boolean;
  nitro: boolean;
}

export interface TouchPrefs {
  displayMode: TouchDisplayMode;
  steerStyle: TouchSteerStyle;
  autoThrottle: boolean;
}

const TOUCH_STORAGE_KEY = "aero-gt-touch-v9";

export function isTouchCapableDevice(): boolean {
  if (typeof window === "undefined") return false;
  const coarse = window.matchMedia?.("(pointer: coarse)")?.matches ?? false;
  return coarse || "ontouchstart" in window || (navigator.maxTouchPoints ?? 0) > 0;
}

export interface TouchElements {
  root: HTMLElement;
  steerPad: HTMLElement;
  btnSteerLeft: HTMLElement;
  btnSteerRight: HTMLElement;
  sliderTrack: HTMLElement;
  sliderKnob: HTMLElement;
  btnGas: HTMLElement;
  btnBrake: HTMLElement;
  btnDrift: HTMLElement;
  btnNitro: HTMLElement;
  btnToggleStyle: HTMLButtonElement;
  btnToggleAutoGas: HTMLButtonElement;
}

export class TouchControlsManager {
  readonly isTouchHardware: boolean;
  prefs: TouchPrefs;

  private readonly el: TouchElements;
  private readonly onFirstTouch: () => void;

  // 多點觸控指標追蹤
  private steerPointerId: number | null = null;
  private steerValue = 0;

  private gasPointers = new Set<number>();
  private brakePointers = new Set<number>();
  private driftPointers = new Set<number>();
  private nitroPointers = new Set<number>();

  private raceActive = false;

  constructor(elements: TouchElements, onFirstTouch: () => void) {
    this.el = elements;
    this.onFirstTouch = onFirstTouch;
    this.isTouchHardware = isTouchCapableDevice();
    this.prefs = this.loadPrefs();

    this.bindEvents();
    this.syncUi();
  }

  private loadPrefs(): TouchPrefs {
    const def: TouchPrefs = {
      displayMode: "auto",
      steerStyle: "buttons",
      autoThrottle: false
    };
    try {
      const raw = window.localStorage.getItem(TOUCH_STORAGE_KEY);
      if (!raw) return def;
      const p = JSON.parse(raw) as Partial<TouchPrefs>;
      const displayMode: TouchDisplayMode =
        p.displayMode === "on" || p.displayMode === "off" ? p.displayMode : "auto";
      const steerStyle: TouchSteerStyle = p.steerStyle === "slider" ? "slider" : "buttons";
      return {
        displayMode,
        steerStyle,
        autoThrottle: !!p.autoThrottle
      };
    } catch {
      return def;
    }
  }

  private savePrefs(): void {
    try {
      window.localStorage.setItem(TOUCH_STORAGE_KEY, JSON.stringify(this.prefs));
    } catch {
      /* ignore */
    }
  }

  isEnabled(): boolean {
    if (this.prefs.displayMode === "on") return true;
    if (this.prefs.displayMode === "off") return false;
    return this.isTouchHardware;
  }

  cycleDisplayMode(): TouchDisplayMode {
    const order: TouchDisplayMode[] = ["auto", "on", "off"];
    const next = order[(order.indexOf(this.prefs.displayMode) + 1) % order.length];
    this.prefs.displayMode = next;
    this.savePrefs();
    this.syncUi();
    return next;
  }

  toggleSteerStyle(): TouchSteerStyle {
    this.prefs.steerStyle = this.prefs.steerStyle === "buttons" ? "slider" : "buttons";
    this.savePrefs();
    this.resetInputs();
    this.syncUi();
    return this.prefs.steerStyle;
  }

  toggleAutoThrottle(): boolean {
    this.prefs.autoThrottle = !this.prefs.autoThrottle;
    this.savePrefs();
    this.syncUi();
    return this.prefs.autoThrottle;
  }

  setRaceVisible(visible: boolean): void {
    this.raceActive = visible;
    if (!visible) this.resetInputs();
    this.syncUi();
  }

  resetInputs(): void {
    this.steerPointerId = null;
    this.steerValue = 0;
    this.gasPointers.clear();
    this.brakePointers.clear();
    this.driftPointers.clear();
    this.nitroPointers.clear();
    this.updateVisualStates();
  }

  syncUi(): void {
    const show = this.raceActive && this.isEnabled();
    this.el.root.style.display = show ? "block" : "none";

    const isSlider = this.prefs.steerStyle === "slider";
    this.el.root.classList.toggle("steer-mode-slider", isSlider);
    this.el.btnToggleStyle.textContent = isSlider ? "轉向：滑桿" : "轉向：按鍵";

    this.el.btnToggleAutoGas.textContent = this.prefs.autoThrottle ? "自動油門：開" : "自動油門：關";
    this.el.btnToggleAutoGas.classList.toggle("active", this.prefs.autoThrottle);
    this.el.btnGas.classList.toggle("auto-on", this.prefs.autoThrottle);

    this.updateVisualStates();
  }

  private updateSteerFromClientX(clientX: number): void {
    const rect = this.el.steerPad.getBoundingClientRect();
    if (rect.width <= 1) return;
    const rel = clamp((clientX - rect.left) / rect.width, 0, 1); // 0 左 .. 1 右

    if (this.prefs.steerStyle === "slider") {
      // 中央 0，往左 +1、往右 -1（含微小死區）
      const centered = (0.5 - rel) * 2; // +1 左 .. -1 右
      const abs = Math.abs(centered);
      if (abs < 0.08) {
        this.steerValue = 0;
      } else {
        const norm = clamp((abs - 0.08) / 0.92, 0, 1);
        this.steerValue = Math.sign(centered) * Math.pow(norm, 1.15);
      }
    } else {
      // 滑動切換左右按鈕：左半區左轉、右半區右轉（免抬指即可 S 彎鐘擺連甩！）
      if (rel < 0.45) {
        this.steerValue = 1;
      } else if (rel > 0.55) {
        this.steerValue = -1;
      } else {
        // 中間緩衝帶保留方向感並柔順過渡
        this.steerValue = clamp((0.5 - rel) / 0.05, -1, 1);
      }
    }
    this.updateVisualStates();
  }

  private updateVisualStates(): void {
    this.el.btnSteerLeft.classList.toggle("pressed", this.steerValue > 0.25);
    this.el.btnSteerRight.classList.toggle("pressed", this.steerValue < -0.25);
    const knobPct = clamp(50 - this.steerValue * 42, 8, 92);
    this.el.sliderKnob.style.left = `${knobPct.toFixed(1)}%`;

    this.el.btnGas.classList.toggle("pressed", this.gasPointers.size > 0);
    this.el.btnBrake.classList.toggle("pressed", this.brakePointers.size > 0);
    this.el.btnDrift.classList.toggle("pressed", this.driftPointers.size > 0);
    this.el.btnNitro.classList.toggle("pressed", this.nitroPointers.size > 0);
  }

  private bindHoldButton(btn: HTMLElement, set: Set<number>): void {
    btn.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      this.onFirstTouch();
      set.add(e.pointerId);
      try {
        btn.setPointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
      this.updateVisualStates();
    });

    const release = (e: PointerEvent) => {
      if (set.delete(e.pointerId)) {
        this.updateVisualStates();
      }
    };
    btn.addEventListener("pointerup", release);
    btn.addEventListener("pointercancel", release);
    btn.addEventListener("lostpointercapture", release);
  }

  private bindEvents(): void {
    // 防止長按跳出右鍵選單
    this.el.root.addEventListener("contextmenu", (e) => e.preventDefault());

    // 左手轉向區（支援滑動切換按鍵與類比滑桿）
    this.el.steerPad.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      this.onFirstTouch();
      this.steerPointerId = e.pointerId;
      try {
        this.el.steerPad.setPointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
      this.updateSteerFromClientX(e.clientX);
    });

    this.el.steerPad.addEventListener("pointermove", (e) => {
      if (this.steerPointerId !== e.pointerId) return;
      e.preventDefault();
      this.updateSteerFromClientX(e.clientX);
    });

    const releaseSteer = (e: PointerEvent) => {
      if (this.steerPointerId !== e.pointerId) return;
      this.steerPointerId = null;
      this.steerValue = 0;
      this.updateVisualStates();
    };
    this.el.steerPad.addEventListener("pointerup", releaseSteer);
    this.el.steerPad.addEventListener("pointercancel", releaseSteer);
    this.el.steerPad.addEventListener("lostpointercapture", releaseSteer);

    // 右手獨立多點觸控踏板／技能鍵
    this.bindHoldButton(this.el.btnGas, this.gasPointers);
    this.bindHoldButton(this.el.btnBrake, this.brakePointers);
    this.bindHoldButton(this.el.btnDrift, this.driftPointers);
    this.bindHoldButton(this.el.btnNitro, this.nitroPointers);

    // 快速切換轉向方式與自動油門
    this.el.btnToggleStyle.addEventListener("click", (e) => {
      e.stopPropagation();
      this.onFirstTouch();
      this.toggleSteerStyle();
    });
    this.el.btnToggleAutoGas.addEventListener("click", (e) => {
      e.stopPropagation();
      this.onFirstTouch();
      this.toggleAutoThrottle();
    });

    window.addEventListener("blur", () => this.resetInputs());
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) this.resetInputs();
    });
  }

  getInput(isCountdown: boolean): TouchInputState {
    if (!this.raceActive || !this.isEnabled()) {
      return { active: false, steer: 0, throttle: 0, brake: 0, drift: false, nitro: false };
    }
    const brake = this.brakePointers.size > 0 ? 1 : 0;
    const manualGas = this.gasPointers.size > 0 ? 1 : 0;
    // 自動油門在正式起跑後生效（倒數時仍可手動按油門催轉速），按下煞車時自動暫停油門
    const autoGas = !isCountdown && this.prefs.autoThrottle && brake === 0 ? 1 : 0;
    const throttle = Math.max(manualGas, autoGas);

    return {
      active: true,
      steer: this.steerValue,
      throttle,
      brake,
      drift: this.driftPointers.size > 0,
      nitro: this.nitroPointers.size > 0
    };
  }
}
