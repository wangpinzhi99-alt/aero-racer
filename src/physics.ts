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
    for (let offset = -18; offset <= 18; offset++) {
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

  if (bestDistSq > 48 * 48) {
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
  dt: number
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
        }
      } else {
        racer.completedCheckpoints = (racer.lap - 1) * NUM_CHECKPOINTS + racer.nextCheckpoint;
        racer.nextCheckpoint = (racer.nextCheckpoint + 1) % NUM_CHECKPOINTS;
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
  const frac = clamp(1 - distToNext / (track.length / NUM_CHECKPOINTS + 45), 0, 0.99);
  return racer.completedCheckpoints + frac;
}

export interface PhysicsContext {
  track: TrackData;
  effects: EffectsManager;
  speedPreset: SpeedPresetId;
  raceElapsedTime: number;
  localRacer: Racer | null;
}

// ============================================================================
// 街機向量分離甩尾物理（精準小幅度側滑＋跑道實體圍欄碰撞＋氮氣加速）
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
  const sPreset = SPEED_PRESETS[ctx.speedPreset] ?? SPEED_PRESETS.standard;

  const baseMax = GAME_CONFIG.maxSpeed * sPreset.speedMult * vDef.speedMult * speedScale;
  const baseAccel = GAME_CONFIG.acceleration * sPreset.accelMult * vDef.accelMult;
  const baseTurn = GAME_CONFIG.turnSpeed * vDef.turnMult;
  const curbRatio = clamp(GAME_CONFIG.curbSpeedRatio + vDef.curbBonus, 0.65, 0.98);
  const maxDriftRad = (GAME_CONFIG.maxDriftAngleDeg * Math.PI) / 180;

  // 1. 車頭朝向（Heading）與既有速度向量（Velocity）分解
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
        ? GAME_CONFIG.driftBoostTier2
        : GAME_CONFIG.driftBoostTier1
      : 1.0;

  const minNitroStart = racer.isNitro ? 0.5 : 5.0;
  racer.isNitro = !!(input.nitro && racer.nitro > minNitroStart && vFwd > 4 && !input.brake);

  if (racer.isNitro) {
    racer.nitro = Math.max(0, racer.nitro - GAME_CONFIG.nitroBurnRate * dt);
    if (racer.nitro <= 0.1) {
      racer.nitro = 0;
      racer.isNitro = false;
    }
  } else {
    if (racer.isDrifting && totalSpeed > baseMax * 0.28) {
      racer.nitro = Math.min(100, racer.nitro + GAME_CONFIG.nitroDriftChargeRate * dt);
    } else if (!racer.onCurb && vFwd > baseMax * 0.35) {
      racer.nitro = Math.min(100, racer.nitro + 4.5 * dt);
    }
  }

  const nitroMult = racer.isNitro ? GAME_CONFIG.nitroSpeedMult : 1.0;
  const combinedBoostMult = Math.min(
    1.44,
    Math.max(miniTurboMult, nitroMult) + (racer.isNitro && racer.boostTimer > 0 ? 0.07 : 0)
  );

  // 3. 柔順轉向過濾
  const steerRamp = 1 - Math.exp(-12.0 * dt);
  racer.smoothSteer += (input.steer - racer.smoothSteer) * steerRamp;
  racer.isBraking = !!(input.brake && vFwd > 1.0);

  // 4. 甩尾狀態機（緊湊好控，不外拋）
  const minDriftSpeed = baseMax * 0.28;
  const wantsDrift = !!(input.drift && vFwd > minDriftSpeed && !input.brake);

  if (wantsDrift) {
    if (!racer.isDrifting) {
      if (Math.abs(input.steer) > 0.1) {
        racer.isDrifting = true;
        racer.driftDir = Math.sign(input.steer);
        racer.driftCharge = 0;
        racer.gripRecoveryTimer = 0;
      }
    } else {
      const inwardBonus = input.steer * racer.driftDir > 0 ? 1.25 : 0.80;
      racer.driftCharge += dt * vDef.driftChargeMult * inwardBonus;
    }
  } else if (racer.isDrifting) {
    if (racer.driftCharge >= DRIFT_TIER2_TIME) {
      racer.boostTier = 2;
      racer.boostTimer = 1.3;
      vFwd = Math.max(vFwd, baseMax * 1.09);
    } else if (racer.driftCharge >= DRIFT_TIER1_TIME) {
      racer.boostTier = 1;
      racer.boostTimer = 0.82;
      vFwd = Math.max(vFwd, baseMax * 1.04);
    }
    racer.isDrifting = false;
    racer.driftDir = 0;
    racer.driftCharge = 0;
    racer.gripRecoveryTimer = GAME_CONFIG.driftGripRecoverySec;
  }

  // 5. 車頭朝向（Heading）更新（靜止不可原地轉彎；甩尾內切與反打弧度精準收斂）
  const minTurnSpeed = 1.0;
  const fullTurnSpeed = 11.5;
  let turnRatio = 0;
  if (totalSpeed > minTurnSpeed) {
    turnRatio = clamp((totalSpeed - minTurnSpeed) / (fullTurnSpeed - minTurnSpeed), 0, 1);
  }
  const reverseSign = vFwd >= -0.2 ? 1 : -1;

  if (racer.isDrifting) {
    const steerMod = input.steer * racer.driftDir; // +1 同向切彎, 0 放開維持弧度, -1 反打拉寬
    let headingTurnRate: number;
    if (steerMod >= 0) {
      headingTurnRate = racer.driftDir * (0.48 + steerMod * 0.56) * baseTurn * GAME_CONFIG.driftTurnBoost;
    } else {
      headingTurnRate = racer.driftDir * (0.48 + steerMod * 0.72) * baseTurn;
    }
    racer.yaw = normalizeAngle(racer.yaw + headingTurnRate * turnRatio * dt);
  } else {
    racer.yaw = normalizeAngle(
      racer.yaw + racer.smoothSteer * baseTurn * turnRatio * reverseSign * dt
    );
  }

  // 6. 嚴格限制最大甩尾夾角（預設 24°，避免大幅外拋或失控打轉！）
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

  // 7. 動態側向摩擦力（正常高抓地 → 甩尾降至 48% 精準滑行 → 0.25s 平滑恢復）
  const normalGrip = GAME_CONFIG.normalLateralGrip;
  const driftGrip = normalGrip * GAME_CONFIG.driftLateralGripRatio;
  let currentLateralGrip = normalGrip;

  if (racer.isDrifting) {
    const counterSteerBonus = input.steer * racer.driftDir < -0.1 ? 1.25 : 1.0;
    currentLateralGrip = driftGrip * counterSteerBonus;
  } else if (racer.gripRecoveryTimer > 0) {
    racer.gripRecoveryTimer = Math.max(0, racer.gripRecoveryTimer - dt);
    const recoveryT = 1 - racer.gripRecoveryTimer / Math.max(0.05, GAME_CONFIG.driftGripRecoverySec);
    currentLateralGrip = driftGrip + (normalGrip - driftGrip) * recoveryT;
  }

  const latDecay = Math.exp(-currentLateralGrip * dt);
  const prevAbsLat = Math.abs(vLat);
  vLat *= latDecay;
  const shedLat = prevAbsLat - Math.abs(vLat);
  if (vFwd > 0 && shedLat > 0) {
    vFwd += shedLat * (racer.isDrifting ? 0.45 : 0.65);
  }

  // 8. 縱向油門／煞車／倒車／氮氣推力
  const effectiveMax = (racer.onCurb ? baseMax * curbRatio : baseMax) * combinedBoostMult;
  const effectiveReverseMax = baseMax * 0.34;
  const accelBoostMult = racer.isNitro
    ? GAME_CONFIG.nitroAccelMult
    : racer.boostTimer > 0
      ? 1.75
      : 1.0;

  if ((input.throttle || racer.isNitro) && !input.brake) {
    if (vFwd < 0) {
      vFwd = Math.min(0, vFwd + GAME_CONFIG.brakeForce * dt);
    } else if (vFwd < effectiveMax) {
      const headroom = clamp(1 - (vFwd / (effectiveMax * 1.32)) * 0.28, 0.50, 1);
      vFwd = Math.min(effectiveMax, vFwd + baseAccel * accelBoostMult * headroom * dt);
    }
  } else if (input.brake && !input.throttle) {
    if (vFwd > 0.6) {
      vFwd = Math.max(0, vFwd - GAME_CONFIG.brakeForce * dt);
    } else {
      vFwd = Math.max(-effectiveReverseMax, vFwd - baseAccel * 0.72 * dt);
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
    vFwd = effectiveMax + excess * Math.exp(-3.2 * dt);
    if (vFwd - effectiveMax < 0.2) vFwd = effectiveMax;
  } else if (vFwd < -effectiveReverseMax) {
    const excess = -effectiveReverseMax - vFwd;
    vFwd = -effectiveReverseMax - excess * Math.exp(-3.2 * dt);
  }

  // 9. 重組世界座標速度向量並移動
  racer.vx = fwdX * vFwd + rightX * vLat;
  racer.vz = fwdZ * vFwd + rightZ * vLat;
  racer.x += racer.vx * dt;
  racer.z += racer.vz * dt;

  // 10. 【跑道邊界實體圍欄碰撞】
  //     車身絕不穿出圍欄、輕微彈性反推＋沿護欄滑行導引（不卡死）＋撞擊火花！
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
      // 消除朝牆外速度並給 15% 柔和回彈，讓賽車順著護欄導回賽道不卡牆
      racer.vx -= outwardSpeed * 1.15 * nx;
      racer.vz -= outwardSpeed * 1.15 * nz;
      const wallScrape = Math.exp(-2.4 * dt);
      racer.vx *= wallScrape;
      racer.vz *= wallScrape;

      // 較大力撞到圍欄時冒出金屬火花
      if (outwardSpeed > 7 && racer.wallHitCooldown <= 0 && ctx.localRacer) {
        const dCam = Math.hypot(racer.x - ctx.localRacer.x, racer.z - ctx.localRacer.z);
        if (dCam < 110) {
          ctx.effects.spawnWallSparks(racer.x + nx * 1.1, racer.z + nz * 1.1);
          racer.wallHitCooldown = 0.16;
        }
      }
    }
  }

  // 更新純量速度、真實移動方向（velYaw）與側滑夾角（slipAngle）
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

  // 12. 懸吊動態與前輪自動反打
  const rollTarget = clamp(-racer.slipAngle * 0.18 - racer.smoothSteer * turnRatio * 0.055, -0.12, 0.12);
  const pitchTarget = racer.isNitro
    ? 0.07
    : racer.boostTimer > 0
      ? 0.05
      : input.throttle
        ? 0.025
        : racer.isBraking
          ? -0.045
          : 0;
  const bodyDamp = 1 - Math.exp(-10 * dt);
  racer.roll += (rollTarget - racer.roll) * bodyDamp;
  racer.pitch += (pitchTarget - racer.pitch) * bodyDamp;

  racer.wheelSpin += racer.speed * dt * 1.85;
  const targetWheelSteer =
    Math.abs(racer.slipAngle) > 0.08
      ? clamp(-racer.slipAngle * 0.65 + racer.smoothSteer * 0.28, -0.48, 0.48)
      : clamp(racer.smoothSteer * 0.42, -0.44, 0.44);
  racer.frontWheelAngle += (targetWheelSteer - racer.frontWheelAngle) * (1 - Math.exp(-14 * dt));

  // 13. 甩尾胎痕、煙霧火花與氮氣尾跡
  if (ctx.localRacer) {
    const distToCam = Math.hypot(racer.x - ctx.localRacer.x, racer.z - ctx.localRacer.z);
    if (distToCam < 120) {
      const isSlidingVisually = (racer.isDrifting || Math.abs(racer.slipAngle) > 0.15) && newSpeedMag > 14;
      if (isSlidingVisually) {
        racer.skidEmitTimer += dt;
        if (racer.skidEmitTimer >= 0.042) {
          racer.skidEmitTimer = 0;
          const hw = racer.visual.rearTrackHalfWidth;
          const rz = racer.visual.rearAxleZ;

          for (const side of [-1, 1]) {
            const wx = racer.x - fwdX * rz + rightX * (side * hw);
            const wz = racer.z - fwdZ * rz + rightZ * (side * hw);
            ctx.effects.spawnSkidMark(wx, wz, racer.velYaw);

            let pColor = 0xe2e8f0;
            let pScale = 0.88;
            if (racer.isDrifting && racer.driftCharge >= DRIFT_TIER2_TIME) {
              pColor = 0xfde047;
              pScale = 1.2;
            } else if (racer.isDrifting && racer.driftCharge >= DRIFT_TIER1_TIME) {
              pColor = 0x38bdf8;
              pScale = 1.08;
            }
            ctx.effects.spawnParticle(
              wx,
              0.32,
              wz,
              -fwdX * 5.2 + (Math.random() - 0.5) * 3.2,
              1.9 + Math.random() * 1.5,
              -fwdZ * 5.2 + (Math.random() - 0.5) * 3.2,
              pColor,
              0.24 + Math.random() * 0.12,
              pScale
            );
          }
        }
      }

      if (racer.isNitro && newSpeedMag > 10) {
        racer.nitroEmitTimer += dt;
        if (racer.nitroEmitTimer >= 0.04) {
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
            0.85
          );
        }
      }
    }
  }

  // 14. 檢查點與圈數更新
  const justFinished = updateCheckpointProgress(ctx.track, racer, ctx.raceElapsedTime, dt);
  racer.progressScore = computeRacerProgressScore(ctx.track, racer);
  return justFinished;
}

export function resolveSoftCollisions(racers: Racer[]): void {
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
      }
    }
  }
}
