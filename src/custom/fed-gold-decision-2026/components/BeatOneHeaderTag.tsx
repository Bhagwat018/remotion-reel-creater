import React from "react";
import { FED_PALETTE, FONT_BODY, FONT_DISPLAY } from "../theme";
import { FedSfx, useWordPop } from "../motion";

export const BeatOneHeaderTag: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordPop(shotStart, triggerFrame, false, 0);
  if (!visible) return null;

  const pulse = 1 + Math.sin(elapsed * 0.2) * 0.04;

  return (
    <div
      data-el="BeatOneHeaderTag"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 128,
        backgroundColor: FED_PALETTE.cobalt,
        color: FED_PALETTE.cardWhite,
        borderRadius: 28,
        border: `4px solid ${FED_PALETTE.lineBold}`,
        padding: "0 40px",
        transform: `scale(${spr})`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <FedSfx file="pop.mp3" volume={0.13} />

      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: "50%",
            backgroundColor: FED_PALETTE.bullionBright,
            color: FED_PALETTE.inkDeep,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: FONT_DISPLAY,
            fontSize: 34,
            fontWeight: 800,
          }}
        >
          1
        </div>
        <span style={{ fontFamily: FONT_DISPLAY, fontSize: 42, fontWeight: 800 }}>
          PEHLA REASON: MEHANGAI
        </span>
      </div>

      <span
        style={{
          backgroundColor: FED_PALETTE.ruby,
          color: FED_PALETTE.cardWhite,
          fontFamily: FONT_BODY,
          fontSize: 25,
          fontWeight: 700,
          padding: "8px 20px",
          borderRadius: 999,
          transform: `scale(${pulse})`,
        }}
      >
        HIGH HEAT
      </span>
    </div>
  );
};
