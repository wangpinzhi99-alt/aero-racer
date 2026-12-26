import { GAME_CONFIG } from "./config";
import { DIFFICULTY_PRESETS, SPEED_PRESETS } from "./data";
import { findNearestTrackInfo } from "./physics";
import type { DifficultyId, Racer, RacerInput, SpeedPresetId, TrackData } from "./types";
import { clamp, lerpAngle, normalizeAngle } from "./utils";

export function computeAiInput(
  track: TrackData,
  ai: Racer,
  dt: number,
  difficulty: DifficultyId,
  speedPreset: SpeedPresetId
): RacerInput {
  const info = findNearestTrackInfo(track, ai.x, ai.z, ai.lastTrackIdx);
  ai.lastTrackIdx = info.idx;

  ai.aiLaneTimer += dt;
  const desiredLane = clamp(
    ai.aiBaseLane + Math.sin(ai.aiLaneTimer * ai.aiLaneFreq + ai.hoverPhase) * 2.5,
    -11.0,
    11.0
  );

  const sPreset = SPEED_PRESETS[speedPreset] ?? SPEED_PRESETS.standard;
  const refMax = GAME_CONFIG.maxSpeed * sPreset.speedMult;
  const n = track.samples.length;
  const lookAheadSteps = Math.round(clamp(7 + (Math.abs(ai.speed) / (refMax || 1)) * 8, 7, 15));
  const targetSample = track.samples[(info.idx + lookAheadSteps) % n];
  const tx = targetSample.pos.x + targetSample.right.x * desiredLane;
  const tz = targetSample.pos.z + targetSample.right.z * desiredLane;

  const toTargetYaw = Math.atan2(-(tx - ai.x), -(tz - ai.z));
  const refHeading = Math.abs(ai.speed) > 8 ? lerpAngle(ai.yaw, ai.velYaw, 0.5) : ai.yaw;
  const angleDiff = normalizeAngle(toTargetYaw - refHeading);

  let maxUpcomingTurn = 0;
  for (let k = 8; k <= 24; k += 2) {
    const s = track.samples[(info.idx + k) % n];
    if (s.turnAngle > maxUpcomingTurn) maxUpcomingTurn = s.turnAngle;
  }

  const diffPreset = DIFFICULTY_PRESETS[difficulty] ?? DIFFICULTY_PRESETS.normal;
  const aiTop = refMax * ai.vehicleDef.speedMult * ai.aiSpeedScale;
  let targetSpeed = aiTop;

  if (maxUpcomingTurn > 0.19) {
    targetSpeed = aiTop * (0.64 * diffPreset.cornerFactor);
  } else if (maxUpcomingTurn > 0.11) {
    targetSpeed = aiTop * (0.85 * diffPreset.cornerFactor);
  }
  if (Math.abs(angleDiff) > 0.52) {
    targetSpeed = Math.min(targetSpeed, aiTop * 0.68);
  }

  const steer = clamp(angleDiff * 2.4, -1, 1);
  const throttle = ai.speed <= targetSpeed + 0.5;
  const brake = ai.speed > targetSpeed + 12;
  const drift = !brake && Math.abs(angleDiff) > 0.24 && ai.speed > aiTop * 0.56;
  const nitro =
    difficulty !== "easy" &&
    !drift &&
    !brake &&
    maxUpcomingTurn < 0.08 &&
    Math.abs(angleDiff) < 0.14 &&
    (ai.isNitro ? ai.nitro > 35 : ai.nitro > 82);

  return { throttle, brake, steer, drift, nitro };
}
