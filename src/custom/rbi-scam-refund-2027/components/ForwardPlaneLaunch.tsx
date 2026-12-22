import React from "react";
import { interpolate } from "remotion";
import { Trail } from "@remotion/motion-blur";
import { FONT_HEADING, PALETTE } from "../theme";
import { ScheduledSfx, useWordTrigger } from "../motion";

export const ForwardPlaneLaunch: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 1035,
  triggerFrame = 1035,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const x = interpolate(elapsed, [0, 30], [-80, 740], { extrapolateRight: "clamp" });
  const y = interpolate(elapsed, [0, 30], [70, -25], { extrapolateRight: "clamp" });

  return (
    <div
      data-el="ForwardPlaneLaunch"
      style={{
        position: "absolute",
        top: 376,
        left: 0,
        right: 0,
        height: 220,
        backgroundColor: PALETTE.bgPeriwinkle,
        border: `4px solid ${PALETTE.borderDark}`,
        borderRadius: 28,
        padding: 40,
        boxSizing: "border-box",
        overflow: "hidden",
        opacity: spr,
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="whoosh.mp3" />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 800, color: PALETTE.ink }}>
        Ye Video Share Karo!
      </div>
      <div style={{ position: "absolute", top: 68, left: 40 }}>
        <Trail layers={4} lagInFrames={1.2} trailOpacity={0.35}>
          <div style={{ transform: `translate(${x}px, ${y}px)` }}>
            <svg width={96} height={74} viewBox="0 0 96 74">
              <polygon points="4,36 92,8 60,68 44,44" fill={PALETTE.cerulean} stroke={PALETTE.borderDark} strokeWidth={4} />
              <line x1="44" y1="44" x2="92" y2="8" stroke="#FFFFFF" strokeWidth={3} />
            </svg>
          </div>
        </Trail>
      </div>
    </div>
  );
};
