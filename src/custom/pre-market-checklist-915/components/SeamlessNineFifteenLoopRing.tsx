import React from "react";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("SeamlessNineFifteenLoopRing");

export const SeamlessNineFifteenLoopRing: React.FC = () => {
  const { visible, elapsed, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  const spin = elapsed * 4;
  return (
    <div
      data-el="SeamlessNineFifteenLoopRing"
      style={{
        position: "absolute",
        top: 720,
        left: SAFE.left,
        right: SAFE.right,
        backgroundColor: PALETTE.surface,
        border: `3px solid ${PALETTE.borderStrong}`,
        borderRadius: 28,
        padding: "40px 40px",
        transform: `scale(${spr})`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.cerulean }}>
          NEXT MORNING AT
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 84, fontWeight: 800, color: PALETTE.ink, lineHeight: 1.05, fontVariantNumeric: "tabular-nums" }}>
          9:15 AM
        </div>
      </div>
      <svg width="100" height="100" viewBox="0 0 100 100" style={{ transform: `rotate(${spin}deg)` }}>
        <circle cx="50" cy="50" r="40" fill="none" stroke={PALETTE.tangerine} strokeWidth="8" strokeDasharray="190 60" strokeLinecap="round" />
      </svg>
    </div>
  );
};
