import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useWordCue } from "../motion";

export const RbiGovernorPodiumCard: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const ringRot = elapsed * 1.4;

  return (
    <div
      data-el="RbiGovernorPodiumCard"
      style={{
        position: "absolute",
        top: 0,
        left: 454,
        width: 530,
        height: 792,
        backgroundColor: PALETTE.cardAlt,
        borderRadius: 34,
        border: `4px solid ${PALETTE.darkBorder}`,
        boxShadow: `10px 10px 0px ${PALETTE.ochre}`,
        padding: 40,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxTrigger file="pop.mp3" volume={0.14} />

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span
          style={{
            backgroundColor: PALETTE.ochreSoft,
            color: PALETTE.ochre,
            border: `2.5px solid ${PALETTE.ochre}`,
            borderRadius: 999,
            padding: "8px 20px",
            fontFamily: FONT_BODY,
            fontSize: 25,
            fontWeight: 700,
          }}
        >
          OFFICIAL SOURCE
        </span>
        <svg width="92" height="92" viewBox="0 0 92 92" style={{ transform: `rotate(${ringRot}deg)` }}>
          <circle cx="46" cy="46" r="40" fill={PALETTE.sapphireSoft} stroke={PALETTE.sapphire} strokeWidth="4" strokeDasharray="10 6" />
          <circle cx="46" cy="46" r="22" fill={PALETTE.sapphire} />
        </svg>
      </div>

      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.sapphire }}>
          RESERVE BANK OF INDIA
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 60, fontWeight: 800, color: PALETTE.ink, lineHeight: 1.08, marginTop: 10 }}>
          RBI Governor
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 34, fontWeight: 700, color: PALETTE.muted, marginTop: 10 }}>
          Sanjay Malhotra
        </div>
      </div>

      {/* Drawn Podium + Microphone Vector */}
      <svg width="450" height="170" viewBox="0 0 450 170">
        <rect x="20" y="95" width="410" height="68" rx="18" fill={PALETTE.sapphire} stroke={PALETTE.darkBorder} strokeWidth="4" />
        <text x="225" y="139" textAnchor="middle" fill={PALETTE.card} fontFamily={FONT_HEADING} fontSize="30" fontWeight="800">
          OFFICIAL BRIEFING
        </text>
        <path d="M 185 95 L 185 45 L 205 26" fill="none" stroke={PALETTE.darkBorder} strokeWidth="6" strokeLinecap="round" />
        <ellipse cx="212" cy="24" rx="14" ry="10" fill={PALETTE.vermilion} stroke={PALETTE.darkBorder} strokeWidth="3" />
        <path d="M 265 95 L 265 45 L 245 26" fill="none" stroke={PALETTE.darkBorder} strokeWidth="6" strokeLinecap="round" />
        <ellipse cx="238" cy="24" rx="14" ry="10" fill={PALETTE.vermilion} stroke={PALETTE.darkBorder} strokeWidth="3" />
      </svg>
    </div>
  );
};
