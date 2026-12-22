import React from "react";
import { interpolate } from "remotion";
import { SfxHit, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

export const NseFlatlineCard: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, 288);
  if (!visible) return null;

  const pulseX = interpolate(elapsed % 45, [0, 45], [80, 860]);

  return (
    <div
      data-el="NseFlatlineCard"
      style={{
        position: "absolute",
        top: SAFE.contentTop,
        left: SAFE.left,
        right: SAFE.right,
        padding: "42px 42px",
        borderRadius: 30,
        backgroundColor: PALETTE.surface,
        border: `3px solid ${PALETTE.borderDark}`,
        boxShadow: "0 12px 32px rgba(18, 23, 42, 0.10)",
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxHit file="switch.wav" volume={0.14} />
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
        <span style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.inkMuted }}>
          DEC 8 • NSE LISTING BELL
        </span>
        <span style={{ fontFamily: FONT_HEADING, fontSize: 30, fontWeight: 800, color: PALETTE.vermilion }}>
          FLAT DEBUT
        </span>
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 28 }}>
        <div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.inkMuted }}>ISSUE PRICE</div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 68, fontWeight: 800, color: PALETTE.ink, fontVariantNumeric: "tabular-nums" }}>
            ₹172
          </div>
        </div>
        <svg width="110" height="44" viewBox="0 0 110 44">
          <line x1="10" y1="22" x2="96" y2="22" stroke={PALETTE.vermilion} strokeWidth="6" strokeLinecap="round" />
          <path d="M 80 10 L 98 22 L 80 34" fill="none" stroke={PALETTE.vermilion} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.vermilion }}>NSE OPEN</div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 68, fontWeight: 800, color: PALETTE.vermilion, fontVariantNumeric: "tabular-nums" }}>
            ₹172
          </div>
        </div>
      </div>

      {/* Flatline SVG trace */}
      <svg width="900" height="90" viewBox="0 0 900 90" style={{ width: "100%", height: 90 }}>
        <rect x="0" y="0" width="900" height="90" rx="18" fill={PALETTE.vermilionSoft} />
        <line x1="36" y1="45" x2="864" y2="45" stroke={PALETTE.vermilion} strokeWidth="5" strokeDasharray="12 10" />
        <circle cx={pulseX} cy="45" r="11" fill={PALETTE.vermilion} />
      </svg>
    </div>
  );
};
