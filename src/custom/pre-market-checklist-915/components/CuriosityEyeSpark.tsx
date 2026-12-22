import React from "react";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_BODY, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("CuriosityEyeSpark");

export const CuriosityEyeSpark: React.FC = () => {
  const { visible, elapsed, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  const orbit = elapsed * 4;

  return (
    <div
      data-el="CuriosityEyeSpark"
      style={{
        position: "absolute",
        top: 1120,
        right: SAFE.right,
        width: 240,
        backgroundColor: PALETTE.ceruleanSoft,
        border: `3px solid ${PALETTE.borderStrong}`,
        borderRadius: 28,
        padding: "40px 24px",
        transform: `scale(${spr})`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 10,
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      <svg width="84" height="84" viewBox="0 0 84 84">
        <path d="M10 42 Q42 14 74 42 Q42 70 10 42 Z" fill={PALETTE.surface} stroke={PALETTE.cerulean} strokeWidth="4.5" />
        <circle cx="42" cy="42" r="14" fill={PALETTE.cerulean} />
        <circle cx={42 + Math.cos((orbit * Math.PI) / 180) * 5} cy={42 + Math.sin((orbit * Math.PI) / 180) * 5} r="5" fill={PALETTE.surface} />
      </svg>
      <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.ink }}>
        4 SIGNALS
      </div>
    </div>
  );
};
