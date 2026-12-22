import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxAt, useWordTrigger } from "../motion";

export const NayaPaisaFlowStrip: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const pulse = 1 + Math.sin(elapsed * 0.2) * 0.015;

  return (
    <div
      data-el="NayaPaisaFlowStrip"
      style={{
        position: "absolute",
        top: 725,
        left: 0,
        width: 984,
        height: 300,
        transform: `scale(${settleScale * pulse})`,
      }}
    >
      <SfxAt shotStart={shotStart} triggerFrame={triggerFrame} file="whoosh.mp3" volume={0.14} />
      <div
        style={{
          backgroundColor: PALETTE.violetSoft,
          border: `3.5px solid ${PALETTE.borderDark}`,
          borderRadius: 28,
          padding: 40,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontFamily: FONT_HEADING, fontSize: 40, fontWeight: 800, color: PALETTE.violet }}>
          Par Ye Naya Paisa Kahan Jayega?
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.ink }}>
          Asli jawaab agle hi second mein...
        </div>
      </div>
    </div>
  );
};
