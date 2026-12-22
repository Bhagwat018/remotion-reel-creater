import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useWordCue } from "../motion";

export const CounterfeitAlertStamp: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const pulse = 1 + Math.sin(elapsed * 0.2) * 0.02;

  return (
    <div
      data-el="CounterfeitAlertStamp"
      style={{
        position: "absolute",
        top: 816,
        left: 0,
        width: 984,
        height: 188,
        backgroundColor: PALETTE.vermilionSoft,
        borderRadius: 28,
        border: `4px solid ${PALETTE.vermilion}`,
        padding: "24px 40px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        transform: `scale(${spr * pulse})`,
        opacity: spr,
      }}
    >
      <SfxTrigger file="ding.mp3" volume={0.14} />
      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 700, color: PALETTE.vermilion }}>
          SMART STEP #3
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 40, fontWeight: 800, color: PALETTE.ink }}>
          Asli Pehchan Bina Naye Note Mat Lein
        </div>
      </div>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 32, fontWeight: 800, backgroundColor: PALETTE.vermilion, color: PALETTE.card, padding: "12px 24px", borderRadius: 16 }}>
        CHECK!
      </div>
    </div>
  );
};
