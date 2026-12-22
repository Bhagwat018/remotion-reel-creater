import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useWordCue } from "../motion";

export const PreparationGearBadge: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const rot = elapsed * 2.2;

  return (
    <div
      data-el="PreparationGearBadge"
      style={{
        position: "absolute",
        top: 250,
        left: 430,
        width: 554,
        height: 250,
        backgroundColor: PALETTE.ochreSoft,
        borderRadius: 30,
        border: `4px solid ${PALETTE.ochre}`,
        padding: "28px 36px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 20,
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxTrigger file="switch.wav" volume={0.14} />
      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.ochre }}>
          CURRENT STAGE
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 48, fontWeight: 800, color: PALETTE.ink, lineHeight: 1.1 }}>
          Tayari Chalu
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.muted, marginTop: 6 }}>
          Printing & substrate prep
        </div>
      </div>
      <svg width="96" height="96" viewBox="0 0 96 96" style={{ transform: `rotate(${rot}deg)`, flexShrink: 0 }}>
        <circle cx="48" cy="48" r="32" fill={PALETTE.card} stroke={PALETTE.ochre} strokeWidth="10" strokeDasharray="14 8" />
        <circle cx="48" cy="48" r="14" fill={PALETTE.ochre} />
      </svg>
    </div>
  );
};
