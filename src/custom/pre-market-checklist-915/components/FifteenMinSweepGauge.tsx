import React from "react";
import { SfxHit, getTrigger, useCountUpValue, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("FifteenMinSweepGauge");

export const FifteenMinSweepGauge: React.FC = () => {
  const { visible, elapsed, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  const mins = useCountUpValue(elapsed, 0, 15, 20);
  const bob = Math.sin(elapsed * 0.14) * 6;

  return (
    <div
      data-el="FifteenMinSweepGauge"
      style={{
        position: "absolute",
        top: 860,
        left: SAFE.left,
        right: SAFE.right,
        backgroundColor: PALETTE.amberSoft,
        border: `3px solid ${PALETTE.borderStrong}`,
        borderRadius: 28,
        padding: "44px 40px",
        transform: `scale(${spr}) translateY(${bob}px)`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 700, color: PALETTE.tangerine }}>
          SIRF PRE-OPEN TIME
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 88, fontWeight: 800, color: PALETTE.ink, lineHeight: 1.05, fontVariantNumeric: "tabular-nums" }}>
          {mins} MIN
        </div>
      </div>
      <svg width="140" height="140" viewBox="0 0 140 140">
        <circle cx="70" cy="70" r="56" fill={PALETTE.surface} stroke={PALETTE.border} strokeWidth="12" />
        <circle
          cx="70"
          cy="70"
          r="56"
          fill="none"
          stroke={PALETTE.tangerine}
          strokeWidth="12"
          strokeDasharray="352"
          strokeDashoffset={352 - (mins / 15) * 352}
          strokeLinecap="round"
          transform="rotate(-90 70 70)"
        />
      </svg>
    </div>
  );
};
