import * as THREE from "three";
import type { MapDef } from "./types";

export function createRoadTexture(mapDef: MapDef, trackLength: number): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d")!;

  ctx.fillStyle = mapDef.roadBg;
  ctx.fillRect(0, 0, 512, 512);

  ctx.strokeStyle = "rgba(148, 163, 184, 0.13)";
  ctx.lineWidth = 3;
  for (let y = 0; y < 512; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }

  ctx.fillStyle = "rgba(255, 255, 255, 0.86)";
  ctx.fillRect(10, 0, 12, 512);
  ctx.fillRect(490, 0, 12, 512);

  ctx.fillStyle = mapDef.roadEdge;
  ctx.globalAlpha = 0.50;
  ctx.fillRect(30, 0, 5, 512);
  ctx.fillRect(477, 0, 5, 512);
  ctx.globalAlpha = 1;

  ctx.fillStyle = "rgba(226, 232, 240, 0.28)";
  ctx.fillRect(252, 24, 8, 140);
  ctx.fillRect(252, 285, 8, 140);

  ctx.strokeStyle = mapDef.roadEdge;
  ctx.globalAlpha = 0.45;
  ctx.lineWidth = 10;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(212, 245);
  ctx.lineTo(256, 200);
  ctx.lineTo(300, 245);
  ctx.stroke();
  ctx.globalAlpha = 1;

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, Math.max(40, Math.round(trackLength / 30)));
  tex.anisotropy = 4;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createCurbTexture(mapDef: MapDef, trackLength: number): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 256;
  const ctx = c.getContext("2d")!;

  const stripes = 4;
  const h = c.height / stripes;
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = i % 2 === 0 ? mapDef.curbA : mapDef.curbB;
    ctx.fillRect(0, i * h, 64, h);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, Math.max(60, Math.round(trackLength / 19)));
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createBarrierWallTexture(mapDef: MapDef, trackLength: number): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 128;
  const ctx = c.getContext("2d")!;

  ctx.fillStyle = mapDef.sceneryTheme === "neon" ? "#1e293b" : "#e2e8f0";
  ctx.fillRect(0, 0, 512, 128);

  ctx.fillStyle = "#475569";
  ctx.fillRect(0, 96, 512, 32);

  ctx.fillStyle = "#94a3b8";
  ctx.fillRect(0, 0, 512, 16);

  ctx.fillStyle = mapDef.roadEdge;
  ctx.fillRect(0, 48, 512, 24);

  ctx.fillStyle = "rgba(15, 23, 42, 0.35)";
  for (let x = 0; x < 512; x += 64) {
    ctx.fillRect(x, 0, 4, 128);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.repeat.set(Math.max(50, Math.round(trackLength / 28)), 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createCatchFenceTexture(mapDef: MapDef, trackLength: number): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext("2d")!;

  ctx.clearRect(0, 0, 256, 128);

  ctx.fillStyle = "rgba(241, 245, 249, 0.92)";
  ctx.fillRect(0, 4, 256, 10);
  ctx.fillStyle = mapDef.roadEdge;
  ctx.fillRect(0, 14, 256, 5);

  ctx.fillStyle = "rgba(226, 232, 240, 0.50)";
  for (let y = 34; y < 120; y += 20) {
    ctx.fillRect(0, y, 256, 3);
  }

  ctx.fillStyle = "rgba(226, 232, 240, 0.30)";
  for (let x = 0; x < 256; x += 32) {
    ctx.fillRect(x, 16, 2, 112);
  }

  ctx.fillStyle = "rgba(248, 250, 252, 0.95)";
  ctx.fillRect(0, 0, 14, 128);

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.repeat.set(Math.max(100, Math.round(trackLength / 12)), 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createChevronSignTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext("2d")!;

  ctx.fillStyle = "#0b1426";
  ctx.fillRect(0, 0, 256, 128);
  ctx.strokeStyle = "#f97316";
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, 248, 120);

  ctx.strokeStyle = "#fde047";
  ctx.lineWidth = 14;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  for (const offset of [62, 128, 194]) {
    ctx.beginPath();
    ctx.moveTo(offset - 22, 32);
    ctx.lineTo(offset + 14, 64);
    ctx.lineTo(offset - 22, 96);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createCheckeredTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 128;
  const ctx = c.getContext("2d")!;
  const cols = 16;
  const rows = 4;
  const cw = c.width / cols;
  const ch = c.height / rows;
  for (let r = 0; r < rows; r++) {
    for (let col = 0; col < cols; col++) {
      ctx.fillStyle = (r + col) % 2 === 0 ? "#ffffff" : "#0b1426";
      ctx.fillRect(col * cw, r * ch, cw, ch);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createBannerTexture(labelText: string, accentCss: string): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 192;
  const ctx = c.getContext("2d")!;

  ctx.fillStyle = "#0b1426";
  ctx.fillRect(0, 0, 1024, 192);

  ctx.strokeStyle = accentCss;
  ctx.lineWidth = 10;
  ctx.strokeRect(8, 8, 1008, 176);

  for (let r = 0; r < 4; r++) {
    for (let col = 0; col < 3; col++) {
      ctx.fillStyle = (r + col) % 2 === 0 ? "#ffffff" : accentCss;
      ctx.fillRect(28 + col * 24, 34 + r * 31, 24, 31);
      ctx.fillRect(924 + col * 24, 34 + r * 31, 24, 31);
    }
  }

  ctx.fillStyle = "#ffffff";
  ctx.font = "900 68px 'Noto Sans TC', 'Microsoft JhengHei', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(labelText, 512, 98);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createGroundGridTexture(mapDef: MapDef): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d")!;

  ctx.fillStyle = mapDef.groundBg;
  ctx.fillRect(0, 0, 512, 512);

  ctx.strokeStyle = mapDef.groundGrid;
  ctx.lineWidth = 3;
  ctx.strokeRect(0, 0, 512, 512);

  ctx.strokeStyle = mapDef.groundGrid;
  ctx.globalAlpha = 0.45;
  ctx.lineWidth = 1;
  for (let i = 128; i < 512; i += 128) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(64, 64);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createNameTagSprite(text: string, accentCss: string): THREE.Sprite {
  const c = document.createElement("canvas");
  c.width = 320;
  c.height = 84;
  const ctx = c.getContext("2d")!;

  ctx.fillStyle = "rgba(11, 20, 38, 0.86)";
  ctx.beginPath();
  if (typeof ctx.roundRect === "function") {
    ctx.roundRect(10, 12, 300, 60, 18);
  } else {
    ctx.rect(10, 12, 300, 60);
  }
  ctx.fill();

  ctx.strokeStyle = accentCss;
  ctx.lineWidth = 5;
  ctx.stroke();

  ctx.fillStyle = "#ffffff";
  ctx.font = "900 32px 'Noto Sans TC', 'Microsoft JhengHei', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 160, 43);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(7.4, 1.9, 1);
  sprite.position.set(0, 3.6, 0);
  return sprite;
}
