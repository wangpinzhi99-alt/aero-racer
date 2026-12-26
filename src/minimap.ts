import type { MapDef, Racer, TrackData } from "./types";

export function drawRaceMinimap(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  track: TrackData,
  racers: Racer[],
  localRacer: Racer | null
): void {
  const pad = 16;
  const spanX = track.bounds.maxX - track.bounds.minX || 1;
  const spanZ = track.bounds.maxZ - track.bounds.minZ || 1;
  const scale = Math.min((width - pad * 2) / spanX, (height - pad * 2) / spanZ);
  const offsetX = (width - spanX * scale) / 2 - track.bounds.minX * scale;
  const offsetY = (height - spanZ * scale) / 2 - track.bounds.minZ * scale;

  ctx.clearRect(0, 0, width, height);

  ctx.beginPath();
  for (let i = 0; i < track.samples.length; i += 3) {
    const p = track.samples[i].pos;
    const mx = p.x * scale + offsetX;
    const my = p.z * scale + offsetY;
    if (i === 0) ctx.moveTo(mx, my);
    else ctx.lineTo(mx, my);
  }
  ctx.closePath();
  ctx.strokeStyle = "rgba(148, 163, 184, 0.78)";
  ctx.lineWidth = 6;
  ctx.stroke();

  const cp0 = track.checkpoints[0].pos;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(cp0.x * scale + offsetX - 4, cp0.z * scale + offsetY - 4, 8, 8);

  for (const r of racers) {
    if (r.type === "local") continue;
    const rx = r.x * scale + offsetX;
    const ry = r.z * scale + offsetY;
    ctx.beginPath();
    ctx.arc(rx, ry, 3.2, 0, Math.PI * 2);
    ctx.fillStyle = r.theme.css;
    ctx.fill();
  }

  if (localRacer) {
    const px = localRacer.x * scale + offsetX;
    const py = localRacer.z * scale + offsetY;
    ctx.beginPath();
    ctx.arc(px, py, 5.2, 0, Math.PI * 2);
    ctx.fillStyle = "#fde047";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#0b1426";
    ctx.stroke();
  }
}

export function buildTrackSvgPreview(mapDef: MapDef): string {
  // 為選單中的地圖卡片產生精緻向量賽道輪廓預覽圖
  const pts = mapDef.points;
  let minX = Infinity;
  let maxX = -Infinity;
  let minZ = Infinity;
  let maxZ = -Infinity;
  for (const [x, z] of pts) {
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (z < minZ) minZ = z;
    if (z > maxZ) maxZ = z;
  }
  const w = 110;
  const h = 76;
  const pad = 12;
  const scale = Math.min((w - pad * 2) / (maxX - minX || 1), (h - pad * 2) / (maxZ - minZ || 1));
  const ox = (w - (maxX - minX) * scale) / 2 - minX * scale;
  const oy = (h - (maxZ - minZ) * scale) / 2 - minZ * scale;

  const dParts = pts.map(([x, z], i) => {
    const sx = (x * scale + ox).toFixed(1);
    const sy = (z * scale + oy).toFixed(1);
    return `${i === 0 ? "M" : "L"}${sx},${sy}`;
  });
  const startX = (pts[0][0] * scale + ox).toFixed(1);
  const startY = (pts[0][1] * scale + oy).toFixed(1);

  return `
    <svg class="track-svg-preview" viewBox="0 0 ${w} ${h}" aria-hidden="true">
      <path d="${dParts.join(" ")} Z" fill="none" stroke="${mapDef.roadEdge}" stroke-width="5.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.92" />
      <circle cx="${startX}" cy="${startY}" r="4.2" fill="#fde047" stroke="#0b1426" stroke-width="1.5" />
    </svg>
  `;
}
