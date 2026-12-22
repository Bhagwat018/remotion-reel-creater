import React from "react";
import { interpolate } from "remotion";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { PALETTE } from "../theme";

const SPEC = getTrigger("TapPointerCursor");

export const TapPointerCursor: React.FC = () => {
  const { visible, elapsed, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  const tapY = interpolate(elapsed, [0, 14, 22], [80, 0, 8], { extrapolateRight: "clamp" });
  return (
    <div
      data-el="TapPointerCursor"
      style={{
        position: "absolute",
        top: 540,
        left: 720,
        transform: `translateY(${tapY}px) scale(${spr})`,
        pointerEvents: "none",
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      <svg width="88" height="88" viewBox="0 0 88 88">
        <polygon points="18,12 70,42 46,50 62,74 50,80 34,56 18,68" fill={PALETTE.surface} stroke={PALETTE.ink} strokeWidth="5" strokeLinejoin="round" />
      </svg>
    </div>
  );
};
