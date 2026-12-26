import {
  CAR_COLLISION_MARGIN,
  DRIFT_TIER1_TIME,
  DRIFT_TIER2_TIME,
  FENCE_HALF_WIDTH,
  GAME_CONFIG,
  NUM_CHECKPOINTS,
  TRACK_HALF_WIDTH
} from "./config";
import { SPEED_PRESETS } from "./data";
import type { EffectsManager } from "./effects";
import { computeModMultipliers } from "./mods";
import type { Racer, RacerInput, SpeedPresetId, TrackData, TrackSample } from "./types";
import { clamp, normalizeAngle } from "./utils";

export interface NearestTrackInfo {
  idx: number;
  u: number;
  cx: number;
  cz: number;
  dx: number;
  dz: number;
  dist: number;
  tx: number;
  tz: number;
}

export interface PhysicsSoundCallbacks {
  onWallHit?: (strength: number) => void;
  onMiniTurbo?: (tier: number) => void;
  onNitroIgnite?: () => void;
  onCheckpoint?: () => void;
  onLapComplete?: (isFinalLap: boolean) => void;
}

export function findNearestTrackInfo(
  track: TrackData,
  x: number,
  z: number,
  hintIdx: number | null
): NearestTrackInfo {
  const samples = track.samples;
  const n = samples.length;
  let bestIdx = 0;
  let bestDistSq = Infinity;

  if (hintIdx != null && hintIdx >= 0 && hintIdx < n) {
    for (let offset = -24; offset <= 24; offset++) {
      const i = (hintIdx + offset + n) % n;
      const p = samples[i].pos;
      const dx = x - p.x;
      const dz = z - p.z;
      const d2 = dx * dx + dz * dz;
      if (d2 < bestDistSq) {
        bestDistSq = d2;
        bestIdx = i;
      }
    }
  }

  if (bestDistSq > 55 * 55) {
    for (let i = 0; i < n; i++) {
      const p = samples[i].pos;
      const dx = x - p.x;
      const dz = z - p.z;
      const d2 = dx * dx + dz * dz;
      if (d2 < bestDistSq) {
        bestDistSq = d2;
        bestIdx = i;
      }
    }
  }

  const sCurr = samples[bestIdx];
  const sNext = samples[(bestIdx + 1) % n];
  const sPrev = samples[(bestIdx - 1 + n) % n];

  function projectOnSeg(a: TrackSample, b: TrackSample) {
    const abx = b.pos.x - a.pos.x;
    const abz = b.pos.z - a.pos.z;
    const abLenSq = abx * abx + abz * abz || 1;
    const apx = x - a.pos.x;
    const apz = z - a.pos.z;
    const t = clamp((apx * abx + apz * abz) / abLenSq, 0, 1);
    const cx = a.pos.x + abx * t;
    const cz = a.pos.z + abz * t;
    const dx = x - cx;
    const dz = z - cz;
    return { cx, cz, dx, dz, dist: Math.hypot(dx, dz), t, a, b };
  }

  const p1 = projectOnSeg(sCurr, sNext);
  const p2 = projectOnSeg(sPrev, sCurr);
  const best = p1.dist <= p2.dist ? p1 : p2;

  const uInterp = best.a.u + ((best.b.u - best.a.u + 1) % 1) * best.t;
  const tangentX = best.a.tangent.x * (1 - best.t) + best.b.tangent.x * best.t;
  const tangentZ = best.a.tangent.z * (1 - best.t) + best.b.tangent.z * best.t;
  const tLen = Math.hypot(tangentX, tangentZ) || 1;

  return {
    idx: bestIdx,
    u: uInterp % 1,
    cx: best.cx,
    cz: best.cz,
    dx: best.dx,
    dz: best.dz,
    dist: best.dist,
    tx: tangentX / tLen,
    tz: tangentZ / tLen
  };
}

export function updateCheckpointProgress(
  track: TrackData,
  racer: Racer,
  raceTime: number,
  dt: number,
  soundCb?: PhysicsSoundCallbacks
): boolean {
  const prevX = racer.lastCheckedX;
  const prevZ = racer.lastCheckedZ;
  racer.lastCheckedX = racer.x;
  racer.lastCheckedZ = racer.z;

  if (racer.finished) return false;

  const cp = track.checkpoints[racer.nextCheckpoint];
  const prevDot = (prevX - cp.pos.x) * cp.tangent.x + (prevZ - cp.pos.z) * cp.tangent.z;
  const currDot = (racer.x - cp.pos.x) * cp.tangent.x + (racer.z - cp.pos.z) * cp.tangent.z;

  if (prevDot < 0 && currDot >= 0) {
    const denom = currDot - prevDot;
    const frac = denom > 1e-6 ? clamp(-prevDot / denom, 0, 1) : 1;
    const crossX = prevX + (racer.x - prevX) * frac;
    const crossZ = prevZ + (racer.z - prevZ) * frac;
    const lateralDist = Math.abs(
      (crossX - cp.pos.x) * cp.right.x + (crossZ - cp.pos.z) * cp.right.z
    );

    if (lateralDist <= FENCE_HALF_WIDTH + 4) {
      if (racer.nextCheckpoint === 0) {
        const exactCrossTime = Math.max(0, raceTime - dt * (1 - frac));
        racer.lapTimes.push(exactCrossTime - racer.lapStartTime);
        racer.lapStartTime = exactCrossTime;

        if (racer.lap >= GAME_CONFIG.totalLaps) {
          racer.finished = true;
          racer.finishTime = exactCrossTime;
          racer.completedCheckpoints = GAME_CONFIG.totalLaps * NUM_CHECKPOINTS;
          return true;
        } else {
          racer.lap += 1;
          racer.nextCheckpoint = 1;
          racer.completedCheckpoints = (racer.lap - 1) * NUM_CHECKPOINTS;
          racer.nitro = Math.min(100, racer.nitro + 25);
          soundCb?.onLapComplete?.(racer.lap === GAME_CONFIG.totalLaps);
        }
      } else {
        racer.completedCheckpoints = (racer.lap - 1) * NUM_CHECKPOINTS + racer.nextCheckpoint;
        racer.nextCheckpoint = (racer.nextCheckpoint + 1) % NUM_CHECKPOINTS;
        soundCb?.onCheckpoint?.();
      }
    }
  }
  return false;
}

export function computeRacerProgressScore(track: TrackData, racer: Racer): number {
  if (racer.finished) {
    return 1000000 - (racer.finishTime ?? 0) * 100;
  }
  const cp = track.checkpoints[racer.nextCheckpoint];
  const distToNext = Math.hypot(cp.pos.x - racer.x, cp.pos.z - racer.z);
  const frac = clamp(1 - distToNext / (track.length / NUM_CHECKPOINTS + 50), 0, 0.99);
  return racer.completedCheckpoints + frac;
}

export interface PhysicsContext {
  track: TrackData;
  effects: EffectsManager;
  speedPreset: SpeedPresetId;
  raceElapsedTime: number;
  localRacer: Racer | null;
  sound?: PhysicsSoundCallbacks;
}

// ============================================================================
// 街頭自由飄移／鐘擺連甩物理（Car Parking / Street Drift 風格）
// 特色：
//  1. 速度向量（Velocity）與車頭朝向（Heading）分離計算
//  2. 不鎖死單邊方向！按住空白鍵／Shift 甩尾時可左右自由反打、S 彎鐘擺連甩
//  3. 陀螺儀防失控輔助（Gyro Stabilizer）：自動穩在帥氣 30°～38° 橫移角，絕不打轉
//  4. 彎心推進力（Apex Drive）：橫移同時穩穩沿彎道內線收彎，不會外拋撞牆
//  5. 濃郁雙後輪白煙＋加長胎痕＋藍金出彎小加速＋紫藍氮氣加速
// ============================================================================
export function stepRacerPhysics(
  racer: Racer,
  input: RacerInput,
  dt: number,
  speedScale: number,
  ctx: PhysicsContext
): boolean {
  const trackInfo = findNearestTrackInfo(ctx.track, racer.x, racer.z, racer.lastTrackIdx);
  racer.lastTrackIdx = trackInfo.idx;
  racer.onCurb = trackInfo.dist > TRACK_HALF_WIDTH - 0.6;

  if (racer.wallHitCooldown > 0) {
    racer.wallHitCooldown = Math.max(0, racer.wallHitCooldown - dt);
  }

  const vDef = racer.vehicleDef;
  const modMult = computeModMultipliers(racer.mods);
  const sPreset = SPEED_PRESETS[ctx.speedPreset] ?? SPEED_PRESETS.standard;
  const isLocal = racer.type === "local";
  const soundCb = isLocal ? ctx.sound : undefined;

  const baseMax = GAME_CONFIG.maxSpeed * sPreset.speedMult * vDef.speedMult * modMult.speedMult * speedScale;
  const baseAccel = GAME_CONFIG.acceleration * sPreset.accelMult * vDef.accelMult * modMult.accelMult;
  const baseTurn = GAME_CONFIG.turnSpeed * vDef.turnMult * modMult.turnMult;
  const brakeForce = GAME_CONFIG.brakeForce * modMult.brakeMult;
  const curbRatio = clamp(GAME_CONFIG.curbSpeedRatio + vDef.curbBonus + modMult.curbBonus, 0.65, 0.98);
  const maxDriftRad = ((GAME_CONFIG.maxDriftAngleDeg + modMult.maxDriftAngleBonusDeg) * Math.PI) / 180;

  // 1. 分解目前車頭朝向（Heading）與既有速度向量（Velocity）
  let fwdX = -Math.sin(racer.yaw);
  let fwdZ = -Math.cos(racer.yaw);
  let rightX = Math.cos(racer.yaw);
  let rightZ = -Math.sin(racer.yaw);

  let vFwd = racer.vx * fwdX + racer.vz * fwdZ;
  let vLat = racer.vx * rightX + racer.vz * rightZ;
  const totalSpeed = Math.hypot(racer.vx, racer.vz);

  // 2. Mini-Turbo 與氮氣加速狀態
  if (racer.boostTimer > 0) {
    racer.boostTimer = Math.max(0, racer.boostTimer - dt);
    if (racer.boostTimer <= 0) racer.boostTier = 0;
  }
  const miniTurboMult =
    racer.boostTimer > 0
      ? racer.boostTier >= 2
        ? GAME_CONFIG.driftBoostTier2 + modMult.miniTurboBonus
        : GAME_CONFIG.driftBoostTier1 + modMult.miniTurboBonus
      : 1.0;

  const throttleVal =
    typeof input.throttle === "number" ? clamp(input.throttle, 0, 1) : input.throttle ? 1 : 0;
  const brakeVal =
    typeof input.brake === "number" ? clamp(input.brake, 0, 1) : input.brake ? 1 : 0;
  const hasThrottle = throttleVal > 0.04;
  const hasBrake = brakeVal > 0.04;

  const wasNitro = racer.isNitro;
  const minNitroStart = racer.isNitro ? 0.5 : 5.0;
  racer.isNitro = !!(input.nitro && racer.nitro > minNitroStart && vFwd > 4 && !hasBrake);
  if (racer.isNitro && !wasNitro) {
    soundCb?.onNitroIgnite?.();
  }

  if (racer.isNitro) {
    racer.nitro = Math.max(0, racer.nitro - GAME_CONFIG.nitroBurnRate * modMult.nitroBurnScale * dt);
    if (racer.nitro <= 0.1) {
      racer.nitro = 0;
      racer.isNitro = false;
    }
  } else {
    if (racer.isDrifting && Math.abs(racer.slipAngle) > 0.14 && totalSpeed > baseMax * 0.25) {
      racer.nitro = Math.min(100, racer.nitro + GAME_CONFIG.nitroDriftChargeRate * modMult.nitroChargeMult * dt);
    } else if (!racer.onCurb && vFwd > baseMax * 0.35) {
      racer.nitro = Math.min(100, racer.nitro + 4.5 * modMult.nitroChargeMult * dt);
    }
  }

  const nitroMult = racer.isNitro ? GAME_CONFIG.nitroSpeedMult + modMult.nitroSpeedBonus : 1.0;
  const combinedBoostMult = Math.min(
    1.54,
    Math.max(miniTurboMult, nitroMult) + (racer.isNitro && racer.boostTimer > 0 ? 0.07 : 0)
  );

  // 3. 轉向平滑過濾
  const steerRamp = 1 - Math.exp(-12.5 * dt);
  racer.smoothSteer += (input.steer - racer.smoothSteer) * steerRamp;
  racer.isBraking = !!(hasBrake && vFwd > 1.0);

  // 4. 自由街頭甩尾狀態機（不鎖死方向，可隨時左右鐘擺連甩！）
  const minDriftSpeed = baseMax * 0.24;
  const wantsDrift = !!(input.drift && vFwd > minDriftSpeed && !hasBrake);

  if (wantsDrift) {
    if (!racer.isDrifting) {
      if (Math.abs(input.steer) > 0.08 || Math.abs(racer.slipAngle) > 0.16) {
        racer.isDrifting = true;
        racer.driftDir = Math.sign(input.steer || racer.slipAngle || 1);
        racer.driftCharge = 0;
        racer.gripRecoveryTimer = 0;
      }
    } else {
      // 動態追蹤目前橫滑方向，支援 S 彎左甩→右甩無縫銜接！
      if (Math.abs(racer.slipAngle) > 0.12) {
        racer.driftDir = Math.sign(racer.slipAngle);
      } else if (Math.abs(input.steer) > 0.1) {
        racer.driftDir = Math.sign(input.steer);
      }
      // 只要有明顯側滑角就持續累積集氣（連甩越久集氣越滿！）
      const slideFactor = clamp(Math.abs(racer.slipAngle) / 0.36, 0.45, 1.35);
      racer.driftCharge += dt * vDef.driftChargeMult * modMult.driftChargeMult * slideFactor;
    }
  } else if (racer.isDrifting) {
    // 放開甩尾鍵 → 0.28 秒平滑恢復側向抓地力＋觸發出彎小加速
    if (racer.driftCharge >= DRIFT_TIER2_TIME) {
      racer.boostTier = 2;
      racer.boostTimer = 1.35;
      vFwd = Math.max(vFwd, baseMax * (1.10 + modMult.miniTurboBonus));
      soundCb?.onMiniTurbo?.(2);
    } else if (racer.driftCharge >= DRIFT_TIER1_TIME) {
      racer.boostTier = 1;
      racer.boostTimer = 0.85;
      vFwd = Math.max(vFwd, baseMax * (1.05 + modMult.miniTurboBonus));
      soundCb?.onMiniTurbo?.(1);
    }
    racer.isDrifting = false;
    racer.driftDir = 0;
    racer.driftCharge = 0;
    racer.gripRecoveryTimer = GAME_CONFIG.driftGripRecoverySec;
  }

  // 5. 車頭朝向（Heading）自由控制＋陀螺儀防失控輔助（Gyro Stabilizer）
  const minTurnSpeed = 1.0;
  const fullTurnSpeed = 11.0;
  let turnRatio = 0;
  if (totalSpeed > minTurnSpeed) {
    turnRatio = clamp((totalSpeed - minTurnSpeed) / (fullTurnSpeed - minTurnSpeed), 0, 1);
  }
  const reverseSign = vFwd >= -0.2 ? 1 : -1;

  if (racer.isDrifting) {
    // 玩家左右自由轉向（想切彎就按彎內，想換邊連甩直接按反方向，超絲滑！）
    let yawRate = racer.smoothSteer * baseTurn * GAME_CONFIG.driftTurnBoost * modMult.driftTurnBonus;

    // 陀螺儀穩定力道：當側滑角接近上限時自動提供柔順阻尼，穩穩停在帥氣橫移角不打轉！
    if (totalSpeed > 4 && vFwd > 0) {
      const currentVelYaw = Math.atan2(-racer.vx, -racer.vz);
      const curSlip = normalizeAngle(racer.yaw - currentVelYaw);
      const gyroPull = -curSlip * GAME_CONFIG.driftGyroStrength * (Math.abs(curSlip) / maxDriftRad);
      // 放開左右鍵時，陀螺儀會讓車身保持柔和流暢的滑行角度慢慢回順
      const idleHold = Math.abs(input.steer) < 0.08 ? -curSlip * 0.65 : 0;
      yawRate += gyroPull + idleHold;
    }

    racer.yaw = normalizeAngle(racer.yaw + yawRate * turnRatio * dt);
  } else {
    racer.yaw = normalizeAngle(
      racer.yaw + racer.smoothSteer * baseTurn * turnRatio * reverseSign * dt
    );
  }

  // 6. 硬性保護上限：確保車頭與移動方向夾角絕不超過最大甩尾角，永遠不會 Spin！
  if (totalSpeed > 3.5 && vFwd > 0) {
    const currentVelYaw = Math.atan2(-racer.vx, -racer.vz);
    const rawSlip = normalizeAngle(racer.yaw - currentVelYaw);
    if (Math.abs(rawSlip) > maxDriftRad) {
      racer.yaw = normalizeAngle(currentVelYaw + Math.sign(rawSlip) * maxDriftRad);
    }
  }

  // 以最新車頭朝向重新分解速度向量
  fwdX = -Math.sin(racer.yaw);
  fwdZ = -Math.cos(racer.yaw);
  rightX = Math.cos(racer.yaw);
  rightZ = -Math.sin(racer.yaw);

  vFwd = racer.vx * fwdX + racer.vz * fwdZ;
  vLat = racer.vx * rightX + racer.vz * rightZ;

  // 7. 動態側向摩擦力（Lateral Grip）
  const normalGrip = GAME_CONFIG.normalLateralGrip;
  const driftGrip = normalGrip * GAME_CONFIG.driftLateralGripRatio * modMult.driftGripScale;
  let currentLateralGrip = normalGrip;

  if (racer.isDrifting) {
    currentLateralGrip = driftGrip;
  } else if (racer.gripRecoveryTimer > 0) {
    racer.gripRecoveryTimer = Math.max(0, racer.gripRecoveryTimer - dt);
    const recoveryT = 1 - racer.gripRecoveryTimer / Math.max(0.05, GAME_CONFIG.driftGripRecoverySec);
    currentLateralGrip = driftGrip + (normalGrip - driftGrip) * recoveryT;
  }

  // 側向摩擦衰減＋街頭甩尾動能回饋（把被吸收的側向滑移力道轉成沿車頭方向的彎心推力！）
  const latDecay = Math.exp(-currentLateralGrip * dt);
  const prevAbsLat = Math.abs(vLat);
  vLat *= latDecay;
  const shedLat = prevAbsLat - Math.abs(vLat);
  if (vFwd > 0 && shedLat > 0) {
    vFwd += shedLat * (racer.isDrifting ? 0.58 : 0.68);
  }

  // 8. 縱向油門／煞車／倒車／氮氣推力（支援手把類比板機力道！）
  const effectiveMax = (racer.onCurb ? baseMax * curbRatio : baseMax) * combinedBoostMult;
  const effectiveReverseMax = baseMax * 0.34;
  const accelBoostMult = racer.isNitro
    ? GAME_CONFIG.nitroAccelMult + modMult.nitroSpeedBonus * 2
    : racer.boostTimer > 0
      ? 1.75 + modMult.miniTurboBonus * 2
      : 1.0;

  if ((hasThrottle || racer.isNitro) && !hasBrake) {
    const driveStrength = racer.isNitro ? 1.0 : throttleVal;
    const throttleCap = racer.isNitro ? effectiveMax : effectiveMax * (0.35 + 0.65 * driveStrength);
    if (vFwd < 0) {
      vFwd = Math.min(0, vFwd + brakeForce * Math.max(0.5, driveStrength) * dt);
    } else if (vFwd < throttleCap) {
      const headroom = clamp(1 - (vFwd / (effectiveMax * 1.32)) * 0.26, 0.52, 1);
      vFwd = Math.min(throttleCap, vFwd + baseAccel * accelBoostMult * driveStrength * headroom * dt);
    } else if (vFwd > throttleCap + 0.5 && !racer.isNitro && racer.boostTimer <= 0) {
      vFwd *= Math.exp(-GAME_CONFIG.coastDrag * 0.65 * dt);
    }
  } else if (hasBrake && !hasThrottle) {
    if (vFwd > 0.6) {
      vFwd = Math.max(0, vFwd - brakeForce * brakeVal * dt);
    } else {
      vFwd = Math.max(-effectiveReverseMax * brakeVal, vFwd - baseAccel * 0.72 * brakeVal * dt);
    }
  } else {
    vFwd *= Math.exp(-GAME_CONFIG.coastDrag * dt);
    const linearStop = 4.0 * dt;
    if (Math.abs(vFwd) <= linearStop) {
      vFwd = 0;
    } else {
      vFwd -= Math.sign(vFwd) * linearStop;
    }
  }

  if (vFwd > effectiveMax) {
    const excess = vFwd - effectiveMax;
    vFwd = effectiveMax + excess * Math.exp(-3.0 * dt);
    if (vFwd - effectiveMax < 0.2) vFwd = effectiveMax;
  } else if (vFwd < -effectiveReverseMax) {
    const excess = -effectiveReverseMax - vFwd;
    vFwd = -effectiveReverseMax - excess * Math.exp(-3.0 * dt);
  }

  // 9. 重組世界座標速度向量並移動
  racer.vx = fwdX * vFwd + rightX * vLat;
  racer.vz = fwdZ * vFwd + rightZ * vLat;
  racer.x += racer.vx * dt;
  racer.z += racer.vz * dt;

  // 10. 跑道邊界實體圍欄碰撞（不穿牆、不卡車、刮牆火花與音效！）
  const postInfo = findNearestTrackInfo(ctx.track, racer.x, racer.z, racer.lastTrackIdx);
  racer.lastTrackIdx = postInfo.idx;
  racer.onCurb = postInfo.dist > TRACK_HALF_WIDTH - 0.6;

  const maxAllowedDist = FENCE_HALF_WIDTH - CAR_COLLISION_MARGIN;
  if (postInfo.dist > maxAllowedDist) {
    const nx = postInfo.dx / (postInfo.dist || 1);
    const nz = postInfo.dz / (postInfo.dist || 1);
    racer.x = postInfo.cx + nx * maxAllowedDist;
    racer.z = postInfo.cz + nz * maxAllowedDist;

    const outwardSpeed = racer.vx * nx + racer.vz * nz;
    if (outwardSpeed > 0) {
      racer.vx -= outwardSpeed * 1.15 * nx;
      racer.vz -= outwardSpeed * 1.15 * nz;
      const wallScrape = Math.exp(-2.2 * dt);
      racer.vx *= wallScrape;
      racer.vz *= wallScrape;

      if (outwardSpeed > 7 && racer.wallHitCooldown <= 0 && ctx.localRacer) {
        const dCam = Math.hypot(racer.x - ctx.localRacer.x, racer.z - ctx.localRacer.z);
        if (dCam < 115) {
          ctx.effects.spawnWallSparks(racer.x + nx * 1.1, racer.z + nz * 1.1);
          racer.wallHitCooldown = 0.16;
          if (isLocal) {
            soundCb?.onWallHit?.(clamp(outwardSpeed / 30, 0.3, 1.0));
          }
        }
      }
    }
  }

  // 更新純量速度、真實移動方向（velYaw）與側滑角（slipAngle）
  const newSpeedMag = Math.hypot(racer.vx, racer.vz);
  racer.speed = vFwd >= -0.2 ? newSpeedMag : -newSpeedMag;
  if (newSpeedMag > 1.5 && vFwd > 0) {
    racer.velYaw = Math.atan2(-racer.vx, -racer.vz);
    racer.slipAngle = normalizeAngle(racer.yaw - racer.velYaw);
  } else {
    racer.velYaw = racer.yaw;
    racer.slipAngle = 0;
  }

  // 11. 逆向偵測
  if (newSpeedMag > 4.5) {
    const moveAlign = (racer.vx * postInfo.tx + racer.vz * postInfo.tz) / newSpeedMag;
    if (moveAlign < -0.35) {
      racer.wrongWayTimer += dt;
    } else {
      racer.wrongWayTimer = Math.max(0, racer.wrongWayTimer - dt * 2.5);
    }
  } else {
    racer.wrongWayTimer = Math.max(0, racer.wrongWayTimer - dt * 2.5);
  }

  // 12. 車身側傾、仰俯與逼真前輪反打（Counter-Steer）
  const rollTarget = clamp(-racer.slipAngle * 0.20 - racer.smoothSteer * turnRatio * 0.055, -0.15, 0.15);
  const pitchTarget = racer.isNitro
    ? 0.072
    : racer.boostTimer > 0
      ? 0.052
      : hasThrottle
        ? 0.025 * throttleVal
        : racer.isBraking
          ? -0.045 * Math.max(0.4, brakeVal)
          : 0;
  const bodyDamp = 1 - Math.exp(-10 * dt);
  racer.roll += (rollTarget - racer.roll) * bodyDamp;
  racer.pitch += (pitchTarget - racer.pitch) * bodyDamp;

  racer.wheelSpin += racer.speed * dt * 1.85;
  const targetWheelSteer =
    Math.abs(racer.slipAngle) > 0.10
      ? clamp(-racer.slipAngle * 0.78 + racer.smoothSteer * 0.22, -0.56, 0.56)
      : clamp(racer.smoothSteer * 0.42, -0.44, 0.44);
  racer.frontWheelAngle += (targetWheelSteer - racer.frontWheelAngle) * (1 - Math.exp(-14 * dt));

  // 13. 濃郁街頭甩尾白煙＋長雙胎痕＋集氣火花＋氮氣尾跡
  if (ctx.localRacer) {
    const distToCam = Math.hypot(racer.x - ctx.localRacer.x, racer.z - ctx.localRacer.z);
    if (distToCam < 130) {
      const isSlidingVisually = (racer.isDrifting || Math.abs(racer.slipAngle) > 0.14) && newSpeedMag > 14;
      if (isSlidingVisually) {
        racer.skidEmitTimer += dt;
        if (racer.skidEmitTimer >= 0.036) {
          racer.skidEmitTimer = 0;
          const hw = racer.visual.rearTrackHalfWidth;
          const rz = racer.visual.rearAxleZ;

          for (const side of [-1, 1]) {
            const wx = racer.x - fwdX * rz + rightX * (side * hw);
            const wz = racer.z - fwdZ * rz + rightZ * (side * hw);
            ctx.effects.spawnSkidMark(wx, wz, racer.velYaw);

            // 濃郁白色輪胎煙霧雲（重現街頭飄移拉煙大片視覺！）
            ctx.effects.spawnParticle(
              wx,
              0.38,
              wz,
              -fwdX * 3.5 + (Math.random() - 0.5) * 2.8,
              1.6 + Math.random() * 1.2,
              -fwdZ * 3.5 + (Math.random() - 0.5) * 2.8,
              0xf1f5f9,
              0.42 + Math.random() * 0.18,
              1.15,
              true
            );

            // 達一段藍焰／二段金焰時額外噴出明亮集氣火花
            if (racer.isDrifting && racer.driftCharge >= DRIFT_TIER1_TIME) {
              const isGold = racer.driftCharge >= DRIFT_TIER2_TIME;
              ctx.effects.spawnParticle(
                wx,
                0.28,
                wz,
                -fwdX * 9 + (Math.random() - 0.5) * 4.5,
                2.6 + Math.random() * 2.2,
                -fwdZ * 9 + (Math.random() - 0.5) * 4.5,
                isGold ? 0xfde047 : 0x38bdf8,
                0.24 + Math.random() * 0.10,
                isGold ? 0.95 : 0.80,
                false
              );
            }
          }
        }
      }

      if (racer.isNitro && newSpeedMag > 10) {
        racer.nitroEmitTimer += dt;
        if (racer.nitroEmitTimer >= 0.038) {
          racer.nitroEmitTimer = 0;
          const rz = racer.visual.rearAxleZ + 0.9;
          const nx = racer.x - fwdX * rz + (Math.random() - 0.5) * 0.7;
          const nz = racer.z - fwdZ * rz + (Math.random() - 0.5) * 0.7;
          ctx.effects.spawnParticle(
            nx,
            0.55,
            nz,
            -fwdX * 14 + (Math.random() - 0.5) * 2.4,
            0.8 + Math.random() * 0.9,
            -fwdZ * 14 + (Math.random() - 0.5) * 2.4,
            Math.random() > 0.45 ? 0xc084fc : 0x38bdf8,
            0.22 + Math.random() * 0.1,
            0.85,
            false
          );
        }
      }
    }
  }

  // 14. 檢查點與圈數更新
  const justFinished = updateCheckpointProgress(ctx.track, racer, ctx.raceElapsedTime, dt, soundCb);
  racer.progressScore = computeRacerProgressScore(ctx.track, racer);
  return justFinished;
}

export function resolveSoftCollisions(racers: Racer[], onLocalBump?: () => void): void {
  const minDist = 3.7;
  for (let i = 0; i < racers.length; i++) {
    for (let j = i + 1; j < racers.length; j++) {
      const a = racers[i];
      const b = racers[j];
      const dx = b.x - a.x;
      const dz = b.z - a.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 0.001 && dist < minDist) {
        const push = (minDist - dist) * 0.45;
        const nx = dx / dist;
        const nz = dz / dist;
        if (a.type !== "remote") {
          a.x -= nx * push;
          a.z -= nz * push;
        }
        if (b.type !== "remote") {
          b.x += nx * push;
          b.z += nz * push;
        }
        if ((a.type === "local" || b.type === "local") && minDist - dist > 0.18) {
          onLocalBump?.();
        }
      }
    }
  }
}
