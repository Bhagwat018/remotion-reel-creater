import React from "react";
import { FED_PALETTE, FONT_BODY, FONT_DISPLAY } from "../theme";
import { FedSfx, useWordPop } from "../motion";

export const AhaDotPlotSunburst: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordPop(shotStart, triggerFrame, false, 0);
  if (!visible) return null;

  const pulse = 1 + Math.sin(elapsed * 0.25) * 0.03;

  return (
    <div
      data-el="AhaDotPlotSunburst"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 160,
        backgroundColor: FED_PALETTE.bullionBright,
        color: FED_PALETTE.inkDeep,
        borderRadius: 30,
        border: `4px solid ${FED_PALETTE.lineBold}`,
        boxShadow: `10px 10px 0px ${FED_PALETTE.cobalt}`,
        padding: "0 40px",
        transform: `scale(${spr * pulse})`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <FedSfx file="whoosh.mp3" volume={0.14} />

      <div style={{ fontFamily: FONT_DISPLAY, fontSize: 48, fontWeight: 800 }}>
        ⚡ ASLI JHATKA YAHAAN SE!
      </div>
      <div
        style={{
          backgroundColor: FED_PALETTE.cobalt,
          color: FED_PALETTE.cardWhite,
          fontFamily: FONT_BODY,
          fontSize: 25,
          fontWeight: 700,
          padding: "10px 22px",
          borderRadius: 999,
        }}
      >
        DOT PLOT 2027
      </div>
    </div>
  );
};
