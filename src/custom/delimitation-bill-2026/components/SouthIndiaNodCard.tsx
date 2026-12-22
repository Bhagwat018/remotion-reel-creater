import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxHit, useWordTrigger } from "../motion";

export const SouthIndiaNodCard: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const checkScale = 1 + Math.sin(elapsed * 0.16) * 0.04;

  return (
    <div
      data-el="SouthIndiaNodCard"
      style={{
        position: "absolute",
        top: 445,
        left: 0,
        width: 984,
        height: 360,
        backgroundColor: PALETTE.surface,
        borderRadius: 30,
        border: `4px solid ${PALETTE.forest}`,
        boxShadow: `8px 8px 0px ${PALETTE.forest}`,
        padding: 40,
        transform: `scale(${spr})`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 32,
      }}
    >
      <SfxHit file="ding.mp3" volume={0.14} />

      {/* Stylized Southern Peninsula Vector Emblem */}
      <svg width="210" height="240" viewBox="0 0 210 240" style={{ flexShrink: 0 }}>
        <path
          d="M 42 36 L 166 24 L 146 112 L 106 210 L 76 200 L 48 112 Z"
          fill={PALETTE.forestSoft}
          stroke={PALETTE.forest}
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <circle cx="104" cy="116" r="34" fill={PALETTE.forest} transform={`scale(${checkScale})`} style={{ transformOrigin: "104px 116px" }} />
        <path d="M 88 116 L 100 128 L 122 104" fill="none" stroke={PALETTE.surface} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.forest }}>
          SOUTH INDIA SUPPORT
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 52, fontWeight: 700, color: PALETTE.ink, lineHeight: 1.12 }}>
          Partiyon Ne Diya Saath
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.muted }}>
          Share surakshit hone par DMK aur YSRCP saath aaye
        </div>
      </div>
    </div>
  );
};
