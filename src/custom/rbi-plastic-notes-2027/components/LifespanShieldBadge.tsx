import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useWordCue } from "../motion";

export const LifespanShieldBadge: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const pulse = 1 + Math.sin(elapsed * 0.2) * 0.02;

  return (
    <div
      data-el="LifespanShieldBadge"
      style={{
        position: "absolute",
        top: 816,
        left: 494,
        width: 490,
        height: 188,
        backgroundColor: PALETTE.sapphire,
        color: PALETTE.card,
        borderRadius: 28,
        border: `4px solid ${PALETTE.darkBorder}`,
        padding: "24px 32px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        transform: `scale(${spr * pulse})`,
        opacity: spr,
      }}
    >
      <SfxTrigger file="pop.mp3" volume={0.14} />
      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 600, color: PALETTE.sapphireSoft }}>
          GLOBAL AVERAGE
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 36, fontWeight: 800 }}>
          2.5–4X Longer Life
        </div>
      </div>
      <svg width="64" height="64" viewBox="0 0 64 64">
        <path d="M32 6 L56 16 V34 C56 48 44 56 32 60 C20 56 8 48 8 34 V16 Z" fill={PALETTE.jade} stroke={PALETTE.card} strokeWidth="3.5" />
        <path d="M22 33 L29 40 L43 24" fill="none" stroke={PALETTE.card} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
};
