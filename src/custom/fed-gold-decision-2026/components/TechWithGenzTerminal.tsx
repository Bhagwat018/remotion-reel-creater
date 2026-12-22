import React from "react";
import { FED_PALETTE, FONT_BODY, FONT_DISPLAY } from "../theme";
import { FedSfx, useWordPop } from "../motion";

export const TechWithGenzTerminal: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordPop(shotStart, triggerFrame, false, 0);
  if (!visible) return null;

  const pulse = 1 + Math.sin(elapsed * 0.2) * 0.03;

  return (
    <div
      data-el="TechWithGenzTerminal"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 450,
        backgroundColor: FED_PALETTE.cobalt,
        color: FED_PALETTE.cardWhite,
        borderRadius: 34,
        border: `4px solid ${FED_PALETTE.lineBold}`,
        boxShadow: `10px 10px 0px ${FED_PALETTE.bullionBright}`,
        padding: 42,
        transform: `scale(${spr * pulse})`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 24,
      }}
    >
      <FedSfx file="ding.mp3" volume={0.15} />

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <span style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: FED_PALETTE.bullionBright }}>
          DAILY MACRO & FINANCE EXPLAINERS
        </span>
        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 58, fontWeight: 800, lineHeight: 1.06 }}>
          Follow Tech With GenZ
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: FED_PALETTE.cobaltSoft }}>
          Har bade market event ki seedhi samajh
        </div>
      </div>

      <div
        style={{
          backgroundColor: FED_PALETTE.bullionBright,
          color: FED_PALETTE.inkDeep,
          border: `4px solid ${FED_PALETTE.lineBold}`,
          borderRadius: 999,
          padding: "20px 32px",
          fontFamily: FONT_DISPLAY,
          fontSize: 34,
          fontWeight: 800,
          flexShrink: 0,
        }}
      >
        FOLLOW +
      </div>
    </div>
  );
};
