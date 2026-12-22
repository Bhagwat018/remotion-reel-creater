import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useWordCue } from "../motion";

export const WaterDropBounceShield: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const drop1Y = Math.abs(Math.sin(elapsed * 0.22)) * -36;
  const drop2Y = Math.abs(Math.cos(elapsed * 0.19)) * -28;

  return (
    <div
      data-el="WaterDropBounceShield"
      style={{
        position: "absolute",
        top: 250,
        left: 404,
        width: 580,
        height: 542,
        backgroundColor: PALETTE.sapphireSoft,
        borderRadius: 30,
        border: `4px solid ${PALETTE.sapphire}`,
        boxShadow: `10px 10px 0px ${PALETTE.darkBorder}`,
        padding: 40,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxTrigger file="whoosh.mp3" volume={0.14} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 46, fontWeight: 800, color: PALETTE.sapphire }}>
          Paani Bounce!
        </div>
        <span style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 700, backgroundColor: PALETTE.card, color: PALETTE.jade, padding: "8px 18px", borderRadius: 999, border: `2px solid ${PALETTE.jade}` }}>
          HYDROPHOBIC
        </span>
      </div>

      {/* Drawn Hydrophobic Shield + Bouncing Droplets SVG */}
      <svg width="500" height="280" viewBox="0 0 500 280">
        {/* Shield Arc */}
        <path d="M 40 220 Q 250 120 460 220" fill="none" stroke={PALETTE.sapphire} strokeWidth="14" strokeLinecap="round" />
        <rect x="115" y="180" width="270" height="82" rx="18" fill={PALETTE.jadeSoft} stroke={PALETTE.jade} strokeWidth="4" />
        <text x="250" y="232" textAnchor="middle" fill={PALETTE.jade} fontFamily={FONT_HEADING} fontSize="34" fontWeight="800">
          POLYMER NOTE
        </text>
        {/* Bouncing Water Drops */}
        <g transform={`translate(0, ${drop1Y})`}>
          <path d="M 160 55 C 160 55 192 98 192 118 C 192 135 178 148 160 148 C 142 148 128 135 128 118 C 128 98 160 55 160 55 Z" fill={PALETTE.sapphire} stroke={PALETTE.darkBorder} strokeWidth="3.5" />
        </g>
        <g transform={`translate(0, ${drop2Y})`}>
          <path d="M 335 45 C 335 45 362 82 362 98 C 362 113 350 124 335 124 C 320 124 308 113 308 98 C 308 82 335 45 335 45 Z" fill={PALETTE.sapphire} stroke={PALETTE.darkBorder} strokeWidth="3.5" />
        </g>
      </svg>

      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.ink }}>
        Kagaz ki tarah geela hokar galta nahi
      </div>
    </div>
  );
};
