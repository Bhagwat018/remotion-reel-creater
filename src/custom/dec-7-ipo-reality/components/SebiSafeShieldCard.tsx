import React from "react";
import { SfxHit, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

export const SebiSafeShieldCard: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, spr } = useWordTrigger(shotStart, 1131);
  if (!visible) return null;

  return (
    <div
      data-el="SebiSafeShieldCard"
      style={{
        position: "absolute",
        top: SAFE.contentTop,
        left: SAFE.left,
        right: SAFE.right,
        padding: "42px 42px",
        borderRadius: 30,
        backgroundColor: PALETTE.surface,
        border: `3px solid ${PALETTE.borderDark}`,
        boxShadow: "0 12px 30px rgba(18, 23, 42, 0.08)",
        display: "flex",
        alignItems: "center",
        gap: 28,
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxHit file="pop.mp3" volume={0.14} />
      <svg width="110" height="110" viewBox="0 0 110 110" style={{ flexShrink: 0 }}>
        <path d="M 55 10 L 94 26 V 56 C 94 78 76 92 55 100 C 34 92 16 78 16 56 V 26 Z" fill={PALETTE.indigoSoft} stroke={PALETTE.indigo} strokeWidth="4" />
        <path d="M 38 56 L 50 68 L 74 42" fill="none" stroke={PALETTE.indigo} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 700, color: PALETTE.indigo }}>
          EDUCATIONAL ONLY
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 46, fontWeight: 800, color: PALETTE.ink, lineHeight: 1.12 }}>
          SIRF JANKARI, KOI SALAH NAHI
        </div>
        <div style={{ marginTop: 8, fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.inkMuted }}>
          SEBI-registered adviser nahi • No investment advice
        </div>
      </div>
    </div>
  );
};
