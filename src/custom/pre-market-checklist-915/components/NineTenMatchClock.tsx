import React from "react";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("NineTenMatchClock");

export const NineTenMatchClock: React.FC = () => {
  const { visible, elapsed, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  const tick = elapsed * 2.5;
  return (
    <div
      data-el="NineTenMatchClock"
      style={{
        position: "absolute",
        top: 500,
        left: SAFE.left,
        right: SAFE.right,
        backgroundColor: PALETTE.surface,
        border: `3px solid ${PALETTE.borderStrong}`,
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
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.tangerine }}>
          PRE-OPEN MATCHING
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 80, fontWeight: 800, color: PALETTE.ink, lineHeight: 1.05, fontVariantNumeric: "tabular-nums" }}>
          9:10 AM
        </div>
      </div>
      <svg width="96" height="96" viewBox="0 0 96 96">
        <circle cx="48" cy="48" r="42" fill={PALETTE.tangerineSoft} stroke={PALETTE.tangerine} strokeWidth="5" />
        <line x1="48" y1="48" x2="48" y2="20" stroke={PALETTE.ink} strokeWidth="5" strokeLinecap="round" transform={`rotate(${tick} 48 48)`} />
      </svg>
    </div>
  );
};
