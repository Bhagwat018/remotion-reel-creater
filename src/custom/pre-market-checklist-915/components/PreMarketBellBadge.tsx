import React from "react";
import { interpolate } from "remotion";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("PreMarketBellBadge");

export const PreMarketBellBadge: React.FC = () => {
  const { visible, elapsed, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  const slideX = interpolate(spr, [0, 1], [120, 0]);
  const ringRot = Math.sin(elapsed * 0.32) * 8;

  return (
    <div
      data-el="PreMarketBellBadge"
      style={{
        position: "absolute",
        top: 364,
        right: SAFE.right,
        width: 318,
        backgroundColor: PALETTE.tangerine,
        border: `3px solid ${PALETTE.borderStrong}`,
        borderRadius: 28,
        padding: "40px 28px",
        boxShadow: "0 14px 32px rgba(234, 88, 12, 0.25)",
        transform: `translateX(${slideX}px) scale(${spr})`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 14,
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      <svg width="84" height="84" viewBox="0 0 84 84" style={{ transform: `rotate(${ringRot}deg)` }}>
        <path d="M42 12 C28 12 20 24 20 38 L16 54 L68 54 L64 38 C64 24 56 12 42 12 Z" fill={PALETTE.surface} stroke={PALETTE.ink} strokeWidth="4" />
        <circle cx="42" cy="62" r="7" fill={PALETTE.amberSoft} stroke={PALETTE.ink} strokeWidth="3.5" />
      </svg>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 32, fontWeight: 800, color: PALETTE.surface, textAlign: "center" }}>
        PRE-OPEN
      </div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.tangerineSoft }}>
        9:00 – 9:15
      </div>
    </div>
  );
};
