import * as THREE from "three";
import { FENCE_HALF_WIDTH, NUM_CHECKPOINTS, TRACK_HALF_WIDTH, TRACK_SAMPLES_COUNT } from "./config";
import {
  createBannerTexture,
  createBarrierWallTexture,
  createCatchFenceTexture,
  createCheckeredTexture,
  createChevronSignTexture,
  createCurbTexture,
  createGroundGridTexture,
  createRoadTexture
} from "./textures";
import type { Checkpoint, MapDef, TrackData, TrackSample } from "./types";
import { clamp } from "./utils";

const UP = new THREE.Vector3(0, 1, 0);

function buildRibbonGeometry(
  samples: TrackSample[],
  innerHalfW: number,
  outerHalfW: number,
  yLevel: number
): THREE.BufferGeometry {
  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const count = samples.length;

  for (let i = 0; i <= count; i++) {
    const s = samples[i % count];
    const vCoord = i / count;

    const leftPt = new THREE.Vector3().copy(s.pos).addScaledVector(s.right, innerHalfW);
    const rightPt = new THREE.Vector3().copy(s.pos).addScaledVector(s.right, outerHalfW);

    positions.push(leftPt.x, yLevel, leftPt.z, rightPt.x, yLevel, rightPt.z);
    normals.push(0, 1, 0, 0, 1, 0);
    uvs.push(0, vCoord, 1, vCoord);

    if (i < count) {
      const base = i * 2;
      indices.push(base, base + 1, base + 2, base + 1, base + 3, base + 2);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

function buildTexturedWallGeometry(
  samples: TrackSample[],
  offsetX: number,
  yBottom: number,
  yTop: number
): THREE.BufferGeometry {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const count = samples.length;

  for (let i = 0; i <= count; i++) {
    const s = samples[i % count];
    const uCoord = i / count;
    const pt = new THREE.Vector3().copy(s.pos).addScaledVector(s.right, offsetX);

    positions.push(pt.x, yBottom, pt.z, pt.x, yTop, pt.z);
    uvs.push(uCoord, 0, uCoord, 1);

    if (i < count) {
      const b = i * 2;
      indices.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function addMapScenery(
  group: THREE.Group,
  mapDef: MapDef,
  samples: TrackSample[],
  bounds: { minX: number; maxX: number; minZ: number; maxZ: number }
): void {
  const bldgWhiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35, metalness: 0.25 });
  const bldgGlassMat = new THREE.MeshStandardMaterial({ color: 0x60a5fa, roughness: 0.2, metalness: 0.6 });
  const bldgSilverMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.4, metalness: 0.4 });
  const snowMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.65, metalness: 0.08 });
  const iceRockMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.55, metalness: 0.2 });
  const solarMat = new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.25, metalness: 0.65 });
  const neonTowerMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35, metalness: 0.55 });
  const neonPinkMat = new THREE.MeshBasicMaterial({ color: 0xf43f5e });
  const neonCyanMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
  const mesaBaseMat = new THREE.MeshStandardMaterial({ color: 0xc26a3d, roughness: 0.85, metalness: 0.05 });
  const mesaTopMat = new THREE.MeshStandardMaterial({ color: 0xe69f68, roughness: 0.8, metalness: 0.05 });
  const skyRingMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25, metalness: 0.45 });
  const skyGoldMat = new THREE.MeshBasicMaterial({ color: 0xfde047 });

  const minClearance = FENCE_HALF_WIDTH + 38;
  function isFarFromTrack(x: number, z: number): boolean {
    for (let i = 0; i < samples.length; i += 5) {
      const p = samples[i].pos;
      if (Math.hypot(x - p.x, z - p.z) < minClearance) return false;
    }
    return true;
  }

  const cx = (bounds.minX + bounds.maxX) / 2;
  const cz = (bounds.minZ + bounds.maxZ) / 2;
  const wSpan = bounds.maxX - bounds.minX;
  const zSpan = bounds.maxZ - bounds.minZ;

  // 在大型賽道內外均勻撒 26 個候選風景點（自動跳過距離賽道過近的點）
  const candidates: [number, number][] = [
    [cx, cz],
    [cx + wSpan * 0.18, cz - zSpan * 0.18],
    [cx - wSpan * 0.18, cz + zSpan * 0.18],
    [cx + wSpan * 0.22, cz + zSpan * 0.15],
    [cx - wSpan * 0.22, cz - zSpan * 0.15],
    [bounds.minX - 110, bounds.minZ - 95],
    [bounds.maxX + 110, bounds.minZ - 95],
    [bounds.minX - 110, bounds.maxZ + 95],
    [bounds.maxX + 110, bounds.maxZ + 95],
    [cx, bounds.minZ - 125],
    [cx, bounds.maxZ + 125],
    [bounds.minX - 125, cz],
    [bounds.maxX + 125, cz],
    [bounds.minX - 115, cz - zSpan * 0.28],
    [bounds.maxX + 115, cz - zSpan * 0.28],
    [bounds.minX - 115, cz + zSpan * 0.28],
    [bounds.maxX + 115, cz + zSpan * 0.28],
    [cx - wSpan * 0.28, bounds.minZ - 115],
    [cx + wSpan * 0.28, bounds.minZ - 115],
    [cx - wSpan * 0.28, bounds.maxZ + 115],
    [cx + wSpan * 0.28, bounds.maxZ + 115],
    [bounds.minX - 140, cz + 40],
    [bounds.maxX + 140, cz - 40]
  ];

  candidates.forEach(([x, z], idx) => {
    if (!isFarFromTrack(x, z)) return;

    if (mapDef.sceneryTheme === "alpine") {
      const h = 85 + (idx % 4) * 32;
      const r = 48 + (idx % 3) * 16;
      const peakGroup = new THREE.Group();
      peakGroup.position.set(x, -24, z);

      const baseCone = new THREE.Mesh(new THREE.ConeGeometry(r, h, 6), iceRockMat);
      baseCone.position.y = h / 2;
      peakGroup.add(baseCone);

      const snowCap = new THREE.Mesh(new THREE.ConeGeometry(r * 0.52, h * 0.48, 6), snowMat);
      snowCap.position.y = h * 0.78;
      peakGroup.add(snowCap);

      group.add(peakGroup);
    } else if (mapDef.sceneryTheme === "coastal") {
      const towerGroup = new THREE.Group();
      towerGroup.position.set(x, -24, z);

      const h = 52 + (idx % 4) * 18;
      const base = new THREE.Mesh(new THREE.CylinderGeometry(18, 22, 14, 10), bldgWhiteMat);
      base.position.y = 7;
      towerGroup.add(base);

      const mast = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 5.4, h, 10), bldgWhiteMat);
      mast.position.y = h / 2 + 8;
      towerGroup.add(mast);

      const panel = new THREE.Mesh(new THREE.BoxGeometry(32, 1.2, 18), solarMat);
      panel.position.y = h + 10;
      panel.rotation.x = 0.35;
      panel.rotation.y = idx * 0.9;
      towerGroup.add(panel);

      group.add(towerGroup);
    } else if (mapDef.sceneryTheme === "neon") {
      // 霓虹都會摩天大樓（夜景高對比科技感！）
      const w = 36 + (idx % 3) * 10;
      const h = 88 + (idx % 5) * 28;
      const tGroup = new THREE.Group();
      tGroup.position.set(x, -24, z);

      const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), neonTowerMat);
      body.position.y = h / 2;
      tGroup.add(body);

      const stripMat = idx % 2 === 0 ? neonCyanMat : neonPinkMat;
      const crown = new THREE.Mesh(new THREE.BoxGeometry(w + 1.4, 3.2, w + 1.4), stripMat);
      crown.position.y = h - 5;
      tGroup.add(crown);

      const midBand = new THREE.Mesh(new THREE.BoxGeometry(w + 1.0, 2.2, w + 1.0), idx % 2 === 0 ? neonPinkMat : neonCyanMat);
      midBand.position.y = h * 0.52;
      tGroup.add(midBand);

      group.add(tGroup);
    } else if (mapDef.sceneryTheme === "canyon") {
      // 紅岩峽谷平頂方山（Mesa）
      const h = 55 + (idx % 4) * 24;
      const rTop = 26 + (idx % 3) * 10;
      const mGroup = new THREE.Group();
      mGroup.position.set(x, -24, z);

      const mesa = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rTop * 1.65, h, 7), mesaBaseMat);
      mesa.position.y = h / 2;
      mGroup.add(mesa);

      const cap = new THREE.Mesh(new THREE.CylinderGeometry(rTop * 0.96, rTop * 1.04, 6, 7), mesaTopMat);
      cap.position.y = h + 2;
      mGroup.add(cap);

      group.add(mGroup);
    } else if (mapDef.sceneryTheme === "sky") {
      // 雲端巨塔＋懸浮科技光環
      const h = 76 + (idx % 4) * 26;
      const sGroup = new THREE.Group();
      sGroup.position.set(x, -24, z);

      const tower = new THREE.Mesh(new THREE.CylinderGeometry(10, 16, h, 10), skyRingMat);
      tower.position.y = h / 2;
      sGroup.add(tower);

      const ring = new THREE.Mesh(new THREE.TorusGeometry(22, 1.8, 8, 20), skyGoldMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = h * 0.78;
      sGroup.add(ring);

      group.add(sGroup);
    } else {
      const w = 34 + (idx % 3) * 10;
      const h = 68 + (idx % 4) * 22;
      const bGroup = new THREE.Group();
      bGroup.position.set(x, -24, z);

      const body = new THREE.Mesh(
        new THREE.BoxGeometry(w, h, w),
        idx % 2 === 0 ? bldgWhiteMat : bldgSilverMat
      );
      body.position.y = h / 2;
      bGroup.add(body);

      const glassBand = new THREE.Mesh(
        new THREE.BoxGeometry(w + 0.8, h * 0.14, w + 0.8),
        bldgGlassMat
      );
      glassBand.position.y = h * 0.72;
      bGroup.add(glassBand);

      if (idx % 3 === 0) {
        const dome = new THREE.Mesh(new THREE.SphereGeometry(w * 0.28, 12, 10), bldgWhiteMat);
        dome.position.y = h + w * 0.16;
        bGroup.add(dome);
      } else {
        const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 1.4, 24, 8), bldgSilverMat);
        spire.position.y = h + 12;
        bGroup.add(spire);
      }

      group.add(bGroup);
    }
  });
}

export function buildTrackData(mapDef: MapDef): TrackData {
  const worldGroup = new THREE.Group();
  const ctrlPts = mapDef.points.map(([x, z]) => new THREE.Vector3(x, 0, z));
  const curve = new THREE.CatmullRomCurve3(ctrlPts, true, "catmullrom", 0.5);
  const length = curve.getLength();
  const samples: TrackSample[] = [];

  let minX = Infinity;
  let maxX = -Infinity;
  let minZ = Infinity;
  let maxZ = -Infinity;

  for (let i = 0; i < TRACK_SAMPLES_COUNT; i++) {
    const u = i / TRACK_SAMPLES_COUNT;
    const pos = curve.getPointAt(u);
    const tangent = curve.getTangentAt(u).setY(0).normalize();
    const right = new THREE.Vector3().crossVectors(tangent, UP).normalize();
    samples.push({ u, dist: u * length, pos, tangent, right, turnAngle: 0 });
    if (pos.x < minX) minX = pos.x;
    if (pos.x > maxX) maxX = pos.x;
    if (pos.z < minZ) minZ = pos.z;
    if (pos.z > maxZ) maxZ = pos.z;
  }

  for (let i = 0; i < TRACK_SAMPLES_COUNT; i++) {
    const prev = samples[(i - 3 + TRACK_SAMPLES_COUNT) % TRACK_SAMPLES_COUNT];
    const next = samples[(i + 3) % TRACK_SAMPLES_COUNT];
    samples[i].turnAngle = Math.acos(clamp(prev.tangent.dot(next.tangent), -1, 1));
  }

  const checkpoints: Checkpoint[] = [];
  for (let i = 0; i < NUM_CHECKPOINTS; i++) {
    const u = i / NUM_CHECKPOINTS;
    const pos = curve.getPointAt(u);
    const tangent = curve.getTangentAt(u).setY(0).normalize();
    const right = new THREE.Vector3().crossVectors(tangent, UP).normalize();
    checkpoints.push({ index: i, u, pos, tangent, right });
  }

  const bounds = { minX, maxX, minZ, maxZ };

  // 1. 下方超大地表平面（4800 x 4800 支援 4.5km 旗艦地圖）
  const groundMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(4800, 4800),
    new THREE.MeshStandardMaterial({
      map: createGroundGridTexture(mapDef),
      roughness: mapDef.sceneryTheme === "coastal" ? 0.35 : 0.82,
      metalness: mapDef.sceneryTheme === "coastal" ? 0.25 : 0.1
    })
  );
  groundMesh.rotation.x = -Math.PI / 2;
  groundMesh.position.set((minX + maxX) / 2, -24, (minZ + maxZ) / 2);
  worldGroup.add(groundMesh);

  // 2. 主柏油路面（總寬 35 單位）
  const roadMesh = new THREE.Mesh(
    buildRibbonGeometry(samples, -TRACK_HALF_WIDTH, TRACK_HALF_WIDTH, 0.02),
    new THREE.MeshStandardMaterial({
      map: createRoadTexture(mapDef, length),
      roughness: 0.5,
      metalness: 0.22
    })
  );
  worldGroup.add(roadMesh);

  // 3. 兩側路緣石（Curbs）
  const curbMat = new THREE.MeshStandardMaterial({
    map: createCurbTexture(mapDef, length),
    roughness: 0.45,
    metalness: 0.18
  });
  worldGroup.add(
    new THREE.Mesh(buildRibbonGeometry(samples, -FENCE_HALF_WIDTH, -TRACK_HALF_WIDTH, 0.05), curbMat),
    new THREE.Mesh(buildRibbonGeometry(samples, TRACK_HALF_WIDTH, FENCE_HALF_WIDTH, 0.05), curbMat)
  );

  // 4. 跑道邊界實體護欄＋科技圍欄
  const deckSideMat = new THREE.MeshStandardMaterial({
    color: mapDef.sceneryTheme === "neon" ? 0x1e293b : 0x94a3b8,
    roughness: 0.4,
    metalness: 0.5,
    side: THREE.DoubleSide
  });
  worldGroup.add(
    new THREE.Mesh(buildTexturedWallGeometry(samples, -FENCE_HALF_WIDTH - 0.9, -3.4, 0.05), deckSideMat),
    new THREE.Mesh(buildTexturedWallGeometry(samples, FENCE_HALF_WIDTH + 0.9, -3.4, 0.05), deckSideMat)
  );

  const barrierMat = new THREE.MeshStandardMaterial({
    map: createBarrierWallTexture(mapDef, length),
    roughness: 0.35,
    metalness: 0.35,
    side: THREE.DoubleSide
  });
  const barrierTopMat = new THREE.MeshStandardMaterial({
    color: mapDef.sceneryTheme === "neon" ? 0x475569 : 0xf1f5f9,
    roughness: 0.35,
    metalness: 0.4
  });

  for (const side of [-1, 1]) {
    const innerEdge = side * FENCE_HALF_WIDTH;
    const outerEdge = side * (FENCE_HALF_WIDTH + 0.9);
    const leftX = Math.min(innerEdge, outerEdge);
    const rightX = Math.max(innerEdge, outerEdge);

    worldGroup.add(
      new THREE.Mesh(buildTexturedWallGeometry(samples, innerEdge, 0.02, 1.48), barrierMat),
      new THREE.Mesh(buildTexturedWallGeometry(samples, outerEdge, 0.02, 1.48), barrierMat),
      new THREE.Mesh(buildRibbonGeometry(samples, leftX, rightX, 1.48), barrierTopMat)
    );
  }

  const catchFenceMat = new THREE.MeshBasicMaterial({
    map: createCatchFenceTexture(mapDef, length),
    transparent: true,
    opacity: 0.92,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  worldGroup.add(
    new THREE.Mesh(buildTexturedWallGeometry(samples, -FENCE_HALF_WIDTH - 0.2, 1.48, 3.85), catchFenceMat),
    new THREE.Mesh(buildTexturedWallGeometry(samples, FENCE_HALF_WIDTH + 0.2, 1.48, 3.85), catchFenceMat)
  );

  // 急彎方向警示牌（>>>）
  const chevronMat = new THREE.MeshBasicMaterial({ map: createChevronSignTexture(), side: THREE.DoubleSide });
  const chevronGeo = new THREE.PlaneGeometry(5.8, 2.4);
  for (let i = 0; i < TRACK_SAMPLES_COUNT; i += 10) {
    const s = samples[i];
    if (s.turnAngle > 0.145) {
      const yaw = Math.atan2(-s.tangent.x, -s.tangent.z);
      for (const side of [-1, 1]) {
        const sign = new THREE.Mesh(chevronGeo, chevronMat);
        sign.position.copy(s.pos).addScaledVector(s.right, side * (FENCE_HALF_WIDTH + 0.15));
        sign.position.y = 2.75;
        sign.rotation.y = yaw + (side === 1 ? -Math.PI / 2 : Math.PI / 2);
        worldGroup.add(sign);
      }
    }
  }

  // 5. 高架支撐橋墩與橫樑
  const pillarGeo = new THREE.BoxGeometry(5.2, 22, 5.2);
  const pillarMat = new THREE.MeshStandardMaterial({ color: mapDef.pillarColor, roughness: 0.45, metalness: 0.35 });
  const beamGeo = new THREE.BoxGeometry(FENCE_HALF_WIDTH * 2.05, 2.2, 4.0);
  const beamMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.4, metalness: 0.45 });

  for (let i = 0; i < TRACK_SAMPLES_COUNT; i += 24) {
    const s = samples[i];
    const yaw = Math.atan2(-s.tangent.x, -s.tangent.z);

    const beam = new THREE.Mesh(beamGeo, beamMat);
    beam.position.set(s.pos.x, -3.8, s.pos.z);
    beam.rotation.y = yaw;
    worldGroup.add(beam);

    for (const side of [-1, 1]) {
      const p = new THREE.Mesh(pillarGeo, pillarMat);
      p.position.copy(s.pos).addScaledVector(s.right, side * 14);
      p.position.y = -14;
      p.rotation.y = yaw;
      worldGroup.add(p);
    }
  }

  // 6. 起終點方格線＋龍門架
  const cp0 = checkpoints[0];
  const startYaw = Math.atan2(-cp0.tangent.x, -cp0.tangent.z);

  const finishStrip = new THREE.Mesh(
    new THREE.PlaneGeometry(TRACK_HALF_WIDTH * 2, 6.8),
    new THREE.MeshBasicMaterial({ map: createCheckeredTexture() })
  );
  finishStrip.rotation.order = "YXZ";
  finishStrip.rotation.y = startYaw;
  finishStrip.rotation.x = -Math.PI / 2;
  finishStrip.position.set(cp0.pos.x, 0.08, cp0.pos.z);
  worldGroup.add(finishStrip);

  const gantry = new THREE.Group();
  gantry.position.copy(cp0.pos);
  gantry.rotation.y = startYaw;

  const towerMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3, metalness: 0.45 });
  const glowAccentMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(mapDef.roadEdge) });

  for (const side of [-1, 1]) {
    const tower = new THREE.Mesh(new THREE.BoxGeometry(2.8, 17.5, 3.6), towerMat);
    tower.position.set(side * (FENCE_HALF_WIDTH + 2.0), 8.75, 0);
    gantry.add(tower);

    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.6, 16, 3.9), glowAccentMat);
    strip.position.set(side * (FENCE_HALF_WIDTH + 0.5), 8.4, 0);
    gantry.add(strip);
  }

  const topBar = new THREE.Mesh(new THREE.BoxGeometry(FENCE_HALF_WIDTH * 2 + 8, 3.2, 3.4), towerMat);
  topBar.position.set(0, 17, 0);
  gantry.add(topBar);

  const bannerTex = createBannerTexture("START  /  FINISH", mapDef.roadEdge);
  const bannerMat = new THREE.MeshBasicMaterial({ map: bannerTex });
  const bannerFront = new THREE.Mesh(new THREE.PlaneGeometry(26, 4.4), bannerMat);
  bannerFront.position.set(0, 17, 1.78);
  gantry.add(bannerFront);

  const bannerBack = new THREE.Mesh(new THREE.PlaneGeometry(26, 4.4), bannerMat);
  bannerBack.position.set(0, 17, -1.78);
  bannerBack.rotation.y = Math.PI;
  gantry.add(bannerBack);

  worldGroup.add(gantry);

  // 7. 12 個檢查點光門柱
  const cpPylonMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.35, metalness: 0.4 });
  for (let i = 1; i < checkpoints.length; i++) {
    const cp = checkpoints[i];
    const yaw = Math.atan2(-cp.tangent.x, -cp.tangent.z);
    const gate = new THREE.Group();
    gate.position.copy(cp.pos);
    gate.rotation.y = yaw;

    for (const side of [-1, 1]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(1.4, 9.5, 1.8), cpPylonMat);
      post.position.set(side * (FENCE_HALF_WIDTH + 1.4), 4.75, 0);
      gate.add(post);

      const lightBar = new THREE.Mesh(new THREE.BoxGeometry(0.45, 7.5, 2.0), glowAccentMat);
      lightBar.position.set(side * (FENCE_HALF_WIDTH + 0.6), 5.0, 0);
      gate.add(lightBar);
    }

    const floorLine = new THREE.Mesh(
      new THREE.PlaneGeometry(TRACK_HALF_WIDTH * 2, 0.9),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(mapDef.roadEdge), transparent: true, opacity: 0.45 })
    );
    floorLine.rotation.x = -Math.PI / 2;
    floorLine.position.y = 0.06;
    gate.add(floorLine);

    worldGroup.add(gate);
  }

  addMapScenery(worldGroup, mapDef, samples, bounds);

  return {
    mapDef,
    curve,
    length,
    samples,
    checkpoints,
    bounds,
    worldGroup
  };
}
