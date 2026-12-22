import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useWordCue } from "../motion";

export const ShrinkAlertCallout: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const pulse = 1 + Math.sin(elapsed * 0.24) * 0.02;

  return (
    <div
      data-el="ShrinkAlertCallout"
      style={{
        position: "absolute",
        top: 816,
        left: 0,
        width: 984,
        height: 188,
        backgroundColor: PALETTE.vermilion,
        color: PALETTE.card,
        borderRadius: 28,
        border: `4px solid ${PALETTE.darkBorder}`,
        padding: "24px 40px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        transform: `scale(${spr * pulse})`,
        opacity: spr,
      }}
    >
      <SfxTrigger file="pop.mp3" volume={0.14} />
      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 700, color: PALETTE.vermilionSoft }}>
          MACHINE REJECTION RISK
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 38, fontWeight: 800 }}>
          Sikuda Hua Note ATM & Machine Nahi Legi
        </div>
      </div>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 34, fontWeight: 800, backgroundColor: PALETTE.card, color: PALETTE.vermilion, padding: "12px 24px", borderRadius: 16 }}>
        CARE!
      </div>
    </div>
  );
};
