import React from "react";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("FearPulseWaveformCard");

export const FearPulseWaveformCard: React.FC = () => {
  const { visible, elapsed, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  const shift = (elapsed * 6) % 120;
  return (
    <div
      data-el="FearPulseWaveformCard"
      style={{
        position: "absolute",
        top: 366,
        left: SAFE.left,
        right: SAFE.right,
        backgroundColor: PALETTE.surface,
        border: `3px solid ${PALETTE.borderStrong}`,
        borderRadius: 28,
        padding: "40px 40px",
        transform: `scale(${spr})`,
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.berry }}>
        MARKET FEAR PULSE
      </div>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 60, fontWeight: 800, color: PALETTE.ink, marginTop: 6 }}>
        Bazaar Ka Darr
      </div>
      <svg width="100%" height="180" viewBox="0 0 880 180" style={{ marginTop: 18 }}>
        <path
          d={`M ${-120 + shift} 90 L ${20 + shift} 90 L ${60 + shift} 25 L ${100 + shift} 155 L ${140 + shift} 45 L ${180 + shift} 125 L ${220 + shift} 90 L ${960 + shift} 90`}
          fill="none"
          stroke={PALETTE.berry}
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
