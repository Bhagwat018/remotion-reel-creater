import React from "react";
import { FED_PALETTE, FONT_BODY, FONT_DISPLAY } from "../theme";
import { FedSfx, useWordPop } from "../motion";

export const BeatTwoPivotHero: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, spr } = useWordPop(shotStart, triggerFrame, false, 0);
  if (!visible) return null;

  return (
    <div
      data-el="BeatTwoPivotHero"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 450,
        backgroundColor: FED_PALETTE.inkDeep,
        color: FED_PALETTE.cardWhite,
        borderRadius: 34,
        border: `4px solid ${FED_PALETTE.bullionBright}`,
        boxShadow: `10px 10px 0px ${FED_PALETTE.bullion}`,
        padding: 44,
        transform: `scale(${spr})`,
        opacity: spr,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <FedSfx file="switch.wav" volume={0.14} />

      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: FED_PALETTE.bullionBright }}>
        REASON #2 • PLOT TWIST
      </div>

      <div style={{ fontFamily: FONT_DISPLAY, fontSize: 72, fontWeight: 800, lineHeight: 1.05 }}>
        ASLI KHEL RATE MEIN NAHI HAI!
      </div>

      <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 600, color: FED_PALETTE.cobaltSoft }}>
        Sabki nazar 1:00 AM IST par tiki hai
      </div>
    </div>
  );
};
