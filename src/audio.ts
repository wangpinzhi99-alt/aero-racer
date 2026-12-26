import { GAME_CONFIG } from "./config";
import type { EngineToneId } from "./types";
import { clamp } from "./utils";

const AUDIO_STORAGE_KEY = "aero-gt-audio-v7";

export interface EngineTelemetry {
  active: boolean;
  speedRatio: number; // 0 .. 1.4
  throttle: boolean;
  braking: boolean;
  isDrifting: boolean;
  slipRad: number;
  isNitro: boolean;
  isBoost: boolean;
  tone: EngineToneId;
  engineLevel: number; // 0..3
  countdownRev: boolean;
}

export class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;

  // 引擎持續合成節點
  private engineOscMain: OscillatorNode | null = null;
  private engineOscSub: OscillatorNode | null = null;
  private engineOscHarm: OscillatorNode | null = null;
  private engineFilter: BiquadFilterNode | null = null;
  private engineGain: GainNode | null = null;

  // 輪胎甩尾尖叫持續節點
  private tireFilterA: BiquadFilterNode | null = null;
  private tireFilterB: BiquadFilterNode | null = null;
  private tireGain: GainNode | null = null;

  // 氮氣噴射持續節點
  private nitroFilter: BiquadFilterNode | null = null;
  private nitroGain: GainNode | null = null;
  private nitroHumOsc: OscillatorNode | null = null;
  private nitroHumGain: GainNode | null = null;

  private volume: number;
  private muted: boolean;
  private initialized = false;

  // 狀態追蹤（變速換檔聲、冷卻保護）
  private lastGear = 1;
  private lastWallHitAt = 0;
  private lastBumpAt = 0;
  private lastGearPopAt = 0;
  private smoothRpm = 0;

  constructor() {
    this.volume = GAME_CONFIG.defaultMasterVolume;
    this.muted = false;
    this.loadPrefs();
  }

  private loadPrefs(): void {
    try {
      const raw = window.localStorage.getItem(AUDIO_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as { volume?: number; muted?: boolean };
      if (typeof parsed.volume === "number" && Number.isFinite(parsed.volume)) {
        this.volume = clamp(parsed.volume, 0, 1);
      }
      if (typeof parsed.muted === "boolean") {
        this.muted = parsed.muted;
      }
    } catch {
      /* ignore */
    }
  }

  private savePrefs(): void {
    try {
      window.localStorage.setItem(
        AUDIO_STORAGE_KEY,
        JSON.stringify({ volume: this.volume, muted: this.muted })
      );
    } catch {
      /* ignore */
    }
  }

  getVolume(): number {
    return this.volume;
  }

  isMuted(): boolean {
    return this.muted;
  }

  setVolume(val: number): void {
    this.volume = clamp(val, 0, 1);
    if (this.volume > 0.01 && this.muted) {
      this.muted = false;
    }
    this.savePrefs();
    this.applyMasterGain();
  }

  toggleMute(): boolean {
    this.muted = !this.muted;
    this.savePrefs();
    this.applyMasterGain();
    return this.muted;
  }

  private applyMasterGain(): void {
    if (!this.ctx || !this.masterGain) return;
    const target = this.muted ? 0 : this.volume;
    this.masterGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.03);
  }

  unlock(): void {
    if (typeof window === "undefined") return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    if (!this.initialized) {
      this.setupGraph();
      this.initialized = true;
    }
  }

  private setupGraph(): void {
    if (!this.ctx) return;
    const ctx = this.ctx;

    this.compressor = ctx.createDynamicsCompressor();
    this.compressor.threshold.value = -14;
    this.compressor.knee.value = 18;
    this.compressor.ratio.value = 6;
    this.compressor.attack.value = 0.005;
    this.compressor.release.value = 0.12;

    this.masterGain = ctx.createGain();
    this.masterGain.gain.value = this.muted ? 0 : this.volume;
    this.compressor.connect(this.masterGain);
    this.masterGain.connect(ctx.destination);

    // 預先建立 2 秒白噪音緩衝（輪胎尖叫、氮氣噴射、擦撞火花共用）
    const sampleRate = ctx.sampleRate;
    const length = sampleRate * 2;
    const buffer = ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      // 柔和粉紅/白混合噪音，聽起來更真實不刺耳
      lastOut = (lastOut + 0.08 * white) / 1.08;
      data[i] = clamp(white * 0.55 + lastOut * 2.2, -1, 1);
    }
    this.noiseBuffer = buffer;

    // --- 1. 引擎持續合成鏈 ---
    this.engineFilter = ctx.createBiquadFilter();
    this.engineFilter.type = "lowpass";
    this.engineFilter.frequency.value = 340;
    this.engineFilter.Q.value = 2.4;

    this.engineGain = ctx.createGain();
    this.engineGain.gain.value = 0;

    this.engineOscMain = ctx.createOscillator();
    this.engineOscMain.type = "sawtooth";
    this.engineOscMain.frequency.value = 64;

    this.engineOscSub = ctx.createOscillator();
    this.engineOscSub.type = "triangle";
    this.engineOscSub.frequency.value = 32;

    this.engineOscHarm = ctx.createOscillator();
    this.engineOscHarm.type = "sawtooth";
    this.engineOscHarm.frequency.value = 128;

    const subGain = ctx.createGain();
    subGain.gain.value = 0.65;
    const harmGain = ctx.createGain();
    harmGain.gain.value = 0.28;

    this.engineOscMain.connect(this.engineFilter);
    this.engineOscSub.connect(subGain);
    subGain.connect(this.engineFilter);
    this.engineOscHarm.connect(harmGain);
    harmGain.connect(this.engineFilter);

    this.engineFilter.connect(this.engineGain);
    this.engineGain.connect(this.compressor);

    this.engineOscMain.start();
    this.engineOscSub.start();
    this.engineOscHarm.start();

    // --- 2. 輪胎甩尾尖叫鏈（雙窄頻共振濾波模擬橡膠擦地） ---
    const tireSrc = ctx.createBufferSource();
    tireSrc.buffer = this.noiseBuffer;
    tireSrc.loop = true;

    this.tireFilterA = ctx.createBiquadFilter();
    this.tireFilterA.type = "bandpass";
    this.tireFilterA.frequency.value = 960;
    this.tireFilterA.Q.value = 5.5;

    this.tireFilterB = ctx.createBiquadFilter();
    this.tireFilterB.type = "bandpass";
    this.tireFilterB.frequency.value = 1780;
    this.tireFilterB.Q.value = 7.0;

    this.tireGain = ctx.createGain();
    this.tireGain.gain.value = 0;

    tireSrc.connect(this.tireFilterA);
    tireSrc.connect(this.tireFilterB);
    this.tireFilterA.connect(this.tireGain);
    this.tireFilterB.connect(this.tireGain);
    this.tireGain.connect(this.compressor);
    tireSrc.start();

    // --- 3. 氮氣噴射持續噴流鏈 ---
    const nitroSrc = ctx.createBufferSource();
    nitroSrc.buffer = this.noiseBuffer;
    nitroSrc.loop = true;

    this.nitroFilter = ctx.createBiquadFilter();
    this.nitroFilter.type = "bandpass";
    this.nitroFilter.frequency.value = 720;
    this.nitroFilter.Q.value = 1.1;

    this.nitroGain = ctx.createGain();
    this.nitroGain.gain.value = 0;

    nitroSrc.connect(this.nitroFilter);
    this.nitroFilter.connect(this.nitroGain);
    this.nitroGain.connect(this.compressor);
    nitroSrc.start();

    this.nitroHumOsc = ctx.createOscillator();
    this.nitroHumOsc.type = "sine";
    this.nitroHumOsc.frequency.value = 180;
    this.nitroHumGain = ctx.createGain();
    this.nitroHumGain.gain.value = 0;
    this.nitroHumOsc.connect(this.nitroHumGain);
    this.nitroHumGain.connect(this.compressor);
    this.nitroHumOsc.start();
  }

  silenceContinuous(): void {
    if (!this.ctx || !this.initialized) return;
    const now = this.ctx.currentTime;
    this.engineGain?.gain.setTargetAtTime(0, now, 0.08);
    this.tireGain?.gain.setTargetAtTime(0, now, 0.06);
    this.nitroGain?.gain.setTargetAtTime(0, now, 0.06);
    this.nitroHumGain?.gain.setTargetAtTime(0, now, 0.06);
    this.lastGear = 1;
    this.smoothRpm = 0;
  }

  updateContinuous(tel: EngineTelemetry): void {
    if (!this.ctx || !this.initialized || this.ctx.state !== "running") return;
    const now = this.ctx.currentTime;

    if (!tel.active) {
      this.silenceContinuous();
      return;
    }

    // --- 引擎 6 速換檔與 RPM 計算 ---
    const spd = clamp(tel.speedRatio, 0, 1.45);
    const gearThresholds = [0, 0.2, 0.4, 0.62, 0.84, 1.08, 1.6];
    let gear = 1;
    for (let g = 1; g <= 6; g++) {
      if (spd >= gearThresholds[g - 1]) gear = g;
    }

    // 偵測升檔 → 觸發渦輪洩壓／排氣回火短音
    if (gear > this.lastGear && tel.throttle && now - this.lastGearPopAt > 0.25) {
      this.lastGearPopAt = now;
      this.playShiftPop(tel.engineLevel, tel.tone);
    }
    this.lastGear = gear;

    const gMin = gearThresholds[gear - 1];
    const gMax = gearThresholds[gear];
    const gearLocal = clamp((spd - gMin) / Math.max(0.15, gMax - gMin), 0, 1);

    let targetRpm = 0.16 + gearLocal * 0.72 + (gear - 1) * 0.05;
    if (tel.countdownRev) {
      targetRpm = tel.throttle ? 0.78 : 0.20;
    } else if (tel.isNitro) {
      targetRpm = Math.min(1.22, targetRpm + 0.24);
    } else if (tel.isBoost) {
      targetRpm = Math.min(1.14, targetRpm + 0.15);
    } else if (tel.throttle) {
      targetRpm += 0.08;
    }

    this.smoothRpm += (targetRpm - this.smoothRpm) * 0.18;

    // 依排氣聲浪改裝（sport / v8 / f1）調整音色與基頻
    let baseFreq = 62;
    let spanFreq = 165;
    let harmRatio = 2.0;
    let filterBase = 290;
    let filterSpan = 1350;

    if (tel.tone === "v8") {
      baseFreq = 44;
      spanFreq = 122;
      harmRatio = 1.5;
      filterBase = 240;
      filterSpan = 980;
      if (this.engineOscMain && this.engineOscMain.type !== "square") {
        this.engineOscMain.type = "square";
      }
    } else if (tel.tone === "f1") {
      baseFreq = 98;
      spanFreq = 265;
      harmRatio = 2.02;
      filterBase = 480;
      filterSpan = 2100;
      if (this.engineOscMain && this.engineOscMain.type !== "sawtooth") {
        this.engineOscMain.type = "sawtooth";
      }
    } else {
      if (this.engineOscMain && this.engineOscMain.type !== "sawtooth") {
        this.engineOscMain.type = "sawtooth";
      }
    }

    const levelPitchBoost = 1 + tel.engineLevel * 0.055;
    const freq = (baseFreq + this.smoothRpm * spanFreq) * levelPitchBoost;
    const cutoff = filterBase + this.smoothRpm * filterSpan + (tel.throttle ? 260 : 0);
    const engVol = clamp(
      0.065 + this.smoothRpm * 0.09 + (tel.throttle ? 0.04 : 0) + (tel.isNitro ? 0.025 : 0),
      0.05,
      0.22
    );

    this.engineOscMain?.frequency.setTargetAtTime(freq, now, 0.035);
    this.engineOscSub?.frequency.setTargetAtTime(freq * 0.5, now, 0.035);
    this.engineOscHarm?.frequency.setTargetAtTime(freq * harmRatio, now, 0.035);
    this.engineFilter?.frequency.setTargetAtTime(cutoff, now, 0.04);
    this.engineGain?.gain.setTargetAtTime(engVol, now, 0.05);

    // --- 輪胎甩尾尖叫 ---
    const absSlip = Math.abs(tel.slipRad);
    const sliding = (tel.isDrifting || absSlip > 0.14) && spd > 0.22;
    if (sliding) {
      const slipNorm = clamp((absSlip - 0.08) / 0.45, 0.15, 1.0);
      const speedNorm = clamp(spd, 0.25, 1.15);
      const tireVol = clamp(slipNorm * speedNorm * 0.19, 0, 0.21);
      const freqA = 880 + slipNorm * 360 + speedNorm * 140;
      const freqB = 1640 + slipNorm * 520;
      this.tireFilterA?.frequency.setTargetAtTime(freqA, now, 0.04);
      this.tireFilterB?.frequency.setTargetAtTime(freqB, now, 0.04);
      this.tireGain?.gain.setTargetAtTime(tireVol, now, 0.045);
    } else {
      this.tireGain?.gain.setTargetAtTime(0, now, 0.055);
    }

    // --- 氮氣持續噴流 ---
    if (tel.isNitro) {
      this.nitroFilter?.frequency.setTargetAtTime(980 + spd * 520, now, 0.05);
      this.nitroGain?.gain.setTargetAtTime(0.24, now, 0.04);
      this.nitroHumOsc?.frequency.setTargetAtTime(210 + spd * 180, now, 0.05);
      this.nitroHumGain?.gain.setTargetAtTime(0.08, now, 0.04);
    } else {
      this.nitroGain?.gain.setTargetAtTime(0, now, 0.07);
      this.nitroHumGain?.gain.setTargetAtTime(0, now, 0.07);
    }
  }

  private playShiftPop(engineLevel: number, tone: EngineToneId): void {
    if (!this.ctx || !this.compressor || !this.noiseBuffer) return;
    const now = this.ctx.currentTime;

    // 排氣回火短低頻脈衝
    const popOsc = this.ctx.createOscillator();
    const popGain = this.ctx.createGain();
    popOsc.type = "triangle";
    popOsc.frequency.setValueAtTime(tone === "v8" ? 130 : 190, now);
    popOsc.frequency.exponentialRampToValueAtTime(48, now + 0.085);
    const popAmp = 0.08 + engineLevel * 0.025;
    popGain.gain.setValueAtTime(popAmp, now);
    popGain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    popOsc.connect(popGain);
    popGain.connect(this.compressor);
    popOsc.start(now);
    popOsc.stop(now + 0.095);

    // 改裝渦輪 Lv.1 以上增加清脆渦輪洩壓「咻！」
    if (engineLevel >= 1) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const flt = this.ctx.createBiquadFilter();
      flt.type = "bandpass";
      flt.Q.value = 4.5;
      flt.frequency.setValueAtTime(2800 + engineLevel * 320, now);
      flt.frequency.exponentialRampToValueAtTime(1100, now + 0.14);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.045 + engineLevel * 0.022, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      src.connect(flt);
      flt.connect(g);
      g.connect(this.compressor);
      src.start(now);
      src.stop(now + 0.16);
    }
  }

  playUiClick(): void {
    this.unlock();
    if (!this.ctx || !this.compressor) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(760, now);
    osc.frequency.exponentialRampToValueAtTime(480, now + 0.045);
    g.gain.setValueAtTime(0.09, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    osc.connect(g);
    g.connect(this.compressor);
    osc.start(now);
    osc.stop(now + 0.055);
  }

  playUpgradeWrench(): void {
    this.unlock();
    if (!this.ctx || !this.compressor) return;
    const now = this.ctx.currentTime;
    // 機械氣動扳手兩段清脆金屬聲
    [0, 0.065].forEach((offset, idx) => {
      if (!this.ctx || !this.compressor) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(idx === 0 ? 520 : 880, now + offset);
      osc.frequency.exponentialRampToValueAtTime(idx === 0 ? 780 : 1240, now + offset + 0.05);
      g.gain.setValueAtTime(0.085, now + offset);
      g.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.06);
      osc.connect(g);
      g.connect(this.compressor);
      osc.start(now + offset);
      osc.stop(now + offset + 0.065);
    });
  }

  playGarageRev(tone: EngineToneId, engineLevel: number): void {
    this.unlock();
    if (!this.ctx || !this.compressor) return;
    const now = this.ctx.currentTime;

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const flt = this.ctx.createBiquadFilter();
    const g = this.ctx.createGain();

    osc1.type = tone === "v8" ? "square" : "sawtooth";
    osc2.type = "triangle";

    const startHz = tone === "v8" ? 55 : tone === "f1" ? 118 : 74;
    const peakHz = (tone === "v8" ? 185 : tone === "f1" ? 410 : 255) * (1 + engineLevel * 0.06);

    osc1.frequency.setValueAtTime(startHz, now);
    osc1.frequency.exponentialRampToValueAtTime(peakHz, now + 0.28);
    osc1.frequency.exponentialRampToValueAtTime(startHz * 1.15, now + 0.78);

    osc2.frequency.setValueAtTime(startHz * 0.5, now);
    osc2.frequency.exponentialRampToValueAtTime(peakHz * 0.5, now + 0.28);
    osc2.frequency.exponentialRampToValueAtTime(startHz * 0.55, now + 0.78);

    flt.type = "lowpass";
    flt.Q.value = 2.6;
    flt.frequency.setValueAtTime(360, now);
    flt.frequency.exponentialRampToValueAtTime(tone === "f1" ? 2600 : 1650, now + 0.26);
    flt.frequency.exponentialRampToValueAtTime(420, now + 0.78);

    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.18, now + 0.06);
    g.gain.setValueAtTime(0.16, now + 0.30);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.82);

    osc1.connect(flt);
    osc2.connect(flt);
    flt.connect(g);
    g.connect(this.compressor);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.85);
    osc2.stop(now + 0.85);

    // 鬆油門回火洩壓
    window.setTimeout(() => {
      if (this.ctx && this.ctx.state === "running") {
        this.playShiftPop(Math.max(1, engineLevel), tone);
      }
    }, 310);
  }

  playCountdownBeep(isGo: boolean): void {
    this.unlock();
    if (!this.ctx || !this.compressor) return;
    const now = this.ctx.currentTime;
    const freqs = isGo ? [880, 1318.5] : [440];
    const dur = isGo ? 0.42 : 0.18;

    for (const f of freqs) {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = isGo ? "triangle" : "sine";
      osc.frequency.setValueAtTime(f, now);
      g.gain.setValueAtTime(isGo ? 0.22 : 0.18, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc.connect(g);
      g.connect(this.compressor);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    }
  }

  playMiniTurbo(tier: number): void {
    this.unlock();
    if (!this.ctx || !this.compressor || !this.noiseBuffer) return;
    const now = this.ctx.currentTime;
    const isGold = tier >= 2;

    // 氣流推力 Whoosh
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const flt = this.ctx.createBiquadFilter();
    flt.type = "bandpass";
    flt.Q.value = 1.6;
    flt.frequency.setValueAtTime(isGold ? 520 : 420, now);
    flt.frequency.exponentialRampToValueAtTime(isGold ? 2400 : 1650, now + 0.24);
    const ng = this.ctx.createGain();
    ng.gain.setValueAtTime(isGold ? 0.24 : 0.18, now);
    ng.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
    src.connect(flt);
    flt.connect(ng);
    ng.connect(this.compressor);
    src.start(now);
    src.stop(now + 0.36);

    // 科技加速和弦音
    const notes = isGold ? [523.25, 783.99, 1046.5] : [440, 659.25];
    notes.forEach((hz) => {
      if (!this.ctx || !this.compressor) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(hz * 0.85, now);
      osc.frequency.exponentialRampToValueAtTime(hz * 1.12, now + 0.25);
      const lp = this.ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 2200;
      g.gain.setValueAtTime(0.065, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
      osc.connect(lp);
      lp.connect(g);
      g.connect(this.compressor);
      osc.start(now);
      osc.stop(now + 0.34);
    });
  }

  playNitroIgnite(): void {
    this.unlock();
    if (!this.ctx || !this.compressor) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.exponentialRampToValueAtTime(56, now + 0.22);
    g.gain.setValueAtTime(0.26, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    osc.connect(g);
    g.connect(this.compressor);
    osc.start(now);
    osc.stop(now + 0.25);
  }

  playWallHit(strength = 0.7): void {
    this.unlock();
    if (!this.ctx || !this.compressor || !this.noiseBuffer) return;
    const now = this.ctx.currentTime;
    if (now - this.lastWallHitAt < 0.16) return;
    this.lastWallHitAt = now;

    const amp = clamp(strength, 0.25, 1.0);
    // 低頻撞擊
    const thump = this.ctx.createOscillator();
    const tg = this.ctx.createGain();
    thump.type = "triangle";
    thump.frequency.setValueAtTime(125, now);
    thump.frequency.exponentialRampToValueAtTime(38, now + 0.12);
    tg.gain.setValueAtTime(0.22 * amp, now);
    tg.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    thump.connect(tg);
    tg.connect(this.compressor);
    thump.start(now);
    thump.stop(now + 0.15);

    // 金屬擦撞火花噪音
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const flt = this.ctx.createBiquadFilter();
    flt.type = "bandpass";
    flt.frequency.value = 1850;
    flt.Q.value = 2.0;
    const ng = this.ctx.createGain();
    ng.gain.setValueAtTime(0.18 * amp, now);
    ng.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    src.connect(flt);
    flt.connect(ng);
    ng.connect(this.compressor);
    src.start(now);
    src.stop(now + 0.16);
  }

  playCarBump(): void {
    this.unlock();
    if (!this.ctx || !this.compressor) return;
    const now = this.ctx.currentTime;
    if (now - this.lastBumpAt < 0.22) return;
    this.lastBumpAt = now;

    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(52, now + 0.09);
    g.gain.setValueAtTime(0.16, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    osc.connect(g);
    g.connect(this.compressor);
    osc.start(now);
    osc.stop(now + 0.11);
  }

  playCheckpoint(): void {
    if (!this.ctx || !this.compressor || this.ctx.state !== "running") return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(987.77, now);
    osc.frequency.exponentialRampToValueAtTime(1318.5, now + 0.07);
    g.gain.setValueAtTime(0.055, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    osc.connect(g);
    g.connect(this.compressor);
    osc.start(now);
    osc.stop(now + 0.1);
  }

  playLapComplete(isFinalLap: boolean): void {
    this.unlock();
    if (!this.ctx || !this.compressor) return;
    const now = this.ctx.currentTime;
    const notes = isFinalLap ? [659.25, 880, 1174.66] : [587.33, 880];
    notes.forEach((hz, i) => {
      if (!this.ctx || !this.compressor) return;
      const t = now + i * 0.09;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(hz, t);
      g.gain.setValueAtTime(0.16, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
      osc.connect(g);
      g.connect(this.compressor);
      osc.start(t);
      osc.stop(t + 0.26);
    });
  }

  playFinish(isWin: boolean): void {
    this.unlock();
    if (!this.ctx || !this.compressor) return;
    const now = this.ctx.currentTime;
    const notes = isWin
      ? [523.25, 659.25, 783.99, 1046.5]
      : [440, 554.37, 659.25];
    notes.forEach((hz, i) => {
      if (!this.ctx || !this.compressor) return;
      const t = now + i * 0.105;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(hz, t);
      g.gain.setValueAtTime(0.18, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.48);
      osc.connect(g);
      g.connect(this.compressor);
      osc.start(t);
      osc.stop(t + 0.5);
    });
  }
}
