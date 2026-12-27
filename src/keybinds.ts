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

export type KeyBindMap = Record<KeyAction, [string, string]>;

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
  { key: "restart", label: "快速重開比賽", desc: "比賽中或結算畫面立刻重新起跑" }
];

const KEYBIND_STORAGE_KEY = "aero-gt-keybinds-v10";

export function createKeybindPreset(preset: KeyPresetId): KeyBindMap {
  if (preset === "wasd_jk") {
    return {
      throttle: ["KeyW", "ArrowUp"],
      brake: ["KeyS", "ArrowDown"],
      left: ["KeyA", "ArrowLeft"],
      right: ["KeyD", "ArrowRight"],
      drift: ["KeyJ", "Space"],
      nitro: ["KeyK", "KeyL"],
      mute: ["KeyM", ""],
      restart: ["KeyR", ""]
    };
  }
  if (preset === "arrows_zx") {
    return {
      throttle: ["ArrowUp", "KeyW"],
      brake: ["ArrowDown", "KeyS"],
      left: ["ArrowLeft", "KeyA"],
      right: ["ArrowRight", "KeyD"],
      drift: ["KeyZ", "ShiftLeft"],
      nitro: ["KeyX", "KeyC"],
      mute: ["KeyM", ""],
      restart: ["KeyR", ""]
    };
  }
  return {
    throttle: ["ArrowUp", "KeyW"],
    brake: ["ArrowDown", "KeyS"],
    left: ["ArrowLeft", "KeyA"],
    right: ["ArrowRight", "KeyD"],
    drift: ["Space", "ShiftLeft"],
    nitro: ["KeyE", "KeyN"],
    mute: ["KeyM", ""],
    restart: ["KeyR", ""]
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
    Enter: "Enter",
    Tab: "Tab",
    Backspace: "Backspace",
    Backquote: "`",
    Minus: "-",
    Equal: "=",
    BracketLeft: "[",
    BracketRight: "]",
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
      const raw = window.localStorage.getItem(KEYBIND_STORAGE_KEY);
      if (!raw) return def;
      const parsed = JSON.parse(raw) as Partial<Record<KeyAction, unknown>>;
      const result = createKeybindPreset("default");
      for (const meta of KEY_ACTION_META) {
        const val = parsed[meta.key];
        if (Array.isArray(val) && val.length >= 2) {
          result[meta.key] = [
            typeof val[0] === "string" ? val[0] : def[meta.key][0],
            typeof val[1] === "string" ? val[1] : def[meta.key][1]
          ];
        }
      }
      return result;
    } catch {
      return def;
    }
  }

  save(): void {
    try {
      window.localStorage.setItem(KEYBIND_STORAGE_KEY, JSON.stringify(this.bindings));
    } catch {
      /* ignore */
    }
  }

  applyPreset(preset: KeyPresetId): void {
    this.bindings = createKeybindPreset(preset);
    this.save();
  }

  setBinding(action: KeyAction, slot: 0 | 1, code: string): void {
    // 清除其他動作重複綁定的同一個按鍵，避免衝突
    if (code) {
      for (const meta of KEY_ACTION_META) {
        const pair = this.bindings[meta.key];
        if (pair[0] === code && !(meta.key === action && slot === 0)) pair[0] = "";
        if (pair[1] === code && !(meta.key === action && slot === 1)) pair[1] = "";
      }
    }
    this.bindings[action][slot] = code;
    this.save();
  }

  clearSlot(action: KeyAction, slot: 0 | 1): void {
    // 避免把該動作兩個槽位全部清空導致無法操作（保留至少一個主要鍵，除非是副鍵）
    if (slot === 0 && !this.bindings[action][1]) return;
    this.bindings[action][slot] = "";
    this.save();
  }

  matches(action: KeyAction, code: string): boolean {
    const pair = this.bindings[action];
    return (pair[0] !== "" && pair[0] === code) || (pair[1] !== "" && pair[1] === code);
  }

  isAnyKeyHeld(action: KeyAction, heldCodes: Set<string>): boolean {
    const pair = this.bindings[action];
    return (pair[0] !== "" && heldCodes.has(pair[0])) || (pair[1] !== "" && heldCodes.has(pair[1]));
  }

  shouldPreventDefault(code: string): boolean {
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(code)) {
      return true;
    }
    for (const meta of KEY_ACTION_META) {
      if (this.matches(meta.key, code)) {
        return code === "Tab" || code === "Space" || code.startsWith("Arrow");
      }
    }
    return false;
  }

  getPrimaryLabel(action: KeyAction): string {
    const pair = this.bindings[action];
    return formatKeyCode(pair[0] || pair[1]);
  }

  getPairLabel(action: KeyAction): string {
    const [a, b] = this.bindings[action];
    if (a && b) return `${formatKeyCode(a)} / ${formatKeyCode(b)}`;
    return formatKeyCode(a || b);
  }
}
