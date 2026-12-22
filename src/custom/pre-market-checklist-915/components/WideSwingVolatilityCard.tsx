import React from "react";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("WideSwingVolatilityCard");

export const WideSwingVolatilityCard: React.FC = () => {
  const { visible, elapsed, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  const amp = 22 + Math.sin(elapsed * 0.25) * 14;
  return (
    <div
      data-el="WideSwingVolatilityCard"
      style={{
        position: "absolute",
        top: 620,
        left: SAFE.left,
        right: SAFE.right,
        backgroundColor: PALETTE.surfaceWarm,
        border: `3px solid ${PALETTE.borderStrong}`,
        borderRadius: 28,
        padding: "36px 40px",
        transform: `scale(${spr})`,
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 42, fontWeight: 800, color: PALETTE.ink }}>
        Badi Halchal = Wide Intraday Range
      </div>
      <svg width="100%" height="120" viewBox="0 0 880 120" style={{ marginTop: 14 }}>
        <path
          d={`M 0 60 Q 110 ${60 - amp} 220 60 T 440 60 T 660 60 T 880 60`}
          fill="none"
          stroke={PALETTE.tangerine}
          strokeWidth="6"
        />
      </svg>
      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.muted }}>
        VIX = 15 implies ~0.94% daily Nifty swing
      </div>
    </div>
  );
};
