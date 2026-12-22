import React from "react";
import { interpolate } from "remotion";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("GiftNiftyHeroBadge");

export const GiftNiftyHeroBadge: React.FC = () => {
  const { visible, elapsed, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  const y = interpolate(spr, [0, 1], [80, 0]);
  const floatY = Math.sin(elapsed * 0.14) * 6;

  return (
    <div
      data-el="GiftNiftyHeroBadge"
      style={{
        position: "absolute",
        top: 810,
        left: SAFE.left,
        right: SAFE.right,
        backgroundColor: PALETTE.surface,
        border: `4px solid ${PALETTE.jade}`,
        borderRadius: 30,
        padding: "44px 40px",
        boxShadow: "0 16px 36px rgba(5, 150, 105, 0.20)",
        transform: `translateY(${y + floatY}px) scale(${spr})`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.jade }}>
          ACTIVE CONTRACT NOW
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 72, fontWeight: 800, color: PALETTE.ink, lineHeight: 1.08 }}>
          GIFT NIFTY
        </div>
      </div>
      <svg width="100" height="100" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="44" fill={PALETTE.jadeSoft} stroke={PALETTE.jade} strokeWidth="5" />
        <path d="M30 52 L44 66 L72 36" fill="none" stroke={PALETTE.jade} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
};
