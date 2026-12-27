import { clamp } from "./utils";

// 精簡 WebHID 型別宣告（免額外安裝 @types/w3c-web-hid，相容 Chrome / Edge）
interface WebHidCollection {
  usagePage?: number;
  usage?: number;
}

interface WebHidDeviceLike {
  opened: boolean;
  vendorId: number;
  productId: number;
  productName: string;
  collections?: WebHidCollection[];
  open(): Promise<void>;
  close(): Promise<void>;
  sendFeatureReport(reportId: number, data: BufferSource): Promise<void>;
  addEventListener(type: "inputreport", listener: (e: WebHidInputReportEvent) => void): void;
  removeEventListener(type: "inputreport", listener: (e: WebHidInputReportEvent) => void): void;
}

interface WebHidInputReportEvent extends Event {
  reportId: number;
  data: DataView;
}

interface WebHidNavigatorLike {
  getDevices(): Promise<WebHidDeviceLike[]>;
  requestDevice(options: { filters: { vendorId: number; productId?: number }[] }): Promise<WebHidDeviceLike[]>;
  addEventListener(type: "disconnect", listener: (e: Event & { device?: WebHidDeviceLike }) => void): void;
}

export interface SteamHidSnapshot {
  connected: boolean;
  label: string;
  lx: number; // -1 .. +1（左負右正）
  ly: number; // -1 .. +1（上負下正，與標準手把一致）
  rx: number; // -1 .. +1（右觸控板左右）
  rt: number; // 0 .. 1（右類比板機）
  lt: number; // 0 .. 1（左類比板機）
  a: boolean;
  b: boolean;
  x: boolean;
  y: boolean;
  lb: boolean;
  rb: boolean;
  lg: boolean; // 左背鍵（Left Grip Paddle）
  rg: boolean; // 右背鍵（Right Grip Paddle）
  start: boolean;
  back: boolean;
  steam: boolean;
  up: boolean;
  down: boolean;
  left: boolean;
  right: boolean;
  pressedIndices: number[];
}

const VALVE_VENDOR_ID = 0x28de;

function getWebHid(): WebHidNavigatorLike | null {
  if (typeof navigator === "undefined") return null;
  const nav = navigator as unknown as { hid?: WebHidNavigatorLike };
  return nav.hid ?? null;
}

export function isWebHidSupported(): boolean {
  return getWebHid() !== null;
}

function formatSteamProductName(productId: number, rawName: string): string {
  if (productId === 0x1102) return "Steam 手把 (USB 有線)";
  if (productId === 0x1142) return "Steam 手把 (無線接收器)";
  if (productId === 0x1106) return "Steam 手把 (藍牙)";
  if (productId === 0x1205) return "Steam Deck 控制器";
  return rawName ? `Steam (${rawName.slice(0, 14)})` : "Steam 手把 (WebHID)";
}

export class SteamHidController {
  connected = false;
  label = "";

  private device: WebHidDeviceLike | null = null;
  private state: SteamHidSnapshot = this.createEmptyState();
  private lastHapticAt = 0;
  private readonly onChange?: (connected: boolean, label: string) => void;
  private readonly boundInputHandler: (e: WebHidInputReportEvent) => void;

  constructor(onChange?: (connected: boolean, label: string) => void) {
    this.onChange = onChange;
    this.boundInputHandler = (e) => this.handleInputReport(e);

    const hid = getWebHid();
    if (hid) {
      hid.addEventListener("disconnect", (ev) => {
        if (this.device && ev.device === this.device) {
          this.detachDevice();
        }
      });
    }
  }

  private createEmptyState(): SteamHidSnapshot {
    return {
      connected: false,
      label: "",
      lx: 0,
      ly: 0,
      rx: 0,
      rt: 0,
      lt: 0,
      a: false,
      b: false,
      x: false,
      y: false,
      lb: false,
      rb: false,
      lg: false,
      rg: false,
      start: false,
      back: false,
      steam: false,
      up: false,
      down: false,
      left: false,
      right: false,
      pressedIndices: []
    };
  }

  getSnapshot(): SteamHidSnapshot {
    return this.state;
  }

  async tryReconnectPaired(): Promise<boolean> {
    const hid = getWebHid();
    if (!hid) return false;
    try {
      const devices = await hid.getDevices();
      const candidate = this.pickBestDevice(devices);
      if (!candidate) return false;
      return await this.attachDevice(candidate);
    } catch {
      return false;
    }
  }

  async connectInteractive(): Promise<{ ok: boolean; message: string }> {
    const hid = getWebHid();
    if (!hid) {
      return {
        ok: false,
        message: "目前瀏覽器不支援 WebHID 直連；請改用 Chrome / Edge，或直接開啟 Steam 後按手把任意鍵自動連線。"
      };
    }

    try {
      const devices = await hid.requestDevice({
        filters: [{ vendorId: VALVE_VENDOR_ID }]
      });
      if (!devices || devices.length === 0) {
        return { ok: false, message: "未選擇 Steam 手把裝置。" };
      }
      const best = this.pickBestDevice(devices) ?? devices[0];
      const ok = await this.attachDevice(best);
      if (!ok) {
        return { ok: false, message: "無法開啟 Steam 手把介面，請確認裝置未被其他程式獨佔後重試。" };
      }
      return { ok: true, message: `已透過 WebHID 直連 ${this.label}！` };
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      return { ok: false, message: `直連取消或失敗（${msg}）` };
    }
  }

  private pickBestDevice(devices: WebHidDeviceLike[]): WebHidDeviceLike | null {
    const valveDevs = devices.filter((d) => d.vendorId === VALVE_VENDOR_ID);
    if (valveDevs.length === 0) return null;
    // 優先選取 Valve 專屬控制介面（usagePage 0xff00）
    const vendorInterface = valveDevs.find((d) =>
      d.collections?.some((c) => c.usagePage === 0xff00)
    );
    return vendorInterface ?? valveDevs[0];
  }

  private async attachDevice(dev: WebHidDeviceLike): Promise<boolean> {
    try {
      if (this.device && this.device !== dev) {
        this.detachDevice();
      }
      if (!dev.opened) {
        await dev.open();
      }
      this.device = dev;
      this.connected = true;
      this.label = formatSteamProductName(dev.productId, dev.productName);
      this.state = { ...this.createEmptyState(), connected: true, label: this.label };
      dev.addEventListener("inputreport", this.boundInputHandler);
      this.onChange?.(true, this.label);
      return true;
    } catch {
      return false;
    }
  }

  detachDevice(): void {
    if (this.device) {
      try {
        this.device.removeEventListener("inputreport", this.boundInputHandler);
      } catch {
        /* ignore */
      }
      this.device = null;
    }
    this.connected = false;
    this.label = "";
    this.state = this.createEmptyState();
    this.onChange?.(false, "");
  }

  // 解析 Valve Steam Controller 64-byte HID Input Report（相容有線 0x1102 與無線接收器 0x1142）
  private handleInputReport(ev: WebHidInputReportEvent): void {
    const dv = ev.data;
    if (!dv || dv.byteLength < 24) return;

    const reportType = dv.getUint8(2);
    // 無線接收器連線狀態封包
    if (reportType === 0x03 && dv.byteLength >= 5) {
      const wirelessStatus = dv.getUint8(4);
      if (wirelessStatus === 0x01) {
        // 手把休眠／斷線
        this.state = { ...this.createEmptyState(), connected: false, label: this.label };
      } else if (wirelessStatus === 0x02) {
        this.state.connected = true;
      }
      return;
    }

    // 0x01 = 標準即時輸入封包（PT_INPUT_DATA）
    if (reportType !== 0x01) return;

    const b0 = dv.getUint8(8);
    const b1 = dv.getUint8(9);
    const b2 = dv.getUint8(10);

    const ltRaw = dv.getUint8(11);
    const rtRaw = dv.getUint8(12);

    const rawLx = dv.getInt16(16, true);
    const rawLy = dv.getInt16(18, true);
    const rawRx = dv.getInt16(20, true);

    const leftPadTouched = (b2 & 0x08) !== 0;
    const rightPadTouched = (b2 & 0x10) !== 0;
    const leftStickAndPad = (b2 & 0x80) !== 0;

    // 左搖桿 X/Y（當僅觸碰左圓盤時若未推搖桿則由 D-Pad 控制，推搖桿直接取類比值）
    let lx = 0;
    let ly = 0;
    if (!leftPadTouched || leftStickAndPad) {
      lx = clamp(rawLx / 32767, -1, 1);
      // Valve 原始 Y 軸向上為正，反轉成標準手把（向上為負）
      ly = clamp(-rawLy / 32767, -1, 1);
    }

    const rx = rightPadTouched ? clamp(rawRx / 32767, -1, 1) : 0;

    const rtFull = (b0 & 0x01) !== 0;
    const ltFull = (b0 & 0x02) !== 0;
    const rb = (b0 & 0x04) !== 0;
    const lb = (b0 & 0x08) !== 0;
    const y = (b0 & 0x10) !== 0;
    const b = (b0 & 0x20) !== 0;
    const x = (b0 & 0x40) !== 0;
    const a = (b0 & 0x80) !== 0;

    const up = (b1 & 0x01) !== 0;
    const right = (b1 & 0x02) !== 0;
    const left = (b1 & 0x04) !== 0;
    const down = (b1 & 0x08) !== 0;
    const back = (b1 & 0x10) !== 0;
    const steam = (b1 & 0x20) !== 0;
    const start = (b1 & 0x40) !== 0;
    const lg = (b1 & 0x80) !== 0;
    const rg = (b2 & 0x01) !== 0;

    const rt = rtFull ? 1 : clamp(rtRaw / 255, 0, 1);
    const lt = ltFull ? 1 : clamp(ltRaw / 255, 0, 1);

    const pressedIndices: number[] = [];
    if (a) pressedIndices.push(0);
    if (b) pressedIndices.push(1);
    if (x) pressedIndices.push(2);
    if (y) pressedIndices.push(3);
    if (lb) pressedIndices.push(4);
    if (rb) pressedIndices.push(5);
    if (lt > 0.25) pressedIndices.push(6);
    if (rt > 0.25) pressedIndices.push(7);
    if (back) pressedIndices.push(8);
    if (start) pressedIndices.push(9);
    if (lg) pressedIndices.push(16); // 左背鍵
    if (rg) pressedIndices.push(17); // 右背鍵

    this.state = {
      connected: true,
      label: this.label,
      lx,
      ly,
      rx,
      rt,
      lt,
      a,
      b,
      x,
      y,
      lb,
      rb,
      lg,
      rg,
      start,
      back,
      steam,
      up,
      down,
      left,
      right,
      pressedIndices
    };
  }

  // Valve Steam Controller 雙線性觸覺震動脈衝（Feature Report 0x8f）
  pulseHaptic(strength: number, durationMs: number): void {
    if (!this.device || !this.device.opened || !this.connected) return;
    const now = performance.now();
    if (now - this.lastHapticAt < 90) return;
    this.lastHapticAt = now;

    const amp = Math.round(clamp(strength, 0.1, 1) * 900);
    const period = 1800;
    const count = Math.round(clamp(durationMs / 18, 2, 18));

    // 左（1）與右（0）觸覺馬達各發送一次精簡脈衝
    for (const side of [0, 1]) {
      const payload = new Uint8Array(64);
      payload[0] = 0x8f; // ID_TRIGGER_HAPTIC_PULSE
      payload[1] = 0x07; // 長度
      payload[2] = side; // 0 = 右、1 = 左
      payload[3] = amp & 0xff;
      payload[4] = (amp >> 8) & 0xff;
      payload[5] = period & 0xff;
      payload[6] = (period >> 8) & 0xff;
      payload[7] = count & 0xff;
      payload[8] = (count >> 8) & 0xff;
      this.device.sendFeatureReport(0x00, payload).catch(() => {});
    }
  }
}
