import React from "react";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("HeavyweightTrapCrossCard");

export const HeavyweightTrapCrossCard: React.FC = () => {
  const { visible, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  return (
    <div
      data-el="HeavyweightTrapCrossCard"
      style={{
        position: "absolute",
        top: 365,
        left: SAFE.left,
        right: SAFE.right,
        backgroundColor: PALETTE.berrySoft,
        border: `3px solid ${PALETTE.berry}`,
        borderRadius: 26,
        padding: "32px 40px",
        transform: `scale(${spr})`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.berry }}>
          SIRF BADE SHARES MAT DEKHO
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 52, fontWeight: 800, color: PALETTE.ink }}>
          3-4 Giants ≠ Full Market
        </div>
      </div>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 56, fontWeight: 800, color: PALETTE.berry }}>
        ✕
      </div>
    </div>
  );
};
