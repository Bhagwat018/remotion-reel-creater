import React from "react";
import { FED_PALETTE, FONT_BODY, FONT_DISPLAY } from "../theme";
import { FedSfx, useWordPop } from "../motion";

export const VolatilityAlertChip: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordPop(shotStart, triggerFrame, false, 3);
  if (!visible) return null;

  const spin = (elapsed * 4.5) % 360;
  const pulse = 1 + Math.sin(elapsed * 0.22) * 0.04;

  return (
    <div
      data-el="VolatilityAlertChip"
      style={{
        position: "absolute",
        top: 556,
        left: 636,
        width: 348,
        height: 434,
        backgroundColor: FED_PALETTE.rubySoft,
        borderRadius: 34,
        border: `4px solid ${FED_PALETTE.ruby}`,
        boxShadow: `8px 8px 0px ${FED_PALETTE.lineBold}`,
        padding: 40,
        transform: `scale(${spr * pulse})`,
        opacity: spr,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        textAlign: "center",
      }}
    >
      <FedSfx file="ding.mp3" volume={0.14} />

      <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: FED_PALETTE.ruby }}>
        WATCH WINDOW
      </div>

      <svg width="144" height="144" viewBox="0 0 144 144" style={{ transform: `rotate(${spin}deg)` }}>
        <circle cx="72" cy="72" r="58" fill="none" stroke={FED_PALETTE.ruby} strokeWidth="8" strokeDasharray="24 14" />
        <circle cx="72" cy="72" r="34" fill={FED_PALETTE.ruby} />
        <text x="72" y="83" textAnchor="middle" fill={FED_PALETTE.cardWhite} fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="800">
          FED
        </text>
      </svg>

      <div>
        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 48, fontWeight: 800, color: FED_PALETTE.inkDeep }}>
          2:00 PM
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: FED_PALETTE.inkSlate }}>
          ET • 12:30 IST
        </div>
      </div>
    </div>
  );
};
