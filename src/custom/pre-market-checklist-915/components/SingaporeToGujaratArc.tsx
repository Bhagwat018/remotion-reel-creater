import React from "react";
import { interpolate } from "remotion";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("SingaporeToGujaratArc");

export const SingaporeToGujaratArc: React.FC = () => {
  const { visible, elapsed, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  const progress = interpolate(elapsed, [0, 24], [0, 1], { extrapolateRight: "clamp" });
  const dashOffset = interpolate(progress, [0, 1], [620, 0]);

  return (
    <div
      data-el="SingaporeToGujaratArc"
      style={{
        position: "absolute",
        top: 660,
        left: SAFE.left,
        right: SAFE.right,
        backgroundColor: PALETTE.surfaceWarm,
        border: `3px solid ${PALETTE.borderStrong}`,
        borderRadius: 28,
        padding: "40px 40px",
        transform: `scale(${spr})`,
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_HEADING, fontSize: 36, fontWeight: 800 }}>
        <span style={{ color: PALETTE.muted }}>SINGAPORE</span>
        <span style={{ color: PALETTE.jade }}>GUJARAT (INDIA)</span>
      </div>
      <svg width="100%" height="200" viewBox="0 0 900 200" style={{ marginTop: 12 }}>
        <path d="M 80 155 Q 450 10 820 155" fill="none" stroke={PALETTE.border} strokeWidth="6" strokeDasharray="12 10" />
        <path
          d="M 80 155 Q 450 10 820 155"
          fill="none"
          stroke={PALETTE.jade}
          strokeWidth="8"
          strokeDasharray="620"
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
        />
        <circle cx="80" cy="155" r="18" fill={PALETTE.berry} stroke={PALETTE.ink} strokeWidth="4" />
        <circle cx="820" cy="155" r="22" fill={PALETTE.jade} stroke={PALETTE.ink} strokeWidth="4" />
      </svg>
      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.muted, textAlign: "center" }}>
        Offshore Nifty futures relocated to GIFT City
      </div>
    </div>
  );
};
