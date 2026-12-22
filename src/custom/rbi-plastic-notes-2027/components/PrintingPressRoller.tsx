import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useWordCue } from "../motion";

export const PrintingPressRoller: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const spin = elapsed * 4;

  return (
    <div
      data-el="PrintingPressRoller"
      style={{
        position: "absolute",
        top: 816,
        left: 580,
        width: 404,
        height: 188,
        backgroundColor: PALETTE.card,
        borderRadius: 28,
        border: `4px solid ${PALETTE.darkBorder}`,
        boxShadow: `6px 6px 0px ${PALETTE.sapphire}`,
        padding: "22px 30px",
        display: "flex",
        alignItems: "center",
        gap: 20,
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxTrigger file="page-turn.wav" volume={0.14} />
      <svg width="88" height="88" viewBox="0 0 88 88" style={{ flexShrink: 0 }}>
        <g transform={`rotate(${spin} 44 44)`}>
          <circle cx="44" cy="44" r="36" fill={PALETTE.sapphireSoft} stroke={PALETTE.sapphire} strokeWidth="6" strokeDasharray="16 8" />
          <circle cx="44" cy="44" r="14" fill={PALETTE.sapphire} />
        </g>
      </svg>
      <div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 34, fontWeight: 800, color: PALETTE.ink }}>
          BRBNMPL
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 600, color: PALETTE.muted }}>
          RBI Note Press
        </div>
      </div>
    </div>
  );
};
