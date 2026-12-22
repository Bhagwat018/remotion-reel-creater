import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxCue, useWordTrigger } from "../motion";

export const TimelineMilestoneBar: React.FC<{
  shotStart: number;
  triggerFrame: number;
  shotEndFrame: number;
}> = ({ shotStart, triggerFrame, shotEndFrame }) => {
  const { visible, elapsed, spr, exitOpacity } = useWordTrigger(
    shotStart,
    triggerFrame,
    false,
    shotEndFrame
  );
  if (!visible) return null;

  const pct = interpolate(elapsed, [0, 26], [8, 100], { extrapolateClamp: true });

  return (
    <div
      style={{
        position: "absolute",
        top: 614,
        left: 0,
        width: 984,
        height: 244,
        padding: "30px 44px",
        borderRadius: 32,
        backgroundColor: PALETTE.surfaceElevated,
        border: `3px solid ${PALETTE.borderStrong}`,
        opacity: spr * exitOpacity,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <SfxCue file="pop.mp3" triggerLocalFrame={triggerFrame - shotStart} volume={0.12} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 30, color: PALETTE.ink }}>
          YR 1
        </span>
        <span style={{ fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 30, color: PALETTE.ultramarine }}>
          YR 10
        </span>
        <span style={{ fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 30, color: PALETTE.copper }}>
          YR 20
        </span>
        <span style={{ fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 32, color: PALETTE.jade }}>
          YR 25 ✓
        </span>
      </div>

      <div
        style={{
          width: "100%",
          height: 44,
          borderRadius: 999,
          backgroundColor: PALETTE.surfaceSubtle,
          border: `2px solid ${PALETTE.border}`,
          overflow: "hidden",
          padding: 4,
        }}
      >
        <div
          style={{
            width: `${pct}%`,
            height: "100%",
            borderRadius: 999,
            background: `linear-gradient(90deg, ${PALETTE.ultramarine} 0%, ${PALETTE.copper} 55%, ${PALETTE.jade} 100%)`,
          }}
        />
      </div>

      <div style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 26, color: PALETTE.inkMuted }}>
        300 lagatar mahine (25 × 12)
      </div>
    </div>
  );
};
