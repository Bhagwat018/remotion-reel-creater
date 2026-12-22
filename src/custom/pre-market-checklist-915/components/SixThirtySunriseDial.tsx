import React from "react";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("SixThirtySunriseDial");

export const SixThirtySunriseDial: React.FC = () => {
  const { visible, elapsed, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  const spin = elapsed * 1.4;
  return (
    <div
      data-el="SixThirtySunriseDial"
      style={{
        position: "absolute",
        top: 520,
        left: SAFE.left,
        right: SAFE.right,
        backgroundColor: PALETTE.surface,
        border: `3px solid ${PALETTE.borderStrong}`,
        borderRadius: 30,
        padding: "44px 40px",
        transform: `scale(${spr})`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 18,
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      <svg width="200" height="120" viewBox="0 0 200 120">
        <path d="M 20 104 A 80 80 0 0 1 180 104" fill={PALETTE.amberSoft} stroke={PALETTE.tangerine} strokeWidth="6" />
        <g transform={`translate(100 104) rotate(${spin})`}>
          <line x1="0" y1="-92" x2="0" y2="-76" stroke={PALETTE.tangerine} strokeWidth="5" strokeLinecap="round" />
        </g>
        <line x1="12" y1="104" x2="188" y2="104" stroke={PALETTE.ink} strokeWidth="5" strokeLinecap="round" />
      </svg>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 92, fontWeight: 800, color: PALETTE.tangerine, lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>
        6:30 AM
      </div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 700, color: PALETTE.ink }}>
        GIFT Nifty Session 1 Opens (IST)
      </div>
    </div>
  );
};
