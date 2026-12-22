import React from "react";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("SharePlaneTrajectoryCard");

export const SharePlaneTrajectoryCard: React.FC = () => {
  const { visible, elapsed, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  const glideX = Math.sin(elapsed * 0.2) * 10;
  const glideY = Math.cos(elapsed * 0.2) * 6;
  return (
    <div
      data-el="SharePlaneTrajectoryCard"
      style={{
        position: "absolute",
        top: 366,
        left: SAFE.left,
        right: SAFE.right,
        backgroundColor: PALETTE.surface,
        border: `3px solid ${PALETTE.borderStrong}`,
        borderRadius: 28,
        padding: "44px 40px",
        transform: `scale(${spr})`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.tangerine }}>
          SHARE THIS CHECKLIST
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 58, fontWeight: 800, color: PALETTE.ink, lineHeight: 1.1 }}>
          Apne Dost Ko Bhejiye
        </div>
      </div>
      <svg width="110" height="110" viewBox="0 0 110 110" style={{ transform: `translate(${glideX}px, ${glideY}px)` }}>
        <polygon points="14,54 96,18 68,94 52,62" fill={PALETTE.tangerine} stroke={PALETTE.ink} strokeWidth="4" strokeLinejoin="round" />
      </svg>
    </div>
  );
};
