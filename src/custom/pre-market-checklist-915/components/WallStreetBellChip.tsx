import React from "react";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_BODY, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("WallStreetBellChip");

export const WallStreetBellChip: React.FC = () => {
  const { visible, elapsed, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  const pulse = 0.8 + Math.sin(elapsed * 0.25) * 0.2;
  return (
    <div
      data-el="WallStreetBellChip"
      style={{
        position: "absolute",
        top: 1200,
        left: SAFE.left,
        right: SAFE.right,
        backgroundColor: PALETTE.ceruleanSoft,
        border: `3px solid ${PALETTE.borderStrong}`,
        borderRadius: 24,
        padding: "28px 40px",
        transform: `scale(${spr})`,
        display: "flex",
        alignItems: "center",
        gap: 20,
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      <div style={{ width: 24, height: 24, borderRadius: "50%", backgroundColor: PALETTE.jade, opacity: pulse }} />
      <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 700, color: PALETTE.ink }}>
        US close → India morning cue
      </div>
    </div>
  );
};
