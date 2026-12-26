import * as THREE from "three";
import { createDefaultCarMods, getUnderglowHex } from "./mods";
import { createNameTagSprite } from "./textures";
import type { CarModConfig, PaintTheme, RaceCarVisual, VehicleId } from "./types";

const sharedTireGeo = new THREE.CylinderGeometry(0.5, 0.5, 0.44, 14);
const sharedHubGeo = new THREE.CylinderGeometry(0.27, 0.27, 0.47, 10);
const sharedRimLipGeo = new THREE.TorusGeometry(0.32, 0.055, 8, 16);
const sharedSpokeGeo = new THREE.BoxGeometry(0.49, 0.07, 0.58);
const sharedMeshSpokeGeo = new THREE.BoxGeometry(0.48, 0.045, 0.56);
const sharedTireMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.78, metalness: 0.14 });
const sharedHeadlightMat = new THREE.MeshBasicMaterial({ color: 0xf0f9ff });

interface ChassisAnchors {
  frontX: number;
  rearX: number;
  frontZ: number;
  rearZ: number;
  wheelScale: number;
  frontBumpZ: number;
  rearBumpZ: number;
  bodyHalfW: number;
  wingY: number;
  wingZ: number;
  wingW: number;
  exhaustY: number;
  exhaustZ: number;
  roofY: number;
  roofZ: number;
}

export function createRaceCarMesh(
  vehicleId: VehicleId,
  theme: PaintTheme,
  labelText: string | null,
  modsInput?: CarModConfig
): RaceCarVisual {
  const mods = modsInput ?? createDefaultCarMods();
  const vis = mods.visual;

  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  // 姿態（標準／低趴／海拉風外八甩尾）
  const bodyDropY = vis.stance === "drift" ? -0.15 : vis.stance === "lowered" ? -0.11 : 0;
  bodyGroup.position.y = bodyDropY;

  const hullMat = new THREE.MeshStandardMaterial({ color: theme.body, roughness: 0.22, metalness: 0.48 });
  const accentMat = new THREE.MeshStandardMaterial({ color: theme.accent, roughness: 0.26, metalness: 0.40 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35, metalness: 0.62 });
  const carbonMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.30, metalness: 0.68 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.08, metalness: 0.92 });
  const rimColorHex = Number.parseInt(vis.rimColor.replace("#", ""), 16) || theme.glow;
  const rimMat = new THREE.MeshStandardMaterial({
    color: rimColorHex,
    emissive: rimColorHex,
    emissiveIntensity: 0.26,
    roughness: 0.24,
    metalness: 0.72
  });
  const taillightMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
  const boostFlameMat = new THREE.MeshBasicMaterial({ color: theme.glow, transparent: true, opacity: 0.9 });

  const frontWheelPivots: THREE.Group[] = [];
  const wheelSpinMeshes: THREE.Group[] = [];
  const boostFlames: THREE.Mesh[] = [];
  const underglowMats: THREE.MeshBasicMaterial[] = [];

  function addWheels(anchors: ChassisAnchors): void {
    const stanceWiden = vis.stance === "drift" ? 0.1 : vis.bodyKit === "widebody" ? 0.09 : 0;
    const fX = anchors.frontX + stanceWiden;
    const rX = anchors.rearX + stanceWiden;
    const wheelScale = anchors.wheelScale;
    const radius = 0.5 * wheelScale;

    const coords = [
      { x: -fX, z: anchors.frontZ, isFront: true, side: -1 },
      { x: fX, z: anchors.frontZ, isFront: true, side: 1 },
      { x: -rX, z: anchors.rearZ, isFront: false, side: -1 },
      { x: rX, z: anchors.rearZ, isFront: false, side: 1 }
    ];

    for (const w of coords) {
      const pivot = new THREE.Group();
      pivot.position.set(w.x, radius, w.z);
      root.add(pivot);

      // 外八海拉風傾角（Camber）獨立一層，確保轉向與輪轉完全正常
      const camberGroup = new THREE.Group();
      if (vis.stance === "drift") {
        const camberAngle = w.isFront ? 0.16 : 0.11;
        camberGroup.rotation.z = w.side * camberAngle;
      }
      pivot.add(camberGroup);

      const spinGroup = new THREE.Group();
      camberGroup.add(spinGroup);

      const tire = new THREE.Mesh(sharedTireGeo, sharedTireMat);
      tire.rotation.z = Math.PI / 2;
      tire.scale.setScalar(wheelScale);
      spinGroup.add(tire);

      // 依玩家選擇的輪框樣式繪製（aero / five / mesh）
      if (vis.rimStyle === "aero") {
        const hub = new THREE.Mesh(sharedHubGeo, rimMat);
        hub.rotation.z = Math.PI / 2;
        hub.scale.setScalar(wheelScale);
        spinGroup.add(hub);
      } else if (vis.rimStyle === "mesh") {
        // 深唇多幅街頭甩尾框
        const rimLip = new THREE.Mesh(sharedRimLipGeo, rimMat);
        rimLip.rotation.y = Math.PI / 2;
        rimLip.position.x = w.side * 0.21 * wheelScale;
        rimLip.scale.setScalar(wheelScale);
        spinGroup.add(rimLip);

        for (let i = 0; i < 4; i++) {
          const spoke = new THREE.Mesh(sharedMeshSpokeGeo, rimMat);
          spoke.rotation.x = (i * Math.PI) / 4;
          spoke.scale.setScalar(wheelScale);
          spinGroup.add(spoke);
        }
      } else {
        // five：五爪競技星形輪框
        const rimLip = new THREE.Mesh(sharedRimLipGeo, rimMat);
        rimLip.rotation.y = Math.PI / 2;
        rimLip.position.x = w.side * 0.20 * wheelScale;
        rimLip.scale.setScalar(wheelScale);
        spinGroup.add(rimLip);

        for (let i = 0; i < 3; i++) {
          const spoke = new THREE.Mesh(sharedSpokeGeo, rimMat);
          spoke.rotation.x = (i * Math.PI) / 3;
          spoke.scale.setScalar(wheelScale);
          spinGroup.add(spoke);
        }
      }

      if (w.isFront) frontWheelPivots.push(pivot);
      wheelSpinMeshes.push(spinGroup);
    }
  }

  function addExhaustPipe(x: number, y: number, z: number, radiusScale = 1.0): void {
    const pipe = new THREE.Mesh(
      new THREE.CylinderGeometry(0.15 * radiusScale, 0.17 * radiusScale, 0.48, 8),
      darkMat
    );
    pipe.rotation.x = Math.PI / 2;
    pipe.position.set(x, y, z);
    bodyGroup.add(pipe);

    const flame = new THREE.Mesh(
      new THREE.ConeGeometry(0.18 * radiusScale, 1.55, 8),
      boostFlameMat
    );
    flame.rotation.x = Math.PI / 2;
    flame.position.set(x, y, z + 0.8);
    flame.userData.baseZ = z + 0.25;
    flame.visible = false;
    bodyGroup.add(flame);
    boostFlames.push(flame);
  }

  function addCustomExhaust(anchors: ChassisAnchors): void {
    const y = anchors.exhaustY;
    const z = anchors.exhaustZ;
    if (vis.exhaust === "quad") {
      addExhaustPipe(-0.78, y, z, 0.88);
      addExhaustPipe(-0.42, y, z, 0.88);
      addExhaustPipe(0.42, y, z, 0.88);
      addExhaustPipe(0.78, y, z, 0.88);
    } else if (vis.exhaust === "center") {
      addExhaustPipe(0, y + 0.04, z + 0.08, 1.45);
    } else {
      addExhaustPipe(-0.52, y, z, 1.0);
      addExhaustPipe(0.52, y, z, 1.0);
    }
  }

  function addCustomSpoiler(anchors: ChassisAnchors, drawStock: () => void): void {
    if (vis.spoiler === "none") return;
    if (vis.spoiler === "stock") {
      drawStock();
      return;
    }

    if (vis.spoiler === "gt") {
      // 超帥高架碳纖 GT 大尾翼＋雙層主翼＋側端板
      const strutH = 0.82;
      const baseY = anchors.wingY - 0.12;
      for (const sx of [-0.72, 0.72]) {
        const strut = new THREE.Mesh(new THREE.BoxGeometry(0.11, strutH, 0.32), carbonMat);
        strut.position.set(sx, baseY + strutH * 0.5, anchors.wingZ + 0.08);
        strut.rotation.x = -0.14;
        bodyGroup.add(strut);
      }
      const w = anchors.wingW + 0.55;
      const topY = baseY + strutH + 0.04;
      const mainBlade = new THREE.Mesh(new THREE.BoxGeometry(w, 0.10, 0.66), carbonMat);
      mainBlade.position.set(0, topY, anchors.wingZ + 0.16);
      mainBlade.rotation.x = 0.14;
      bodyGroup.add(mainBlade);

      const upperFlap = new THREE.Mesh(new THREE.BoxGeometry(w - 0.1, 0.07, 0.28), accentMat);
      upperFlap.position.set(0, topY + 0.16, anchors.wingZ + 0.34);
      upperFlap.rotation.x = 0.26;
      bodyGroup.add(upperFlap);

      for (const sx of [-w / 2, w / 2]) {
        const plate = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.44, 0.82), accentMat);
        plate.position.set(sx, topY + 0.04, anchors.wingZ + 0.18);
        bodyGroup.add(plate);
      }
    } else if (vis.spoiler === "ducktail") {
      // 街頭上翹鴨尾
      const duck = new THREE.Mesh(new THREE.BoxGeometry(anchors.bodyHalfW * 1.9, 0.16, 0.52), accentMat);
      duck.position.set(0, anchors.wingY - 0.18, anchors.rearBumpZ - 0.12);
      duck.rotation.x = 0.42;
      bodyGroup.add(duck);
    }
  }

  function addCustomBodyKit(anchors: ChassisAnchors): void {
    if (vis.bodyKit === "stock") return;

    const w = anchors.bodyHalfW * 2;
    const len = anchors.rearBumpZ - anchors.frontBumpZ;

    // Street & Widebody 共用：碳纖前下巴＋左右側裙＋後擴散器
    const splitter = new THREE.Mesh(new THREE.BoxGeometry(w + 0.34, 0.11, 0.85), carbonMat);
    splitter.position.set(0, 0.26, anchors.frontBumpZ - 0.12);
    bodyGroup.add(splitter);

    const splitterTrim = new THREE.Mesh(new THREE.BoxGeometry(w + 0.36, 0.05, 0.14), accentMat);
    splitterTrim.position.set(0, 0.25, anchors.frontBumpZ - 0.52);
    bodyGroup.add(splitterTrim);

    for (const side of [-1, 1]) {
      const skirt = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.16, len * 0.62), carbonMat);
      skirt.position.set(side * (anchors.bodyHalfW + 0.08), 0.30, 0);
      bodyGroup.add(skirt);
    }

    const diffuser = new THREE.Mesh(new THREE.BoxGeometry(w * 0.88, 0.24, 0.48), carbonMat);
    diffuser.position.set(0, 0.32, anchors.rearBumpZ + 0.06);
    bodyGroup.add(diffuser);
    for (const fx of [-0.62, -0.22, 0.22, 0.62]) {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.26, 0.52), accentMat);
      fin.position.set(fx, 0.30, anchors.rearBumpZ + 0.1);
      bodyGroup.add(fin);
    }

    // Widebody 專屬：四輪爆龜寬體輪拱＋前保桿風刀＋車頂鯊魚導流鰭
    if (vis.bodyKit === "widebody") {
      const archCoords = [
        { x: -(anchors.bodyHalfW + 0.14), z: anchors.frontZ },
        { x: anchors.bodyHalfW + 0.14, z: anchors.frontZ },
        { x: -(anchors.bodyHalfW + 0.18), z: anchors.rearZ },
        { x: anchors.bodyHalfW + 0.18, z: anchors.rearZ }
      ];
      for (const a of archCoords) {
        const arch = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.44, 1.32), accentMat);
        arch.position.set(a.x, 0.72, a.z);
        bodyGroup.add(arch);

        const archCap = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.12, 1.18), carbonMat);
        archCap.position.set(a.x, 0.94, a.z);
        bodyGroup.add(archCap);
      }

      // 前保桿兩側碳纖風刀（Canards）
      for (const side of [-1, 1]) {
        const canard = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.08, 0.52), accentMat);
        canard.position.set(side * (anchors.bodyHalfW + 0.18), 0.52, anchors.frontBumpZ + 0.25);
        canard.rotation.z = side * 0.28;
        bodyGroup.add(canard);
      }

      // 車頂雙導流鰭
      for (const sx of [-0.36, 0.36]) {
        const roofFin = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.22, 0.75), accentMat);
        roofFin.position.set(sx, anchors.roofY + 0.11, anchors.roofZ);
        bodyGroup.add(roofFin);
      }
    }
  }

  function addUnderglow(anchors: ChassisAnchors): void {
    if (vis.underglow === "none") return;
    const hex = getUnderglowHex(vis.underglow);
    const tubeMat = new THREE.MeshBasicMaterial({ color: hex });
    const glowPlaneMat = new THREE.MeshBasicMaterial({
      color: hex,
      transparent: true,
      opacity: 0.34,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    underglowMats.push(tubeMat, glowPlaneMat);

    const len = anchors.rearBumpZ - anchors.frontBumpZ;
    // 左右與前後底盤霓虹燈管
    for (const side of [-1, 1]) {
      const sideTube = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.08, len * 0.74), tubeMat);
      sideTube.position.set(side * (anchors.bodyHalfW - 0.06), 0.20, 0);
      bodyGroup.add(sideTube);
    }
    const frontTube = new THREE.Mesh(new THREE.BoxGeometry(anchors.bodyHalfW * 1.5, 0.08, 0.11), tubeMat);
    frontTube.position.set(0, 0.20, anchors.frontBumpZ + 0.22);
    bodyGroup.add(frontTube);

    const rearTube = new THREE.Mesh(new THREE.BoxGeometry(anchors.bodyHalfW * 1.5, 0.08, 0.11), tubeMat);
    rearTube.position.set(0, 0.20, anchors.rearBumpZ - 0.22);
    bodyGroup.add(rearTube);

    // 貼地光暈投影（放在 root 上確保貼緊地面不隨懸吊埋進路面）
    const glowDisc = new THREE.Mesh(new THREE.PlaneGeometry(anchors.bodyHalfW * 3.1, len * 1.24), glowPlaneMat);
    glowDisc.rotation.x = -Math.PI / 2;
    glowDisc.position.y = 0.085;
    root.add(glowDisc);
  }

  let anchors: ChassisAnchors;

  if (vehicleId === "supercar") {
    anchors = {
      frontX: 1.22, rearX: 1.28, frontZ: -1.52, rearZ: 1.50, wheelScale: 1.0,
      frontBumpZ: -2.36, rearBumpZ: 2.36, bodyHalfW: 1.18,
      wingY: 1.05, wingZ: 2.08, wingW: 2.65,
      exhaustY: 0.44, exhaustZ: 2.42, roofY: 1.52, roofZ: 0.25
    };
    addWheels(anchors);

    const lowerBody = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.56, 4.7), hullMat);
    lowerBody.position.set(0, 0.62, 0);
    bodyGroup.add(lowerBody);

    const frontHood = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.24, 1.55), accentMat);
    frontHood.position.set(0, 0.90, -1.52);
    frontHood.rotation.x = 0.12;
    bodyGroup.add(frontHood);

    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.58, 2.05), glassMat);
    cabin.position.set(0, 1.16, -0.05);
    bodyGroup.add(cabin);

    const roof = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.12, 1.45), hullMat);
    roof.position.set(0, 1.46, 0.05);
    bodyGroup.add(roof);

    const headlights = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.14, 0.12), sharedHeadlightMat);
    headlights.position.set(0, 0.68, -2.36);
    bodyGroup.add(headlights);

    const tailBar = new THREE.Mesh(new THREE.BoxGeometry(2.18, 0.16, 0.12), taillightMat);
    tailBar.position.set(0, 0.78, 2.36);
    bodyGroup.add(tailBar);

    addCustomSpoiler(anchors, () => {
      for (const sx of [-0.78, 0.78]) {
        const strut = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.62, 0.36), darkMat);
        strut.position.set(sx, 1.18, 2.05);
        bodyGroup.add(strut);
      }
      const wing = new THREE.Mesh(new THREE.BoxGeometry(2.65, 0.12, 0.62), accentMat);
      wing.position.set(0, 1.52, 2.12);
      wing.rotation.x = 0.1;
      bodyGroup.add(wing);
    });
  } else if (vehicleId === "rally") {
    anchors = {
      frontX: 1.26, rearX: 1.26, frontZ: -1.45, rearZ: 1.45, wheelScale: 1.12,
      frontBumpZ: -2.24, rearBumpZ: 2.24, bodyHalfW: 1.20,
      wingY: 1.38, wingZ: 1.85, wingW: 2.25,
      exhaustY: 0.48, exhaustZ: 2.30, roofY: 1.92, roofZ: 0.45
    };
    addWheels(anchors);

    const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.38, 0.72, 4.45), hullMat);
    chassis.position.set(0, 0.78, 0);
    bodyGroup.add(chassis);

    const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.44, 0.28, 3.8), accentMat);
    stripe.position.set(0, 0.62, 0);
    bodyGroup.add(stripe);

    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.92, 0.74, 2.25), glassMat);
    cabin.position.set(0, 1.46, 0.12);
    bodyGroup.add(cabin);

    const roof = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.14, 2.05), accentMat);
    roof.position.set(0, 1.85, 0.14);
    bodyGroup.add(roof);

    const roofScoop = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.22, 0.68), darkMat);
    roofScoop.position.set(0, 1.98, -0.35);
    bodyGroup.add(roofScoop);

    const lampBar = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.22, 0.22), sharedHeadlightMat);
    lampBar.position.set(0, 0.92, -2.26);
    bodyGroup.add(lampBar);

    const tailBar = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.22, 0.12), taillightMat);
    tailBar.position.set(0, 0.96, 2.24);
    bodyGroup.add(tailBar);

    addCustomSpoiler(anchors, () => {
      const rallyWing = new THREE.Mesh(new THREE.BoxGeometry(2.18, 0.16, 0.65), darkMat);
      rallyWing.position.set(0, 1.92, 1.78);
      bodyGroup.add(rallyWing);
    });
  } else if (vehicleId === "proto") {
    anchors = {
      frontX: 1.25, rearX: 1.32, frontZ: -1.68, rearZ: 1.65, wheelScale: 1.02,
      frontBumpZ: -2.58, rearBumpZ: 2.58, bodyHalfW: 1.22,
      wingY: 1.0, wingZ: 2.28, wingW: 2.55,
      exhaustY: 0.44, exhaustZ: 2.65, roofY: 1.46, roofZ: 0.25
    };
    addWheels(anchors);

    const baseDeck = new THREE.Mesh(new THREE.BoxGeometry(2.42, 0.48, 5.15), hullMat);
    baseDeck.position.set(0, 0.56, 0);
    bodyGroup.add(baseDeck);

    for (const sx of [-0.95, 0.95]) {
      const fender = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.34, 4.75), accentMat);
      fender.position.set(sx, 0.88, -0.05);
      bodyGroup.add(fender);
    }

    const canopy = new THREE.Mesh(new THREE.SphereGeometry(0.76, 12, 10), glassMat);
    canopy.scale.set(0.95, 0.68, 1.95);
    canopy.position.set(0, 1.04, -0.35);
    bodyGroup.add(canopy);

    const sharkFin = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.68, 2.05), accentMat);
    sharkFin.position.set(0, 1.24, 1.15);
    bodyGroup.add(sharkFin);

    const headlights = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.14, 0.12), sharedHeadlightMat);
    headlights.position.set(0, 0.66, -2.59);
    bodyGroup.add(headlights);

    const tailBar = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.15, 0.12), taillightMat);
    tailBar.position.set(0, 0.72, 2.59);
    bodyGroup.add(tailBar);

    addCustomSpoiler(anchors, () => {
      const rearWing = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.12, 0.58), darkMat);
      rearWing.position.set(0, 1.48, 2.32);
      bodyGroup.add(rearWing);
    });
  } else {
    // formula (default)
    anchors = {
      frontX: 1.34, rearX: 1.40, frontZ: -1.72, rearZ: 1.56, wheelScale: 1.06,
      frontBumpZ: -2.72, rearBumpZ: 2.16, bodyHalfW: 1.24,
      wingY: 0.96, wingZ: 2.08, wingW: 2.25,
      exhaustY: 0.46, exhaustZ: 2.18, roofY: 1.42, roofZ: 0.65
    };
    addWheels(anchors);

    const monocoque = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.56, 3.85), hullMat);
    monocoque.position.set(0, 0.62, 0.15);
    bodyGroup.add(monocoque);

    const nose = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.34, 1.65), accentMat);
    nose.position.set(0, 0.52, -2.18);
    nose.rotation.x = 0.08;
    bodyGroup.add(nose);

    for (const sx of [-0.88, 0.88]) {
      const sidepod = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.52, 2.25), accentMat);
      sidepod.position.set(sx, 0.58, 0.42);
      bodyGroup.add(sidepod);
    }

    const frontWing = new THREE.Mesh(new THREE.BoxGeometry(2.75, 0.12, 0.68), accentMat);
    frontWing.position.set(0, 0.28, -2.72);
    bodyGroup.add(frontWing);

    const cockpit = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.34, 1.25), darkMat);
    cockpit.position.set(0, 0.96, -0.15);
    bodyGroup.add(cockpit);

    const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 8), glassMat);
    helmet.position.set(0, 1.18, -0.10);
    bodyGroup.add(helmet);

    const airbox = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.52, 1.15), hullMat);
    airbox.position.set(0, 1.16, 0.68);
    bodyGroup.add(airbox);

    const tailBar = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.22, 0.14), taillightMat);
    tailBar.position.set(0, 0.62, 2.16);
    bodyGroup.add(tailBar);

    addCustomSpoiler(anchors, () => {
      for (const sx of [-1.05, 1.05]) {
        const endplate = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.82, 0.72), darkMat);
        endplate.position.set(sx, 1.12, 2.15);
        bodyGroup.add(endplate);
      }
      const rearWing = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.14, 0.58), accentMat);
      rearWing.position.set(0, 1.44, 2.15);
      bodyGroup.add(rearWing);
    });
  }

  addCustomBodyKit(anchors);
  addCustomExhaust(anchors);
  addUnderglow(anchors);

  const shadowDisc = new THREE.Mesh(
    new THREE.CircleGeometry(2.35, 16),
    new THREE.MeshBasicMaterial({ color: 0x0b1426, transparent: true, opacity: 0.32 })
  );
  shadowDisc.rotation.x = -Math.PI / 2;
  shadowDisc.scale.set(0.92, 1.22, 1);
  shadowDisc.position.y = 0.06;
  root.add(shadowDisc);

  let labelSprite: THREE.Sprite | null = null;
  if (labelText) {
    labelSprite = createNameTagSprite(labelText, theme.css);
    root.add(labelSprite);
  }

  return {
    root,
    bodyGroup,
    frontWheelPivots,
    wheelSpinMeshes,
    taillightMat,
    boostFlameMat,
    boostFlames,
    underglowMats,
    underglowMode: vis.underglow,
    rearTrackHalfWidth: anchors.rearX,
    rearAxleZ: anchors.rearZ,
    labelSprite
  };
}
