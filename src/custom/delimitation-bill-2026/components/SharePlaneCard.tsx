import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxHit, useWordTrigger } from "../motion";

export const SharePlaneCard: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const px = interpolate(elapsed, [0, 35], [-10, 46], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const py = Math.sin(elapsed * 0.16) * 8;

  return (
    <div
      data-el="SharePlaneCard"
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
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxHit file="whoosh.mp3" volume={0.14} />

      <div
        style={{
          backgroundColor: PALETTE.surface,
          borderRadius: 32,
          border: `4px solid ${PALETTE.borderDark}`,
          boxShadow: `10px 10px 0px ${PALETTE.civicBlue}`,
          padding: 40,
          height: 500,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.civicBlue, backgroundColor: PALETTE.civicBlueSoft, padding: "10px 20px", borderRadius: 999 }}>
            SHARE WITH FRIENDS
          </span>
          <span style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.muted }}>
            MUST KNOW
          </span>
        </div>

        <svg width="880" height="220" viewBox="0 0 880 220" style={{ alignSelf: "center" }}>
          <path d="M 60 175 Q 400 40 760 85" fill="none" stroke={PALETTE.civicBlue} strokeWidth="6" strokeDasharray="14 12" />
          <g transform={`translate(${660 + px}, ${52 + py}) rotate(-12)`}>
            <polygon points="0,35 120,0 78,96 52,58" fill={PALETTE.terracotta} stroke={PALETTE.borderDark} strokeWidth="5" strokeLinejoin="round" />
            <line x1="120" y1="0" x2="52" y2="58" stroke={PALETTE.surface} strokeWidth="5" />
          </g>
        </svg>

        <div style={{ fontFamily: FONT_HEADING, fontSize: 54, fontWeight: 700, color: PALETTE.ink }}>
          Us Dost Ko Bhejo!
        </div>
      </div>

      {/* Teaser covered by FriendNewsPingCard */}
      <div
        style={{
          flex: 1,
          backgroundColor: PALETTE.civicBlueSoft,
          borderRadius: 28,
          border: `3.5px solid ${PALETTE.civicBlue}`,
          padding: 40,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 700, color: PALETTE.ink }}>
          Jo Roz Desh Ki News Dekhta Hai
        </div>
      </div>
    </div>
  );
};
