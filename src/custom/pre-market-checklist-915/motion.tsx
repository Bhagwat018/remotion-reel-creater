import React from "react";
import { Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { measureText } from "@remotion/layout-utils";
import triggerData from "../../../reel-work/pre-market-checklist-915/trigger_map.json";

export interface TriggerSpec {
  component: string;
  shotId: number;
  keyword: string;
  wordIdx: number;
  wordStartFrame: number;
  triggerFrame: number;
  shotStart: number;
  shotEnd: number;
  shotMountedEnd: number;
  visibleFrames: number;
  visibleSec: number;
  position: string;
  enterAnim: string;
  idleAnim: string;
  exitAnim: string;
  sfx: string;
}

const TRIGGERS_MAP = new Map<string, TriggerSpec>(
  (triggerData.triggers as TriggerSpec[]).map((t) => [t.component, t])
);

export function getTrigger(componentName: string): TriggerSpec {
  const found = TRIGGERS_MAP.get(componentName);
  if (!found) {
    throw new Error(`Missing trigger specification for component: ${componentName}`);
  }
  return found;
}

/**
 * Gates visibility by exact triggerFrame so frame at trigger-3 hides the component
 * and frame at trigger+6 renders it with spring overshoot.
 */
export function useWordTrigger(shotStart: number, triggerFrame: number, instantOnFrame0 = false) {
  const localFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalFrame = shotStart + localFrame;
  const elapsed = globalFrame - triggerFrame;
  const visible = elapsed >= 0;

  const spr = !visible
    ? 0
    : instantOnFrame0 && triggerFrame === 0
      ? spring({ frame: elapsed + 5, fps, config: { damping: 12, stiffness: 155 } })
      : spring({ frame: elapsed, fps, config: { damping: 11, stiffness: 170 } });

  const settleScale = !visible
    ? 0
    : instantOnFrame0 && triggerFrame === 0
      ? interpolate(spr, [0, 1], [0.92, 1])
      : spr;

  return {
    visible,
    elapsed,
    localFrame,
    globalFrame,
    spr,
    settleScale,
  };
}

/**
 * Smooth eased counter with tabular-nums stability.
 */
export function useCountUpValue(
  elapsed: number,
  fromVal: number,
  toVal: number,
  durationFrames = 24,
  decimals = 0
) {
  if (elapsed <= 0) return fromVal;
  const raw = interpolate(elapsed, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const eased = 1 - Math.pow(1 - raw, 3);
  const val = fromVal + (toVal - fromVal) * eased;
  return decimals > 0 ? Number(val.toFixed(decimals)) : Math.round(val);
}

/**
 * Auto-fits text inside maxWidth using @remotion/layout-utils measureText without exceeding maxSize.
 */
export function fitFontSize(
  text: string,
  fontFamily: string,
  fontWeight: number | string,
  maxWidth: number,
  maxSize: number,
  minSize = 24
): number {
  let size = maxSize;
  while (size > minSize) {
    try {
      const m = measureText({
        text,
        fontFamily,
        fontWeight: String(fontWeight),
        fontSize: size,
      });
      if (m.width <= maxWidth) return size;
    } catch {
      return size;
    }
    size -= 2;
  }
  return minSize;
}

/**
 * Plays crisp UI sound effect aligned strictly to local trigger offset inside a Sequence.
 */
export const SfxHit: React.FC<{
  file: string;
  shotStart: number;
  triggerFrame: number;
  volume?: number;
}> = ({ file, shotStart, triggerFrame, volume = 0.14 }) => {
  if (!file || file === "none") return null;
  const offset = Math.max(0, triggerFrame - shotStart);
  return (
    <Sequence from={offset} durationInFrames={28}>
      <Audio src={staticFile(`sfx/${file}`)} volume={volume} />
    </Sequence>
  );
};
