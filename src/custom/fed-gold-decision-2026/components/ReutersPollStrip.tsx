import React from "react";
import { FED_PALETTE, FONT_BODY, FONT_DISPLAY } from "../theme";
import { FedSfx, useWordPop } from "../motion";

export const ReutersPollStrip: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, spr } = useWordPop(shotStart, triggerFrame, false, 3);
  if (!visible) return null;

  return (
    <div
      data-el="ReutersPollStrip"
      style={{
        position: "absolute",
        top: 794,
        left: 0,
        width: 984,
        height: 196,
        backgroundColor: FED_PALETTE.cardWhite,
        borderRadius: 28,
        border: `4px solid ${FED_PALETTE.lineBold}`,
        padding: "28px 40px",
        transform: `translateY(${(1 - spr) * 32}px) scale(${spr})`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <FedSfx file="click.mp3" volume={0.12} />

      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 700, color: FED_PALETTE.cobalt }}>
          REUTERS ECONOMIST SURVEY
        </div>
        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 46, fontWeight: 800, color: FED_PALETTE.inkDeep }}>
          93 / 93 ECONOMISTS
        </div>
      </div>

      <div
        style={{
          backgroundColor: FED_PALETTE.mintSoft,
          color: FED_PALETTE.mint,
          border: `3px solid ${FED_PALETTE.mint}`,
          borderRadius: 18,
          padding: "14px 26px",
          fontFamily: FONT_DISPLAY,
          fontSize: 36,
          fontWeight: 800,
        }}
      >
        100% FOR +25 BPS
      </div>
    </div>
  );
};
