import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useWordCue } from "../motion";

export const ClearWindowFeatureLens: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const lensX = Math.sin(elapsed * 0.1) * 26;
  const lensY = Math.cos(elapsed * 0.12) * 18;

  return (
    <div
      data-el="ClearWindowFeatureLens"
      style={{
        position: "absolute",
        top: 0,
        left: 494,
        width: 490,
        height: 792,
        backgroundColor: PALETTE.card,
        borderRadius: 34,
        border: `4px solid ${PALETTE.darkBorder}`,
        boxShadow: `10px 10px 0px ${PALETTE.sapphire}`,
        padding: 40,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxTrigger file="whoosh.mp3" volume={0.14} />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 800, color: PALETTE.ink }}>
        Asli Note Lens
      </div>

      <svg width="410" height="400" viewBox="0 0 410 400">
        <rect x="20" y="90" width="370" height="210" rx="24" fill={PALETTE.jadeSoft} stroke={PALETTE.jade} strokeWidth="4" />
        <rect x="48" y="118" width="110" height="154" rx="14" fill="#FFFFFF" stroke={PALETTE.sapphire} strokeWidth="3" strokeDasharray="7 5" />
        <text x="103" y="202" textAnchor="middle" fill={PALETTE.sapphire} fontFamily={FONT_BODY} fontSize="22" fontWeight="700">CLEAR</text>
        <text x="275" y="210" textAnchor="middle" fill={PALETTE.jade} fontFamily={FONT_HEADING} fontSize="64" fontWeight="800">₹20</text>
        {/* Moving Magnifier */}
        <g transform={`translate(${lensX}, ${lensY})`}>
          <circle cx="150" cy="195" r="76" fill="rgba(30,64,175,0.12)" stroke={PALETTE.sapphire} strokeWidth="8" />
          <line x1="205" y1="250" x2="265" y2="310" stroke={PALETTE.darkBorder} strokeWidth="14" strokeLinecap="round" />
        </g>
      </svg>

      <div style={{ fontFamily: FONT_BODY, fontSize: 27, fontWeight: 600, color: PALETTE.muted }}>
        Transparent window sabse bada security mark hoga
      </div>
    </div>
  );
};
