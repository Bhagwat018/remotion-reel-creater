import React from "react";
import { SfxHit, getTrigger, useCountUpValue, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("Year2023FlipCalendar");

export const Year2023FlipCalendar: React.FC = () => {
  const { visible, elapsed, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  const yr = useCountUpValue(elapsed, 2020, 2023, 18);
  return (
    <div
      data-el="Year2023FlipCalendar"
      style={{
        position: "absolute",
        top: 362,
        left: SAFE.left,
        right: SAFE.right,
        backgroundColor: PALETTE.surface,
        border: `3px solid ${PALETTE.borderStrong}`,
        borderRadius: 28,
        padding: "36px 40px",
        transform: `scale(${spr})`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.jade }}>
          OFFICIAL TRANSITION
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 88, fontWeight: 800, color: PALETTE.ink, lineHeight: 1.05, fontVariantNumeric: "tabular-nums" }}>
          {yr}
        </div>
      </div>
      <div style={{ backgroundColor: PALETTE.jadeSoft, border: `3px solid ${PALETTE.jade}`, borderRadius: 20, padding: "18px 28px", textAlign: "center" }}>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 34, fontWeight: 800, color: PALETTE.jade }}>JULY 3</div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.ink }}>SHIFTED</div>
      </div>
    </div>
  );
};
