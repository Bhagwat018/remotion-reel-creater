import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useWordCue } from "../motion";

export const TechWithGenzLockupCard: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const pulse = 1 + Math.sin(elapsed * 0.2) * 0.02;

  return (
    <div
      data-el="TechWithGenzLockupCard"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 792,
        backgroundColor: PALETTE.card,
        borderRadius: 34,
        border: `4px solid ${PALETTE.darkBorder}`,
        boxShadow: `10px 10px 0px ${PALETTE.jade}`,
        padding: 40,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        textAlign: "center",
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxTrigger file="pop.mp3" volume={0.14} />
      <span style={{ backgroundColor: PALETTE.jadeSoft, color: PALETTE.jade, fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, padding: "10px 24px", borderRadius: 999 }}>
        STAY INFORMED • NO HYPE
      </span>
      <div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 70, fontWeight: 800, color: PALETTE.ink, lineHeight: 1.08 }}>
          Tech With GenZ
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 600, color: PALETTE.muted, marginTop: 12 }}>
          Har naye update ka seedha fact-check
        </div>
      </div>
      <div
        style={{
          width: "100%",
          backgroundColor: PALETTE.sapphire,
          color: PALETTE.card,
          borderRadius: 28,
          border: `4px solid ${PALETTE.darkBorder}`,
          padding: "32px 40px",
          fontFamily: FONT_HEADING,
          fontSize: 48,
          fontWeight: 800,
          transform: `scale(${pulse})`,
        }}
      >
        Follow Tech With GenZ
      </div>
    </div>
  );
};
