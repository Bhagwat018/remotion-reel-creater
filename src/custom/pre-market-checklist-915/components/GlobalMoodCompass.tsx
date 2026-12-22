import React from "react";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("GlobalMoodCompass");

export const GlobalMoodCompass: React.FC = () => {
  const { visible, elapsed, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  const rot = elapsed * 2;
  return (
    <div
      data-el="GlobalMoodCompass"
      style={{
        position: "absolute",
        top: 362,
        left: SAFE.left,
        right: SAFE.right,
        backgroundColor: PALETTE.surface,
        border: `3px solid ${PALETTE.borderStrong}`,
        borderRadius: 28,
        padding: "40px 40px",
        transform: `scale(${spr})`,
        display: "flex",
        alignItems: "center",
        gap: 32,
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      <svg width="110" height="110" viewBox="0 0 110 110" style={{ transform: `rotate(${rot}deg)`, flexShrink: 0 }}>
        <circle cx="55" cy="55" r="46" fill={PALETTE.ceruleanSoft} stroke={PALETTE.cerulean} strokeWidth="5" />
        <ellipse cx="55" cy="55" rx="22" ry="46" fill="none" stroke={PALETTE.ink} strokeWidth="3.5" />
        <line x1="9" y1="55" x2="101" y2="55" stroke={PALETTE.ink} strokeWidth="3.5" />
      </svg>
      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.cerulean }}>
          GLOBAL SENTIMENT
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 56, fontWeight: 800, color: PALETTE.ink, lineHeight: 1.1 }}>
          Duniya Ka Mood
        </div>
      </div>
    </div>
  );
};
