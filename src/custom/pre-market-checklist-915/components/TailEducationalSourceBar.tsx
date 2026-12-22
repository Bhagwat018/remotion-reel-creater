import React from "react";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_BODY, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("TailEducationalSourceBar");

export const TailEducationalSourceBar: React.FC = () => {
  const { visible, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  return (
    <div
      data-el="TailEducationalSourceBar"
      style={{
        position: "absolute",
        top: 1120,
        left: SAFE.left,
        right: SAFE.right,
        backgroundColor: PALETTE.surfaceWarm,
        border: `3px solid ${PALETTE.borderStrong}`,
        borderRadius: 22,
        padding: "26px 36px",
        transform: `scale(${spr})`,
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      <div style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 700, color: PALETTE.ink }}>
        Sirf educational. SEBI-registered adviser nahi. Investment advice nahi.
      </div>
      <div style={{ marginTop: 4, fontFamily: FONT_BODY, fontSize: 24, fontWeight: 600, color: PALETTE.muted }}>
        Source: NSE India / NSE IX / Zerodha, Dec 2026
      </div>
    </div>
  );
};
