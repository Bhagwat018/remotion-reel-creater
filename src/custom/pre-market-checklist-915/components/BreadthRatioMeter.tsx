import React from "react";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("BreadthRatioMeter");

export const BreadthRatioMeter: React.FC = () => {
  const { visible, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  return (
    <div
      data-el="BreadthRatioMeter"
      style={{
        position: "absolute",
        top: 1120,
        right: SAFE.right,
        width: 472,
        backgroundColor: PALETTE.surfaceWarm,
        border: `3px solid ${PALETTE.borderStrong}`,
        borderRadius: 24,
        padding: "32px 32px",
        transform: `scale(${spr})`,
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 38, fontWeight: 800, color: PALETTE.ink }}>
        A / D RATIO &gt; 1.0
      </div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.muted, marginTop: 6 }}>
        Bullish Breadth Cue
      </div>
    </div>
  );
};
