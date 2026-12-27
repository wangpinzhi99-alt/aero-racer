export type KeyAction =
  | "throttle"
  | "brake"
  | "left"
  | "right"
  | "drift"
  | "nitro"
  | "mute"
  | "restart";

export type KeyPresetId = "default" | "wasd_jk" | "arrows_zx";

export type KeySlotIndex = 0 | 1 | 2;
export type KeyBindSlots = [string, string, string];
export type KeyBindMap = Record<KeyAction, KeyBindSlots>;

export interface KeyActionMeta {
  key: KeyAction;
  label: string;
  desc: string;
}

export const KEY_ACTION_META: KeyActionMeta[] = [
  { key: "throttle", label: "加速前進", desc: "前進油門（倒數時可原地催油門）" },
  { key: "brake", label: "煞車 ／ 倒車", desc: "高速煞車，停穩後倒車" },
  { key: "left", label: "向左轉", desc: "左轉與左甩反打" },
  { key: "right", label: "向右轉", desc: "右轉與右甩反打" },
  { key: "drift", label: "街頭甩尾", desc: "按住鐘擺連甩，放開觸發藍金加速" },
  { key: "nitro", label: "氮氣加速", desc: "按住噴射紫藍極速氮氣" },
  { key: "mute", label: "靜音切換", desc: "一鍵開關遊戲音效" },
  { key: "restart", label: "快速重開比賽", desc: "單人比賽中或結算畫面立刻重新起跑" }
];

const KEYBIND_STORAGE_KEY = "aero-gt-keybinds-v10";

const PUNCT_KEY_TO_CODE: Record<string, string> = {
  "-": "Minus",
  "_": "Minus",
  "=": "Equal",
  "+": "Equal",
  "[": "BracketLeft",
  "{": "BracketLeft",
  "]": "BracketRight",
  "}": "BracketRight",
  "\\": "Backslash",
  "|": "Backslash",
  ";": "Semicolon",
  ":": "Semicolon",
  "'": "Quote",
  "\"": "Quote",
  ",": "Comma",
  "<": "Comma",
  ".": "Period",
  ">": "Period",
  "/": "Slash",
  "?": "Slash",
  "`": "Backquote",
  "~": "Backquote"
};

/**
 * 統一將 KeyboardEvent 解析成標準物理鍵碼（相容中文輸入法 IME、大小寫鎖定、
 * Mac/Windows、數字鍵盤與部分回傳空 code 的平板／藍牙鍵盤）。
 */
export function getNormalizedKeyCode(e: KeyboardEvent): string {
  const rawCode = typeof e.code === "string" ? e.code.trim() : "";
  if (rawCode && rawCode !== "Unidentified") {
    if (rawCode === "OSLeft") return "MetaLeft";
    if (rawCode === "OSRight") return "MetaRight";
    return rawCode;
  }

  const key = typeof e.key === "string" ? e.key : "";
  const loc = e.location ?? 0;

  if (key === " " || key === "Spacebar") return "Space";
  if (key === "ArrowUp" || key === "Up") return "ArrowUp";
  if (key === "ArrowDown" || key === "Down") return "ArrowDown";
  if (key === "ArrowLeft" || key === "Left") return "ArrowLeft";
  if (key === "ArrowRight" || key === "Right") return "ArrowRight";
  if (key === "Escape" || key === "Esc") return "Escape";
  if (key === "Enter") return loc === 3 ? "NumpadEnter" : "Enter";
  if (key === "Tab") return "Tab";
  if (key === "Backspace") return "Backspace";
  if (key === "Delete" || key === "Del") return "Delete";
  if (key === "Insert") return "Insert";
  if (key === "Home") return "Home";
  if (key === "End") return "End";
  if (key === "PageUp") return "PageUp";
  if (key === "PageDown") return "PageDown";
  if (key === "CapsLock") return "CapsLock";
  if (key === "Shift") return loc === 2 ? "ShiftRight" : "ShiftLeft";
  if (key === "Control") return loc === 2 ? "ControlRight" : "ControlLeft";
  if (key === "Alt" || key === "AltGraph") return loc === 2 ? "AltRight" : "AltLeft";
  if (key === "Meta" || key === "OS") return loc === 2 ? "MetaRight" : "MetaLeft";

  if (/^F([1-9]|1[0-2])$/i.test(key)) return key.toUpperCase();
  if (/^[a-zA-Z]$/.test(key)) return `Key${key.toUpperCase()}`;
  if (/^[0-9]$/.test(key)) return loc === 3 ? `Numpad${key}` : `Digit${key}`;
  if (PUNCT_KEY_TO_CODE[key]) return PUNCT_KEY_TO_CODE[key];

  // 最後防線：部分瀏覽器在注音／中文 IME 下 key 為 "Process" 且 code 遺失，改由 keyCode 救回
  const kc = e.keyCode || e.which || 0;
  if (kc >= 65 && kc <= 90) return `Key${String.fromCharCode(kc)}`;
  if (kc >= 48 && kc <= 57) return `Digit${kc - 48}`;
  if (kc >= 96 && kc <= 105) return `Numpad${kc - 96}`;
  if (kc >= 112 && kc <= 123) return `F${kc - 111}`;
  if (kc === 32) return "Space";
  if (kc === 37) return "ArrowLeft";
  if (kc === 38) return "ArrowUp";
  if (kc === 39) return "ArrowRight";
  if (kc === 40) return "ArrowDown";
  if (kc === 16) return loc === 2 ? "ShiftRight" : "ShiftLeft";
  if (kc === 17) return loc === 2 ? "ControlRight" : "ControlLeft";
  if (kc === 18) return loc === 2 ? "AltRight" : "AltLeft";
  if (kc === 13) return loc === 3 ? "NumpadEnter" : "Enter";
  if (kc === 9) return "Tab";
  if (kc === 8) return "Backspace";
  if (kc === 46) return "Delete";
  if (kc === 27) return "Escape";

  return "";
}

export function getReservedKeyWarning(code: string): string | null {
  if (code === "MetaLeft" || code === "MetaRight") {
    return "提醒：Win / Cmd 鍵會被作業系統攔截，遊戲中可能彈出開始選單，建議改用 Shift、空白鍵或字母鍵。";
  }
  if (code === "ControlLeft" || code === "ControlRight") {
    return "提醒：瀏覽器保留 Ctrl+W（關分頁）/ Ctrl+R（重整）/ Ctrl+T 等組合鍵，開車同時按 W/R 時請特別留意。";
  }
  if (code === "F11" || code === "F12") {
    return "提醒：F11 / F12 為瀏覽器系統功能鍵，部分瀏覽器可能無法完全攔截。";
  }
  return null;
}

export function createKeybindPreset(preset: KeyPresetId): KeyBindMap {
  if (preset === "wasd_jk") {
    return {
      throttle: ["KeyW", "ArrowUp", ""],
      brake: ["KeyS", "ArrowDown", ""],
      left: ["KeyA", "ArrowLeft", ""],
      right: ["KeyD", "ArrowRight", ""],
      drift: ["KeyJ", "Space", "ShiftLeft"],
      nitro: ["KeyK", "KeyL", "KeyE"],
      mute: ["KeyM", "", ""],
      restart: ["KeyR", "", ""]
    };
  }
  if (preset === "arrows_zx") {
    return {
      throttle: ["ArrowUp", "KeyW", ""],
      brake: ["ArrowDown", "KeyS", ""],
      left: ["ArrowLeft", "KeyA", ""],
      right: ["ArrowRight", "KeyD", ""],
      drift: ["KeyZ", "ShiftLeft", "ShiftRight"],
      nitro: ["KeyX", "KeyC", "KeyE"],
      mute: ["KeyM", "", ""],
      restart: ["KeyR", "", ""]
    };
  }
  return {
    throttle: ["ArrowUp", "KeyW", ""],
    brake: ["ArrowDown", "KeyS", ""],
    left: ["ArrowLeft", "KeyA", ""],
    right: ["ArrowRight", "KeyD", ""],
    drift: ["Space", "ShiftLeft", "ShiftRight"],
    nitro: ["KeyE", "KeyN", "KeyX"],
    mute: ["KeyM", "", ""],
    restart: ["KeyR", "", ""]
  };
}

export function formatKeyCode(code: string): string {
  if (!code) return "未設定";
  const special: Record<string, string> = {
    ArrowUp: "↑",
    ArrowDown: "↓",
    ArrowLeft: "←",
    ArrowRight: "→",
    Space: "空白鍵",
    ShiftLeft: "左 Shift",
    ShiftRight: "右 Shift",
    ControlLeft: "左 Ctrl",
    ControlRight: "右 Ctrl",
    AltLeft: "左 Alt",
    AltRight: "右 Alt",
    MetaLeft: "左 Win/Cmd",
    MetaRight: "右 Win/Cmd",
    Enter: "Enter",
    NumpadEnter: "Num Enter",
    NumpadAdd: "Num +",
    NumpadSubtract: "Num -",
    NumpadMultiply: "Num *",
    NumpadDivide: "Num /",
    NumpadDecimal: "Num .",
    Tab: "Tab",
    Backspace: "Backspace",
    Delete: "Delete",
    Insert: "Insert",
    Home: "Home",
    End: "End",
    PageUp: "PageUp",
    PageDown: "PageDown",
    CapsLock: "CapsLock",
    Backquote: "`",
    Minus: "-",
    Equal: "=",
    BracketLeft: "[",
    BracketRight: "]",
    Backslash: "\\",
    Semicolon: ";",
    Quote: "'",
    Comma: ",",
    Period: ".",
    Slash: "/"
  };
  if (special[code]) return special[code];
  if (code.startsWith("Key") && code.length === 4) return code.slice(3);
  if (code.startsWith("Digit") && code.length === 6) return code.slice(5);
  if (code.startsWith("Numpad")) return `Num ${code.slice(6)}`;
  return code;
}

export class KeybindManager {
  bindings: KeyBindMap;

  constructor() {
    this.bindings = this.load();
  }

  private load(): KeyBindMap {
    const def = createKeybindPreset("default");
    try {
      if (typeof window === "undefined" || !window.localStorage) return def;
      const raw = window.localStorage.getItem(KEYBIND_STORAGE_KEY);
      if (!raw) return def;
      const parsed = JSON.parse(raw) as Partial<Record<KeyAction, unknown>>;
      const result = createKeybindPreset("default");
      let upgradedFromV10TwoSlot = false;

      for (const meta of KEY_ACTION_META) {
        const val = parsed[meta.key];
        if (Array.isArray(val) && val.length >= 2) {
          if (val.length === 2) upgradedFromV10TwoSlot = true;
          result[meta.key] = [
            typeof val[0] === "string" ? val[0] : def[meta.key][0],
            typeof val[1] === "string" ? val[1] : def[meta.key][1],
            typeof val[2] === "string" ? val[2] : ""
          ];
        }
      }

      // 舊版 V10 只有 2 格存檔時，若無衝突自動補回右 Shift 甩尾與 X 氮氣，避免舊玩家按鍵失效
      if (upgradedFromV10TwoSlot) {
        const used = new Set<string>();
        for (const meta of KEY_ACTION_META) {
          for (const k of result[meta.key]) {
            if (k) used.add(k);
          }
        }
        if (!result.drift[2] && !used.has("ShiftRight") && result.drift.includes("ShiftLeft")) {
          result.drift[2] = "ShiftRight";
          used.add("ShiftRight");
        }
        if (!result.nitro[2] && !used.has("KeyX") && result.nitro.includes("KeyE")) {
          result.nitro[2] = "KeyX";
          used.add("KeyX");
        }
      }

      return result;
    } catch {
      return def;
    }
  }

  save(): void {
    try {
      if (typeof window === "undefined" || !window.localStorage) return;
      window.localStorage.setItem(KEYBIND_STORAGE_KEY, JSON.stringify(this.bindings));
    } catch {
      /* ignore */
    }
  }

  applyPreset(preset: KeyPresetId): void {
    this.bindings = createKeybindPreset(preset);
    this.save();
  }

  setBinding(action: KeyAction, slot: KeySlotIndex, code: string): void {
    // 清除其他動作重複綁定的同一個按鍵，避免衝突
    if (code) {
      for (const meta of KEY_ACTION_META) {
        const slots = this.bindings[meta.key];
        for (let i = 0; i < 3; i++) {
          if (slots[i] === code && !(meta.key === action && i === slot)) {
            slots[i] = "";
          }
        }
      }
    }
    this.bindings[action][slot] = code;
    this.save();
  }

  clearSlot(action: KeyAction, slot: KeySlotIndex): boolean {
    const slots = this.bindings[action];
    const nonEmptyCount = slots.filter((k) => k !== "").length;
    // 保留至少一個有效按鍵（mute / restart 允許只剩一鍵時不可全清空，避免誤刪所有鍵）
    if (nonEmptyCount <= 1 && slots[slot] !== "") return false;
    slots[slot] = "";
    this.save();
    return true;
  }

  matches(action: KeyAction, code: string): boolean {
    if (!code) return false;
    const slots = this.bindings[action];
    return slots[0] === code || slots[1] === code || slots[2] === code;
  }

  findActionForCode(code: string): KeyAction | null {
    if (!code) return null;
    for (const meta of KEY_ACTION_META) {
      if (this.matches(meta.key, code)) return meta.key;
    }
    return null;
  }

  isAnyKeyHeld(action: KeyAction, heldCodes: Set<string>): boolean {
    const slots = this.bindings[action];
    return (
      (slots[0] !== "" && heldCodes.has(slots[0])) ||
      (slots[1] !== "" && heldCodes.has(slots[1])) ||
      (slots[2] !== "" && heldCodes.has(slots[2]))
    );
  }

  /**
   * 只要是已綁定到任何遊戲動作的按鍵（以及方向鍵與空白鍵），一律攔截瀏覽器預設行為，
   * 避免 Alt 觸發選單列、/ 或 ' 觸發 Firefox 搜尋、F1-F10 / Tab / Enter / PageUp 干擾遊戲。
   */
  shouldPreventDefault(code: string): boolean {
    if (!code) return false;
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(code)) {
      return true;
    }
    return this.findActionForCode(code) !== null;
  }

  getActiveKeys(action: KeyAction): string[] {
    return this.bindings[action].filter((k) => k !== "");
  }

  getPrimaryLabel(action: KeyAction): string {
    const active = this.getActiveKeys(action);
    return formatKeyCode(active[0] ?? "");
  }

  getAllLabels(action: KeyAction): string[] {
    return this.getActiveKeys(action).map(formatKeyCode);
  }

  getPairLabel(action: KeyAction): string {
    const labels = this.getAllLabels(action);
    return labels.length > 0 ? labels.join(" / ") : "未設定";
  }
}
