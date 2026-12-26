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
      // 逆時針頂面朝上（+Y）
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

  const minClearance = FENCE_HALF_WIDTH + 34;
  function isFarFromTrack(x: number, z: number): boolean {
    for (let i = 0; i < samples.length; i += 4) {
      const p = samples[i].pos;
      if (Math.hypot(x - p.x, z - p.z) < minClearance) return false;
    }
    return true;
  }

  const cx = (bounds.minX + bounds.maxX) / 2;
  const cz = (bounds.minZ + bounds.maxZ) / 2;
  const candidates: [number, number][] = [
    [cx, cz],
    [cx + 60, cz - 75],
    [cx - 65, cz + 70],
    [bounds.minX - 95, bounds.minZ - 75],
    [bounds.maxX + 95, bounds.minZ - 75],
    [bounds.minX - 95, bounds.maxZ + 75],
    [bounds.maxX + 95, bounds.maxZ + 75],
    [cx, bounds.minZ - 115],
    [cx, bounds.maxZ + 115],
    [bounds.minX - 115, cz],
    [bounds.maxX + 115, cz],
    [bounds.minX - 100, cz - 140],
    [bounds.maxX + 100, cz - 140],
    [bounds.minX - 100, cz + 140],
    [bounds.maxX + 100, cz + 140],
    [cx + 150, bounds.minZ - 105],
    [cx - 150, bounds.maxZ + 105]
  ];

  candidates.forEach(([x, z], idx) => {
    if (!isFarFromTrack(x, z)) return;

    if (mapDef.sceneryTheme === "alpine") {
      const h = 75 + (idx % 4) * 28;
      const r = 42 + (idx % 3) * 14;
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

      const h = 48 + (idx % 4) * 16;
      const base = new THREE.Mesh(new THREE.CylinderGeometry(16, 20, 14, 10), bldgWhiteMat);
      base.position.y = 7;
      towerGroup.add(base);

      const mast = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 5.2, h, 10), bldgWhiteMat);
      mast.position.y = h / 2 + 8;
      towerGroup.add(mast);

      const panel = new THREE.Mesh(new THREE.BoxGeometry(28, 1.2, 16), solarMat);
      panel.position.y = h + 10;
      panel.rotation.x = 0.35;
      panel.rotation.y = idx * 0.9;
      towerGroup.add(panel);

      group.add(towerGroup);
    } else {
      const w = 32 + (idx % 3) * 8;
      const h = 62 + (idx % 4) * 18;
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
        const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 1.4, 22, 8), bldgSilverMat);
        spire.position.y = h + 11;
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
    const prev = samples[(i - 2 + TRACK_SAMPLES_COUNT) % TRACK_SAMPLES_COUNT];
    const next = samples[(i + 2) % TRACK_SAMPLES_COUNT];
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

  // 1. 下方科技測試場／海面／雪原底面
  const groundMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(2800, 2800),
    new THREE.MeshStandardMaterial({
      map: createGroundGridTexture(mapDef),
      roughness: mapDef.sceneryTheme === "coastal" ? 0.35 : 0.82,
      metalness: mapDef.sceneryTheme === "coastal" ? 0.25 : 0.1
    })
  );
  groundMesh.rotation.x = -Math.PI / 2;
  groundMesh.position.set((minX + maxX) / 2, -24, (minZ + maxZ) / 2);
  worldGroup.add(groundMesh);

  // 2. 主賽道柏油路面（寬 33 單位）
  const roadMesh = new THREE.Mesh(
    buildRibbonGeometry(samples, -TRACK_HALF_WIDTH, TRACK_HALF_WIDTH, 0.02),
    new THREE.MeshStandardMaterial({
      map: createRoadTexture(mapDef),
      roughness: 0.5,
      metalness: 0.22
    })
  );
  worldGroup.add(roadMesh);

  // 3. 兩側賽車紅白／藍白路緣石（Curbs，緊貼跑道邊界到實體護欄之間）
  const curbMat = new THREE.MeshStandardMaterial({
    map: createCurbTexture(mapDef),
    roughness: 0.45,
    metalness: 0.18
  });
  worldGroup.add(
    new THREE.Mesh(buildRibbonGeometry(samples, -FENCE_HALF_WIDTH, -TRACK_HALF_WIDTH, 0.05), curbMat),
    new THREE.Mesh(buildRibbonGeometry(samples, TRACK_HALF_WIDTH, FENCE_HALF_WIDTH, 0.05), curbMat)
  );

  // 4. 【跑道邊界實體護欄＋科技防飛圍欄】
  //    4a. 高架橋外緣厚底板側壁
  const deckSideMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    roughness: 0.4,
    metalness: 0.5,
    side: THREE.DoubleSide
  });
  worldGroup.add(
    new THREE.Mesh(buildTexturedWallGeometry(samples, -FENCE_HALF_WIDTH - 0.9, -3.4, 0.05), deckSideMat),
    new THREE.Mesh(buildTexturedWallGeometry(samples, FENCE_HALF_WIDTH + 0.9, -3.4, 0.05), deckSideMat)
  );

  //    4b. 實體防撞護欄（高 1.45 單位，內外雙側＋頂蓋封頂，視覺厚實清晰！）
  const barrierMat = new THREE.MeshStandardMaterial({
    map: createBarrierWallTexture(mapDef),
    roughness: 0.35,
    metalness: 0.35,
    side: THREE.DoubleSide
  });
  const barrierTopMat = new THREE.MeshStandardMaterial({
    color: 0xf1f5f9,
    roughness: 0.35,
    metalness: 0.4
  });

  for (const side of [-1, 1]) {
    const innerEdge = side * FENCE_HALF_WIDTH;
    const outerEdge = side * (FENCE_HALF_WIDTH + 0.9);
    const leftX = Math.min(innerEdge, outerEdge);
    const rightX = Math.max(innerEdge, outerEdge);

    // 護欄內壁、外壁與頂面
    worldGroup.add(
      new THREE.Mesh(buildTexturedWallGeometry(samples, innerEdge, 0.02, 1.48), barrierMat),
      new THREE.Mesh(buildTexturedWallGeometry(samples, outerEdge, 0.02, 1.48), barrierMat),
      new THREE.Mesh(buildRibbonGeometry(samples, leftX, rightX, 1.48), barrierTopMat)
    );
  }

  //    4c. 護欄上方半透明賽道科技圍欄網（高 1.48 ～ 3.85 單位）
  const catchFenceMat = new THREE.MeshBasicMaterial({
    map: createCatchFenceTexture(mapDef),
    transparent: true,
    opacity: 0.92,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  worldGroup.add(
    new THREE.Mesh(buildTexturedWallGeometry(samples, -FENCE_HALF_WIDTH - 0.2, 1.48, 3.85), catchFenceMat),
    new THREE.Mesh(buildTexturedWallGeometry(samples, FENCE_HALF_WIDTH + 0.2, 1.48, 3.85), catchFenceMat)
  );

  //    4d. 急彎處安裝醒目方向指示牌（>>>）在圍欄上方，提早預告急彎方向！
  const chevronMat = new THREE.MeshBasicMaterial({ map: createChevronSignTexture(), side: THREE.DoubleSide });
  const chevronGeo = new THREE.PlaneGeometry(5.6, 2.4);
  for (let i = 0; i < TRACK_SAMPLES_COUNT; i += 8) {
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

  for (let i = 0; i < TRACK_SAMPLES_COUNT; i += 22) {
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

  // 6. 起終點方格線＋起終點龍門架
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

  // 7. 檢查點光門柱（1..7）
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

  // 8. 地圖周邊風景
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
