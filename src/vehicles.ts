import * as THREE from "three";
import { createNameTagSprite } from "./textures";
import type { PaintTheme, RaceCarVisual, VehicleId } from "./types";

const sharedTireGeo = new THREE.CylinderGeometry(0.5, 0.5, 0.44, 12);
const sharedHubGeo = new THREE.CylinderGeometry(0.26, 0.26, 0.47, 8);
const sharedTireMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.75, metalness: 0.15 });
const sharedHeadlightMat = new THREE.MeshBasicMaterial({ color: 0xf0f9ff });

export function createRaceCarMesh(
  vehicleId: VehicleId,
  theme: PaintTheme,
  labelText: string | null
): RaceCarVisual {
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  const hullMat = new THREE.MeshStandardMaterial({ color: theme.body, roughness: 0.22, metalness: 0.48 });
  const accentMat = new THREE.MeshStandardMaterial({ color: theme.accent, roughness: 0.26, metalness: 0.40 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35, metalness: 0.62 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.08, metalness: 0.92 });
  const hubMat = new THREE.MeshBasicMaterial({ color: theme.glow });
  const taillightMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
  const boostFlameMat = new THREE.MeshBasicMaterial({ color: theme.glow, transparent: true, opacity: 0.9 });

  const frontWheelPivots: THREE.Group[] = [];
  const wheelSpinMeshes: THREE.Group[] = [];
  const boostFlames: THREE.Mesh[] = [];

  function addWheels(frontX: number, rearX: number, frontZ: number, rearZ: number, wheelScale = 1.0): void {
    const coords = [
      { x: -frontX, z: frontZ, isFront: true },
      { x: frontX, z: frontZ, isFront: true },
      { x: -rearX, z: rearZ, isFront: false },
      { x: rearX, z: rearZ, isFront: false }
    ];
    const radius = 0.5 * wheelScale;

    for (const w of coords) {
      const pivot = new THREE.Group();
      pivot.position.set(w.x, radius, w.z);
      root.add(pivot);

      const spinGroup = new THREE.Group();
      pivot.add(spinGroup);

      const tire = new THREE.Mesh(sharedTireGeo, sharedTireMat);
      tire.rotation.z = Math.PI / 2;
      tire.scale.setScalar(wheelScale);
      spinGroup.add(tire);

      const hub = new THREE.Mesh(sharedHubGeo, hubMat);
      hub.rotation.z = Math.PI / 2;
      hub.scale.setScalar(wheelScale);
      spinGroup.add(hub);

      if (w.isFront) frontWheelPivots.push(pivot);
      wheelSpinMeshes.push(spinGroup);
    }
  }

  function addExhaust(x: number, y: number, z: number): void {
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.17, 0.45, 8), darkMat);
    pipe.rotation.x = Math.PI / 2;
    pipe.position.set(x, y, z);
    bodyGroup.add(pipe);

    const flame = new THREE.Mesh(new THREE.ConeGeometry(0.18, 1.5, 8), boostFlameMat);
    flame.rotation.x = Math.PI / 2;
    flame.position.set(x, y, z + 0.8);
    flame.userData.baseZ = z + 0.25;
    flame.visible = false;
    bodyGroup.add(flame);
    boostFlames.push(flame);
  }

  let rearTrackHalfWidth = 1.25;
  let rearAxleZ = 1.55;

  if (vehicleId === "supercar") {
    addWheels(1.22, 1.28, -1.52, 1.50, 1.0);
    rearTrackHalfWidth = 1.28;
    rearAxleZ = 1.50;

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

    for (const sx of [-0.78, 0.78]) {
      const strut = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.62, 0.36), darkMat);
      strut.position.set(sx, 1.18, 2.05);
      bodyGroup.add(strut);
    }
    const wing = new THREE.Mesh(new THREE.BoxGeometry(2.65, 0.12, 0.62), accentMat);
    wing.position.set(0, 1.52, 2.12);
    wing.rotation.x = 0.1;
    bodyGroup.add(wing);

    addExhaust(-0.52, 0.44, 2.42);
    addExhaust(0.52, 0.44, 2.42);
  } else if (vehicleId === "rally") {
    addWheels(1.26, 1.26, -1.45, 1.45, 1.12);
    rearTrackHalfWidth = 1.26;
    rearAxleZ = 1.45;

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

    const rallyWing = new THREE.Mesh(new THREE.BoxGeometry(2.18, 0.16, 0.65), darkMat);
    rallyWing.position.set(0, 1.92, 1.78);
    bodyGroup.add(rallyWing);

    addExhaust(-0.62, 0.48, 2.30);
    addExhaust(0.62, 0.48, 2.30);
  } else if (vehicleId === "proto") {
    addWheels(1.25, 1.32, -1.68, 1.65, 1.02);
    rearTrackHalfWidth = 1.32;
    rearAxleZ = 1.65;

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

    const rearWing = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.12, 0.58), darkMat);
    rearWing.position.set(0, 1.48, 2.32);
    bodyGroup.add(rearWing);

    const headlights = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.14, 0.12), sharedHeadlightMat);
    headlights.position.set(0, 0.66, -2.59);
    bodyGroup.add(headlights);

    const tailBar = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.15, 0.12), taillightMat);
    tailBar.position.set(0, 0.72, 2.59);
    bodyGroup.add(tailBar);

    addExhaust(-0.56, 0.44, 2.65);
    addExhaust(0, 0.46, 2.68);
    addExhaust(0.56, 0.44, 2.65);
  } else {
    // formula (default)
    addWheels(1.34, 1.40, -1.72, 1.56, 1.06);
    rearTrackHalfWidth = 1.40;
    rearAxleZ = 1.56;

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

    for (const sx of [-1.05, 1.05]) {
      const endplate = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.82, 0.72), darkMat);
      endplate.position.set(sx, 1.12, 2.15);
      bodyGroup.add(endplate);
    }
    const rearWing = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.14, 0.58), accentMat);
    rearWing.position.set(0, 1.44, 2.15);
    bodyGroup.add(rearWing);

    const tailBar = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.22, 0.14), taillightMat);
    tailBar.position.set(0, 0.62, 2.16);
    bodyGroup.add(tailBar);

    addExhaust(-0.28, 0.46, 2.18);
    addExhaust(0.28, 0.46, 2.18);
  }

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
    rearTrackHalfWidth,
    rearAxleZ,
    labelSprite
  };
}
