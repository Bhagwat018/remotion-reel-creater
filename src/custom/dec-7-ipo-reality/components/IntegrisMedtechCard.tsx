import React from "react";
import { interpolate } from "remotion";
import { SfxHit, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

export const IntegrisMedtechCard: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, 780);
  if (!visible) return null;

  const dashOff = interpolate(elapsed % 36, [0, 36], [120, 0]);

  return (
    <div
      data-el="IntegrisMedtechCard"
      style={{
        position: "absolute",
        top: SAFE.contentTop,
        left: SAFE.left,
        right: SAFE.right,
        padding: "40px 42px",
        borderRadius: 28,
        backgroundColor: PALETTE.surface,
        border: `3px solid ${PALETTE.borderDark}`,
        boxShadow: "0 12px 28px rgba(18, 23, 42, 0.08)",
        display: "flex",
        alignItems: "center",
        gap: 24,
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxHit file="pop.mp3" volume={0.14} />
      <svg width="104" height="104" viewBox="0 0 104 104" style={{ flexShrink: 0 }}>
        <rect x="6" y="6" width="92" height="92" rx="22" fill={PALETTE.indigoSoft} stroke={PALETTE.indigo} strokeWidth="3" />
        <path
          d="M 16 54 H 34 L 42 32 L 52 74 L 62 42 L 70 54 H 88"
          fill="none"
          stroke={PALETTE.vermilion}
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="120"
          strokeDashoffset={dashOff}
        />
      </svg>
      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 700, color: PALETTE.indigo }}>
          IPO #6 • HEART STENTS & MEDTECH
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 48, fontWeight: 800, color: PALETTE.ink, lineHeight: 1.1 }}>
          INTEGRIS MEDTECH
        </div>
        <div style={{ marginTop: 8, fontFamily: FONT_BODY, fontSize: 27, fontWeight: 600, color: PALETTE.inkMuted }}>
          ₹1,112.6 Cr • 1.97x Subscribed
        </div>
      </div>
    </div>
  );
};
