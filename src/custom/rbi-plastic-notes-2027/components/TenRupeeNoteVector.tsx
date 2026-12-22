import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useTickerNumber, useWordCue } from "../motion";

export const TenRupeeNoteVector: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const cr = useTickerNumber(elapsed, 0, 100, 22);
  const floatY = Math.sin(elapsed * 0.14) * 7;

  return (
    <div
      data-el="TenRupeeNoteVector"
      style={{
        position: "absolute",
        top: 250,
        left: 0,
        width: 400,
        height: 542,
        backgroundColor: PALETTE.ochreSoft,
        borderRadius: 30,
        border: `4px solid ${PALETTE.ochre}`,
        boxShadow: `8px 8px 0px ${PALETTE.darkBorder}`,
        padding: "36px 32px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        transform: `scale(${spr}) translateY(${floatY}px)`,
        opacity: spr,
      }}
    >
      <SfxTrigger file="pop.mp3" volume={0.14} />
      <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.ochre }}>
        AADHE NOTES
      </div>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 92, fontWeight: 800, color: PALETTE.ink, lineHeight: 1 }}>
        ₹10
      </div>
      <svg width="330" height="160" viewBox="0 0 330 160">
        <rect x="6" y="6" width="318" height="148" rx="20" fill={PALETTE.card} stroke={PALETTE.ochre} strokeWidth="4" />
        <rect x="22" y="24" width="90" height="112" rx="12" fill={PALETTE.ochreSoft} stroke={PALETTE.ochre} strokeWidth="3" strokeDasharray="6 4" />
        <circle cx="220" cy="80" r="46" fill={PALETTE.ochreSoft} />
        <text x="220" y="96" textAnchor="middle" fill={PALETTE.ochre} fontFamily={FONT_HEADING} fontSize="42" fontWeight="800">₹10</text>
      </svg>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 38, fontWeight: 800, color: PALETTE.ochre, fontVariantNumeric: "tabular-nums" }}>
        {cr} Crore Pieces
      </div>
    </div>
  );
};
