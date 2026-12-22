import React from "react";
import { interpolate } from "remotion";
import { SfxHit, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

export const SharePaperJetCard: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, 1047);
  if (!visible) return null;

  const glideX = interpolate(elapsed, [0, 30], [-20, 12], { extrapolateRight: "clamp" });
  const bob = Math.sin(elapsed * 0.2) * 5;

  return (
    <div
      data-el="SharePaperJetCard"
      style={{
        position: "absolute",
        top: SAFE.contentTop,
        left: SAFE.left,
        right: SAFE.right,
        padding: "40px 42px",
        borderRadius: 30,
        backgroundColor: PALETTE.indigo,
        border: `3px solid ${PALETTE.borderDark}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 24,
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxHit file="whoosh.mp3" volume={0.14} />
      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 700, color: PALETTE.indigoSoft }}>
          SHARE REALITY CHECK
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 48, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.12 }}>
          DOST KO BHEJO
        </div>
        <div style={{ marginTop: 8, fontFamily: FONT_BODY, fontSize: 26, fontWeight: 500, color: PALETTE.indigoSoft }}>
          Jo sirf 200x subscription dekhkar IPO bharta hai
        </div>
      </div>

      <svg width="104" height="104" viewBox="0 0 104 104" style={{ flexShrink: 0, transform: `translate(${glideX}px, ${bob}px)` }}>
        <polygon points="12,52 92,16 68,88 48,58" fill="#FFFFFF" stroke={PALETTE.borderDark} strokeWidth="3" strokeLinejoin="round" />
        <line x1="48" y1="58" x2="92" y2="16" stroke={PALETTE.indigo} strokeWidth="3" />
      </svg>
    </div>
  );
};
