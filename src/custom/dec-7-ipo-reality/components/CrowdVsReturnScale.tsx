import React from "react";
import { interpolate } from "remotion";
import { SfxHit, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

export const CrowdVsReturnScale: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, 904);
  if (!visible) return null;

  const tilt = interpolate(elapsed, [0, 22], [0, -9], { extrapolateRight: "clamp" }) + Math.sin(elapsed * 0.16) * 1.5;

  return (
    <div
      data-el="CrowdVsReturnScale"
      style={{
        position: "absolute",
        top: 576,
        left: SAFE.left,
        right: SAFE.right,
        padding: "42px 42px",
        borderRadius: 30,
        backgroundColor: PALETTE.surface,
        border: `3px solid ${PALETTE.borderDark}`,
        boxShadow: "0 12px 30px rgba(18, 23, 42, 0.08)",
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxHit file="whoosh.mp3" volume={0.14} />
      <svg width="900" height="265" viewBox="0 0 900 265" style={{ width: "100%", height: 265 }}>
        {/* Fulcrum */}
        <polygon points="450,102 420,235 480,235" fill={PALETTE.ink} />
        <rect x="380" y="235" width="140" height="16" rx="8" fill={PALETTE.borderDark} />

        {/* Tilting beam */}
        <g transform={`translate(450, 102) rotate(${tilt})`}>
          <line x1="-300" y1="0" x2="300" y2="0" stroke={PALETTE.indigo} strokeWidth="10" strokeLinecap="round" />
          {/* Left pan: 218x Hype */}
          <rect x="-350" y="20" width="230" height="84" rx="18" fill={PALETTE.vermilionSoft} stroke={PALETTE.vermilion} strokeWidth="3" />
          <text x="-235" y="56" textAnchor="middle" fill={PALETTE.vermilion} fontSize="28" fontWeight="800" fontFamily={FONT_HEADING}>218x BHEED</text>
          <text x="-235" y="88" textAnchor="middle" fill={PALETTE.ink} fontSize="24" fontWeight="600" fontFamily={FONT_BODY}>0% Listing</text>

          {/* Right pan: Real Value */}
          <rect x="120" y="20" width="230" height="84" rx="18" fill={PALETTE.jadeSoft} stroke={PALETTE.jade} strokeWidth="3" />
          <text x="235" y="56" textAnchor="middle" fill={PALETTE.jade} fontSize="28" fontWeight="800" fontFamily={FONT_HEADING}>SAHI KEEMAT</text>
          <text x="235" y="88" textAnchor="middle" fill={PALETTE.ink} fontSize="24" fontWeight="600" fontFamily={FONT_BODY}>+24% Listing</text>
        </g>
      </svg>

      <div style={{ marginTop: 12, textAlign: "center", fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.ink }}>
        Subscription sirf demand dikhata hai, listing return nahi
      </div>
    </div>
  );
};
