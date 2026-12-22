import React from "react";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("RealMoveVerifiedSeal");

export const RealMoveVerifiedSeal: React.FC = () => {
  const { visible, elapsed, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  const tilt = Math.sin(elapsed * 0.16) * 2;
  return (
    <div
      data-el="RealMoveVerifiedSeal"
      style={{
        position: "absolute",
        top: 1120,
        left: SAFE.left,
        width: 472,
        backgroundColor: PALETTE.jadeSoft,
        border: `3px solid ${PALETTE.jade}`,
        borderRadius: 24,
        padding: "32px 32px",
        transform: `scale(${spr}) rotate(${tilt}deg)`,
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 38, fontWeight: 800, color: PALETTE.jade }}>
        BROAD RALLY ✓
      </div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.ink, marginTop: 6 }}>
        High-Conviction Breadth
      </div>
    </div>
  );
};
