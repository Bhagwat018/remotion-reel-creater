import React from "react";
import { interpolate } from "remotion";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_HEADING, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("MorningWindowRibbon");

export const MorningWindowRibbon: React.FC = () => {
  const { visible, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  const y = interpolate(spr, [0, 1], [-40, 0]);
  return (
    <div
      data-el="MorningWindowRibbon"
      style={{
        position: "absolute",
        top: 358,
        left: SAFE.left,
        right: SAFE.right,
        backgroundColor: PALETTE.tangerine,
        border: `3px solid ${PALETTE.borderStrong}`,
        borderRadius: 24,
        padding: "24px 40px",
        transform: `translateY(${y}px) scale(${spr})`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 42, fontWeight: 800, color: PALETTE.surface }}>
        NSE PRE-OPEN WINDOW
      </div>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 32, fontWeight: 800, color: PALETTE.tangerineSoft }}>
        9:00 – 9:15 AM
      </div>
    </div>
  );
};
