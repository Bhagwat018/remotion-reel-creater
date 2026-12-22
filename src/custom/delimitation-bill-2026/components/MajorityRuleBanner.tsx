import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { fitFontSize, SfxHit, useWordTrigger } from "../motion";

export const MajorityRuleBanner: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const headline = "2/3 Votes Chahiye The";
  const size = fitFontSize(headline, FONT_HEADING, 700, 880, 62, 44);
  const pulse = 1 + Math.sin(elapsed * 0.14) * 0.02;

  return (
    <div
      data-el="MajorityRuleBanner"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 820,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        gap: 24,
        transform: `translateX(${(1 - spr) * -40}px)`,
        opacity: spr,
      }}
    >
      <SfxHit file="whoosh.mp3" volume={0.14} />

      <div
        style={{
          backgroundColor: PALETTE.surface,
          borderRadius: 28,
          border: `4px solid ${PALETTE.civicBlue}`,
          boxShadow: "0 12px 30px rgba(38,83,181,0.14)",
          padding: 40,
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span
            style={{
              fontFamily: FONT_BODY,
              fontSize: 26,
              fontWeight: 700,
              color: PALETTE.surface,
              backgroundColor: PALETTE.civicBlue,
              padding: "8px 20px",
              borderRadius: 999,
            }}
          >
            ARTICLE 368 RULE
          </span>
          <span style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.muted }}>
            SPECIAL MAJORITY
          </span>
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: size, fontWeight: 700, color: PALETTE.ink }}>
          {headline}
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 600, color: PALETTE.muted }}>
          Samvidhan badalne ke liye sadharan bahumat kaafi nahi hota
        </div>
      </div>

      {/* Lower Constitutional Scale Card (fills vertical space until 353 gauge pops in) */}
      <div
        style={{
          flex: 1,
          backgroundColor: PALETTE.civicBlueSoft,
          borderRadius: 30,
          border: `3.5px solid ${PALETTE.civicBlue}`,
          padding: 40,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 28,
          transform: `scale(${pulse})`,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.civicBlue }}>
            PASSING THRESHOLD
          </div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 52, fontWeight: 700, color: PALETTE.ink }}>
            66.7% Support Zaroori
          </div>
        </div>
        <svg width="100" height="100" viewBox="0 0 100 100" style={{ flexShrink: 0 }}>
          <circle cx="50" cy="50" r="42" fill={PALETTE.surface} stroke={PALETTE.civicBlue} strokeWidth="5" />
          <path d="M 50 50 L 50 12 A 38 38 0 1 1 17 69 Z" fill={PALETTE.civicBlue} opacity="0.85" />
          <text x="54" y="58" textAnchor="middle" fontFamily={FONT_HEADING} fontWeight="700" fontSize="24" fill={PALETTE.surface}>
            2/3
          </text>
        </svg>
      </div>
    </div>
  );
};
