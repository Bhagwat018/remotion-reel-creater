import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxHit, useWordTrigger } from "../motion";

export const SouthAgreementScale: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const tilt = interpolate(elapsed, [0, 24], [-14, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const sway = Math.sin(elapsed * 0.14) * 1.4;

  return (
    <div
      data-el="SouthAgreementScale"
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
          borderRadius: 30,
          border: `4px solid ${PALETTE.borderDark}`,
          boxShadow: `8px 8px 0px ${PALETTE.forest}`,
          padding: 40,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 28,
        }}
      >
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
          <span
            style={{
              alignSelf: "flex-start",
              fontFamily: FONT_BODY,
              fontSize: 26,
              fontWeight: 700,
              color: PALETTE.forest,
              backgroundColor: PALETTE.forestSoft,
              padding: "8px 18px",
              borderRadius: 999,
            }}
          >
            REGIONAL BALANCE
          </span>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 56, fontWeight: 700, color: PALETTE.ink, lineHeight: 1.12 }}>
            South Ki Chinta Door
          </div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.muted }}>
            North aur South ka balance wahi raha
          </div>
        </div>

        <svg width="240" height="220" viewBox="0 0 240 220" style={{ flexShrink: 0 }}>
          <line x1="120" y1="32" x2="120" y2="188" stroke={PALETTE.ink} strokeWidth="10" strokeLinecap="round" />
          <rect x="70" y="180" width="100" height="16" rx="8" fill={PALETTE.ink} />
          <g transform={`rotate(${tilt + sway}, 120, 62)`}>
            <line x1="36" y1="62" x2="204" y2="62" stroke={PALETTE.forest} strokeWidth="10" strokeLinecap="round" />
            <circle cx="36" cy="112" r="28" fill={PALETTE.marigoldSoft} stroke={PALETTE.marigold} strokeWidth="4" />
            <text x="36" y="121" textAnchor="middle" fontFamily={FONT_BODY} fontWeight="700" fontSize="24" fill={PALETTE.ink}>N</text>
            <circle cx="204" cy="112" r="28" fill={PALETTE.forestSoft} stroke={PALETTE.forest} strokeWidth="4" />
            <text x="204" y="121" textAnchor="middle" fontFamily={FONT_BODY} fontWeight="700" fontSize="24" fill={PALETTE.forest}>S</text>
          </g>
        </svg>
      </div>

      {/* Teaser panel held until SouthIndiaNodCard pops */}
      <div
        style={{
          flex: 1,
          backgroundColor: PALETTE.forestSoft,
          borderRadius: 30,
          border: `3.5px solid ${PALETTE.forest}`,
          padding: 40,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontFamily: FONT_HEADING, fontSize: 48, fontWeight: 700, color: PALETTE.ink }}>
          Isliye South Partiyan Maan Gayin
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 54, fontWeight: 700, color: PALETTE.forest }}>
          ✓
        </div>
      </div>
    </div>
  );
};
