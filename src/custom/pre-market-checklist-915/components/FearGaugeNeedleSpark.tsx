import React from "react";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("FearGaugeNeedleSpark");

export const FearGaugeNeedleSpark: React.FC = () => {
  const { visible, elapsed, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  const pulse = 1 + Math.sin(elapsed * 0.25) * 0.04;
  return (
    <div
      data-el="FearGaugeNeedleSpark"
      style={{
        position: "absolute",
        top: 840,
        left: SAFE.left,
        right: SAFE.right,
        backgroundColor: PALETTE.berrySoft,
        border: `3px solid ${PALETTE.berry}`,
        borderRadius: 26,
        padding: "36px 40px",
        transform: `scale(${spr * pulse})`,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      <div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 42, fontWeight: 800, color: PALETTE.berry }}>
          OPTIONS PRICING
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.ink }}>
          Measures expected Nifty swings
        </div>
      </div>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 48, fontWeight: 800, color: PALETTE.berry }}>
        ±SWING
      </div>
    </div>
  );
};
