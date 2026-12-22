import React from "react";
import { SfxHit, getTrigger, useCountUpValue, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("VixFifteenThresholdBar");

export const VixFifteenThresholdBar: React.FC = () => {
  const { visible, elapsed, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  const vix = useCountUpValue(elapsed, 10, 15, 18);
  return (
    <div
      data-el="VixFifteenThresholdBar"
      style={{
        position: "absolute",
        top: 360,
        left: SAFE.left,
        right: SAFE.right,
        backgroundColor: PALETTE.surface,
        border: `3px solid ${PALETTE.borderStrong}`,
        borderRadius: 26,
        padding: "32px 40px",
        transform: `scale(${spr})`,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.berry }}>
          REFERENCE LEVEL
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 80, fontWeight: 800, color: PALETTE.ink, lineHeight: 1.05, fontVariantNumeric: "tabular-nums" }}>
          VIX &gt; {vix}
        </div>
      </div>
      <div style={{ backgroundColor: PALETTE.berrySoft, border: `3px solid ${PALETTE.berry}`, borderRadius: 18, padding: "16px 26px", fontFamily: FONT_HEADING, fontSize: 32, fontWeight: 800, color: PALETTE.berry }}>
        BIG SWINGS
      </div>
    </div>
  );
};
