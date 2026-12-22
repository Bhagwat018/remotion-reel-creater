import React from "react";
import { FED_PALETTE, FONT_BODY, FONT_DISPLAY } from "../theme";
import { FedSfx, useWordPop } from "../motion";

export const ForwardTickerRibbon: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordPop(shotStart, triggerFrame, false, 2);
  if (!visible) return null;

  const pulse = 1 + Math.sin(elapsed * 0.22) * 0.04;

  return (
    <div
      data-el="ForwardTickerRibbon"
      style={{
        position: "absolute",
        top: 516,
        left: 616,
        width: 368,
        height: 474,
        backgroundColor: FED_PALETTE.bullionSoft,
        borderRadius: 34,
        border: `4px solid ${FED_PALETTE.bullion}`,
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
      <FedSfx file="click.mp3" volume={0.12} />

      <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: FED_PALETTE.bullion }}>
        QUICK SEND
      </div>
      <div style={{ fontFamily: FONT_DISPLAY, fontSize: 74, fontWeight: 800, color: FED_PALETTE.inkDeep }}>
        SHARE
      </div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: FED_PALETTE.inkSlate }}>
        No hype, pure macro math
      </div>
    </div>
  );
};
