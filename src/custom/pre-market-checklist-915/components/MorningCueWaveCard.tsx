import React from "react";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_BODY, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("MorningCueWaveCard");

export const MorningCueWaveCard: React.FC = () => {
  const { visible, elapsed, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  const waveShift = Math.sin(elapsed * 0.25) * 12;
  return (
    <div
      data-el="MorningCueWaveCard"
      style={{
        position: "absolute",
        top: 1030,
        left: SAFE.left,
        right: SAFE.right,
        backgroundColor: PALETTE.jadeSoft,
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
      <div style={{ fontFamily: FONT_BODY, fontSize: 32, fontWeight: 700, color: PALETTE.ink }}>
        Almost 3 hrs before 9:15 bell
      </div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.jade, transform: `translateY(${waveShift * 0.4}px)` }}>
        EARLY CUE ✓
      </div>
    </div>
  );
};
