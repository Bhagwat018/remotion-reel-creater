import React from "react";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_BODY, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("MoodRadarPulseChip");

export const MoodRadarPulseChip: React.FC = () => {
  const { visible, elapsed, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  const rot = elapsed * 5;
  return (
    <div
      data-el="MoodRadarPulseChip"
      style={{
        position: "absolute",
        top: 1180,
        left: SAFE.left,
        right: SAFE.right,
        backgroundColor: PALETTE.cerulean,
        border: `3px solid ${PALETTE.borderStrong}`,
        borderRadius: 24,
        padding: "28px 40px",
        transform: `scale(${spr})`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      <div style={{ fontFamily: FONT_BODY, fontSize: 32, fontWeight: 700, color: PALETTE.surface }}>
        Poora market mood ek saath
      </div>
      <svg width="64" height="64" viewBox="0 0 64 64" style={{ transform: `rotate(${rot}deg)` }}>
        <circle cx="32" cy="32" r="24" fill="none" stroke={PALETTE.surface} strokeWidth="4" strokeDasharray="12 8" />
        <circle cx="32" cy="32" r="8" fill={PALETTE.amberSoft} />
      </svg>
    </div>
  );
};
