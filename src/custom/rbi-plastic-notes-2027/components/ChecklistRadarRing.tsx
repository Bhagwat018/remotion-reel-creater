import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useWordCue } from "../motion";

export const ChecklistRadarRing: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const rot = elapsed * 3.2;

  return (
    <div
      data-el="ChecklistRadarRing"
      style={{
        position: "absolute",
        top: 816,
        left: 0,
        width: 984,
        height: 188,
        backgroundColor: PALETTE.ochreSoft,
        borderRadius: 28,
        border: `4px solid ${PALETTE.ochre}`,
        padding: "24px 40px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxTrigger file="click.mp3" volume={0.14} />
      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 700, color: PALETTE.ochre }}>
          AAKHRI HISSA • MUST WATCH
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 38, fontWeight: 800, color: PALETTE.ink }}>
          Ek-Ek Niyam Dhyan Se Samjhein
        </div>
      </div>
      <svg width="88" height="88" viewBox="0 0 88 88">
        <circle cx="44" cy="44" r="36" fill={PALETTE.card} stroke={PALETTE.ochre} strokeWidth="4" />
        <line x1="44" y1="44" x2="44" y2="12" stroke={PALETTE.vermilion} strokeWidth="5" strokeLinecap="round" transform={`rotate(${rot} 44 44)`} />
        <circle cx="44" cy="44" r="7" fill={PALETTE.ochre} />
      </svg>
    </div>
  );
};
