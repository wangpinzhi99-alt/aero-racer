import { DRIFT_TIER1_TIME, DRIFT_TIER2_TIME, GAME_CONFIG } from "./config";
import { DIFFICULTY_PRESETS, SPEED_PRESETS } from "./data";
import { computeModMultipliers } from "./mods";
import { findNearestTrackInfo } from "./physics";
import type { DifficultyId, Racer, RacerInput, SpeedPresetId, TrackData } from "./types";
import { clamp, lerpAngle, normalizeAngle } from "./utils";

export interface AiComputeResult {
  input: RacerInput;
  dynamicSpeedScale: number;
}

export function computeAiInput(
  track: TrackData,
  ai: Racer,
  dt: number,
  difficulty: DifficultyId,
  speedPreset: SpeedPresetId,
  allRacers: Racer[] = [],
  playerRacer: Racer | null = null
): AiComputeResult {
  const info = findNearestTrackInfo(track, ai.x, ai.z, ai.lastTrackIdx);
  ai.lastTrackIdx = info.idx;

  const diffPreset = DIFFICULTY_PRESETS[difficulty] ?? DIFFICULTY_PRESETS.normal;
  const sPreset = SPEED_PRESETS[speedPreset] ?? SPEED_PRESETS.standard;
  const modMult = computeModMultipliers(ai.mods);
  const refMax = GAME_CONFIG.maxSpeed * sPreset.speedMult;
  const aiTop = refMax * ai.vehicleDef.speedMult * modMult.speedMult * ai.aiSpeedScale;
  const n = track.samples.length;

  // 1. 分析前方彎道曲率與方向（計算外-內-外切彎 Apex 最佳路線！）
  let nearTurnMax = 0;
  let midTurnMax = 0;
  let signedCurveSum = 0;

  for (let k = 3; k <= 20; k++) {
    const sCurr = track.samples[(info.idx + k) % n];
    const sNext = track.samples[(info.idx + k + 2) % n];
    if (k <= 10 && sCurr.turnAngle > nearTurnMax) nearTurnMax = sCurr.turnAngle;
    if (k >= 6 && k <= 18 && sCurr.turnAngle > midTurnMax) midTurnMax = sCurr.turnAngle;

    // 2D 叉積判斷左彎還是右彎（tCurr x tNext 的 Y 分量）
    const crossY = sCurr.tangent.z * sNext.tangent.x - sCurr.tangent.x * sNext.tangent.z;
    if (k <= 14) signedCurveSum += crossY;
  }

  ai.aiLaneTimer += dt;
  // 基礎走線 + 彎心切內線（Apex）：往彎道內側靠攏縮短距離並拉大過彎半徑！
  const apexBias = clamp(-signedCurveSum * 34 * diffPreset.driftSkill, -9.8, 9.8);
  let desiredLane = clamp(
    ai.aiBaseLane * (1 - 0.55 * diffPreset.driftSkill) +
      apexBias +
      Math.sin(ai.aiLaneTimer * ai.aiLaneFreq + ai.hoverPhase) * 1.4,
    -11.5,
    11.5
  );

  // 2. 動態超車避障：若正前方 22 單位內有較慢車輛，自動往空曠側切線超車
  if (allRacers.length > 1) {
    const aiFwdX = -Math.sin(ai.yaw);
    const aiFwdZ = -Math.cos(ai.yaw);
    const aiRightX = Math.cos(ai.yaw);
    const aiRightZ = -Math.sin(ai.yaw);
    let avoidShift = 0;

    for (const other of allRacers) {
      if (other.id === ai.id) continue;
      const dx = other.x - ai.x;
      const dz = other.z - ai.z;
      const fwdDist = dx * aiFwdX + dz * aiFwdZ;
      if (fwdDist > 2.5 && fwdDist < 24) {
        const latDist = dx * aiRightX + dz * aiRightZ;
        if (Math.abs(latDist) < 4.6) {
          // 往反方向繞過前車
          const preferRight = latDist <= 0 ? 1 : -1;
          avoidShift += preferRight * clamp((24 - fwdDist) / 14, 0.35, 1.0) * 5.2;
        }
      }
    }
    if (Math.abs(avoidShift) > 0.1) {
      desiredLane = clamp(desiredLane + avoidShift, -12.2, 12.2);
    }
  }

  // 3. 動態前瞻點（高速看更遠、急彎看近一點以精準咬住彎心）
  const speedRatio = clamp(Math.abs(ai.speed) / (aiTop || 1), 0, 1.3);
  const baseLook = 6 + speedRatio * 7.5 - clamp(nearTurnMax * 14, 0, 3.5);
  const lookAheadSteps = Math.round(clamp(baseLook, 5, 14));
  const targetSample = track.samples[(info.idx + lookAheadSteps) % n];
  const tx = targetSample.pos.x + targetSample.right.x * desiredLane;
  const tz = targetSample.pos.z + targetSample.right.z * desiredLane;

  const toTargetYaw = Math.atan2(-(tx - ai.x), -(tz - ai.z));
  const refHeading = Math.abs(ai.speed) > 10 ? lerpAngle(ai.yaw, ai.velYaw, 0.42) : ai.yaw;
  const angleDiff = normalizeAngle(toTargetYaw - refHeading);

  // 4. 精準過彎速度規劃（不再早早狂踩煞車，而是高速帶甩尾切彎！）
  let targetSpeed = aiTop;
  const effectiveTurn = Math.max(nearTurnMax, midTurnMax * 0.85);
  if (effectiveTurn > 0.25) {
    targetSpeed = aiTop * clamp(0.76 * diffPreset.cornerFactor, 0.68, 0.94);
  } else if (effectiveTurn > 0.16) {
    targetSpeed = aiTop * clamp(0.88 * diffPreset.cornerFactor, 0.78, 0.98);
  } else if (effectiveTurn > 0.10) {
    targetSpeed = aiTop * clamp(0.95 * diffPreset.cornerFactor, 0.88, 1.0);
  }
  if (Math.abs(angleDiff) > 0.62) {
    targetSpeed = Math.min(targetSpeed, aiTop * 0.72);
  }

  const steer = clamp(angleDiff * 2.85, -1, 1);

  // 只有真的超速太多且急彎才點煞車，其餘靠順暢甩尾過彎！
  const brake = ai.speed > targetSpeed + 16 && effectiveTurn > 0.22 ? 0.65 : 0;
  const throttle = brake > 0 ? 0 : ai.speed <= targetSpeed + 2.5 ? 1 : 0.45;

  // 5. 街頭甩尾＋主動釋放藍金焰出彎小加速（Mini-Turbo）！
  const wantsEnterDrift =
    !brake &&
    Math.abs(ai.speed) > aiTop * 0.50 &&
    (effectiveTurn > 0.13 || Math.abs(angleDiff) > 0.22) &&
    Math.abs(steer) > 0.25;

  let drift = false;
  if (ai.isDrifting) {
    // 若已集滿一段或二段且前方開始轉直 → 立刻放開甩尾噴出出彎加速！
    const readyTier = diffPreset.driftSkill >= 0.85 ? DRIFT_TIER1_TIME : DRIFT_TIER2_TIME;
    const cornerExiting = nearTurnMax < 0.095 && Math.abs(angleDiff) < 0.19;
    if (cornerExiting && ai.driftCharge >= readyTier) {
      drift = false;
    } else if (Math.abs(ai.speed) > aiTop * 0.36 && (effectiveTurn > 0.09 || Math.abs(angleDiff) > 0.15)) {
      drift = true;
    }
  } else if (wantsEnterDrift && diffPreset.driftSkill >= 0.35) {
    drift = true;
  }

  // 6. 積極直線氮氣噴射（有直道＋氮氣夠就噴！）
  const straightEnough = nearTurnMax < 0.115 && Math.abs(angleDiff) < 0.21;
  const nitroStartMin = diffPreset.nitroThreshold;
  const nitro =
    !brake &&
    !drift &&
    straightEnough &&
    ai.speed > aiTop * 0.45 &&
    (ai.isNitro ? ai.nitro > 12 : ai.nitro >= nitroStartMin);

  // 7. 適度賽場追擊張力（避免落後一圈變無聊；車神難度絕不放水）
  let dynamicSpeedScale = ai.aiSpeedScale;
  if (playerRacer && !playerRacer.finished && !ai.finished) {
    const scoreGap = playerRacer.progressScore - ai.progressScore; // >0 代表玩家領先此電腦
    if (scoreGap > 1.2) {
      // 電腦落後超過 1.2 個檢查點：啟動尾流追擊加速
      const boost = clamp((scoreGap - 1.2) * 0.025, 0, diffPreset.catchupBonus);
      dynamicSpeedScale *= 1 + boost;
    } else if (scoreGap < -2.2 && (difficulty === "easy" || difficulty === "normal")) {
      // 僅在簡單／普通難度、電腦領先太遠時微幅收斂避免完全看不到車尾燈
      const ease = clamp((-scoreGap - 2.2) * 0.015, 0, difficulty === "easy" ? 0.07 : 0.035);
      dynamicSpeedScale *= 1 - ease;
    }
  }

  return {
    input: { throttle, brake, steer, drift, nitro },
    dynamicSpeedScale
  };
}
