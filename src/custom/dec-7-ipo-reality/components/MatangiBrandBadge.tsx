import React from "react";
import { interpolate } from "remotion";
import { SfxHit, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

export const MatangiBrandBadge: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, 225);
  if (!visible) return null;

  const rot = elapsed * 1.4;

  return (
    <div
      data-el="MatangiBrandBadge"
      style={{
        position: "absolute",
        top: SAFE.contentTop,
        left: SAFE.left,
        right: SAFE.right,
        padding: "40px 42px",
        borderRadius: 28,
        backgroundColor: PALETTE.surface,
        border: `3px solid ${PALETTE.borderDark}`,
        boxShadow: "0 12px 30px rgba(18, 23, 42, 0.09)",
        display: "flex",
        alignItems: "center",
        gap: 28,
        transform: `translateX(${interpolate(spr, [0, 1], [-48, 0])}px) scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxHit file="pop.mp3" volume={0.14} />
      <svg width="108" height="108" viewBox="0 0 108 108" style={{ flexShrink: 0, transform: `rotate(${rot}deg)` }}>
        <circle cx="54" cy="54" r="46" fill={PALETTE.ink} />
        <circle cx="54" cy="54" r="36" fill="none" stroke={PALETTE.indigoSoft} strokeWidth="5" strokeDasharray="10 8" />
        <circle cx="54" cy="54" r="22" fill={PALETTE.indigo} />
        <circle cx="54" cy="54" r="10" fill="#FFFFFF" />
      </svg>

      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 700, color: PALETTE.indigo }}>
          IPO #1 • TYRE & RUBBER
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 52, fontWeight: 800, color: PALETTE.ink, lineHeight: 1.1 }}>
          MATANGI RUBBER
        </div>
        <div style={{ marginTop: 8, fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.inkMuted }}>
          Issue Price: ₹172 • Size: ₹125.16 Cr
        </div>
      </div>
    </div>
  );
};
