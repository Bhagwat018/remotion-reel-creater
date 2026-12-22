import React from "react";
import { FED_PALETTE, FONT_BODY, FONT_DISPLAY } from "../theme";
import { FedSfx, useWordPop } from "../motion";

export const ToneOverRateChip: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, spr } = useWordPop(shotStart, triggerFrame, false, 3);
  if (!visible) return null;

  return (
    <div
      data-el="ToneOverRateChip"
      style={{
        position: "absolute",
        top: 732,
        left: 0,
        width: 984,
        height: 258,
        backgroundColor: FED_PALETTE.cobalt,
        color: FED_PALETTE.cardWhite,
        borderRadius: 32,
        border: `4px solid ${FED_PALETTE.lineBold}`,
        padding: "36px 42px",
        transform: `translateY(${(1 - spr) * 30}px) scale(${spr})`,
        opacity: spr,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 12,
      }}
    >
      <FedSfx file="click.mp3" volume={0.12} />

      <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: FED_PALETTE.bullionBright }}>
        KEY LESSON
      </div>
      <div style={{ fontFamily: FONT_DISPLAY, fontSize: 50, fontWeight: 800, lineHeight: 1.1 }}>
        RATE PAUSE PAR BHI SAKHT TONE = DABAV
      </div>
    </div>
  );
};
