import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useWordCue } from "../motion";

export const MissingQuestionOrb: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const pulse = 1 + Math.sin(elapsed * 0.22) * 0.04;

  return (
    <div
      data-el="MissingQuestionOrb"
      style={{
        position: "absolute",
        top: 816,
        left: 0,
        width: 480,
        height: 188,
        backgroundColor: PALETTE.vermilionSoft,
        borderRadius: 28,
        border: `4px solid ${PALETTE.vermilion}`,
        padding: "24px 32px",
        display: "flex",
        alignItems: "center",
        gap: 22,
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxTrigger file="ding.mp3" volume={0.14} />
      <div
        style={{
          width: 96,
          height: 96,
          borderRadius: "50%",
          backgroundColor: PALETTE.vermilion,
          color: PALETTE.card,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: FONT_HEADING,
          fontSize: 58,
          fontWeight: 800,
          flexShrink: 0,
          transform: `scale(${pulse})`,
        }}
      >
        ?
      </div>
      <div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 36, fontWeight: 800, color: PALETTE.vermilion }}>
          Bazaar Mein?
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.ink }}>
          Abhi launch nahi hue!
        </div>
      </div>
    </div>
  );
};
