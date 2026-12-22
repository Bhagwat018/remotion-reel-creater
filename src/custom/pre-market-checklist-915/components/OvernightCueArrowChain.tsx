import React from "react";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("OvernightCueArrowChain");

export const OvernightCueArrowChain: React.FC = () => {
  const { visible, elapsed, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  const shift = (elapsed * 3) % 24;
  return (
    <div
      data-el="OvernightCueArrowChain"
      style={{
        position: "absolute",
        top: 1020,
        left: SAFE.left,
        right: SAFE.right,
        backgroundColor: PALETTE.ceruleanSoft,
        border: `3px solid ${PALETTE.borderStrong}`,
        borderRadius: 26,
        padding: "36px 40px",
        transform: `scale(${spr})`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 34, fontWeight: 800, color: PALETTE.ink }}>
        US CLOSE
      </div>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 42, fontWeight: 800, color: PALETTE.cerulean, transform: `translateX(${shift * 0.4}px)` }}>
        → → →
      </div>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 34, fontWeight: 800, color: PALETTE.jade }}>
        INDIA OPEN
      </div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.muted }}>
        GAP BIAS
      </div>
    </div>
  );
};
