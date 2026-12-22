import React from "react";
import { interpolate } from "remotion";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("IndiaVixSpeedometer");

export const IndiaVixSpeedometer: React.FC = () => {
  const { visible, elapsed, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  const angle = interpolate(elapsed, [0, 26], [-75, 22], { extrapolateRight: "clamp" }) + Math.sin(elapsed * 0.25) * 4;

  return (
    <div
      data-el="IndiaVixSpeedometer"
      style={{
        position: "absolute",
        top: 520,
        left: SAFE.left,
        right: SAFE.right,
        backgroundColor: PALETTE.surface,
        border: `3px solid ${PALETTE.borderStrong}`,
        borderRadius: 30,
        padding: "48px 40px",
        transform: `scale(${spr})`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 20,
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      <svg width="420" height="230" viewBox="0 0 420 230">
        <path d="M 40 200 A 170 170 0 0 1 380 200" fill="none" stroke={PALETTE.jadeSoft} strokeWidth="28" strokeLinecap="round" />
        <path d="M 210 30 A 170 170 0 0 1 380 200" fill="none" stroke={PALETTE.berrySoft} strokeWidth="28" strokeLinecap="round" />
        <g transform={`translate(210 200) rotate(${angle})`}>
          <line x1="0" y1="0" x2="0" y2="-135" stroke={PALETTE.ink} strokeWidth="10" strokeLinecap="round" />
        </g>
        <circle cx="210" cy="200" r="18" fill={PALETTE.berry} stroke={PALETTE.ink} strokeWidth="5" />
      </svg>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 64, fontWeight: 800, color: PALETTE.ink }}>
        INDIA VIX METER
      </div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 600, color: PALETTE.muted }}>
        NSE Volatility Index • 30-day expectation
      </div>
    </div>
  );
};
