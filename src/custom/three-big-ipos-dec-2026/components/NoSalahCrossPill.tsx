import React from "react";
import { FONT_HEADING, PALETTE } from "../theme";
import { SfxAt, useWordTrigger } from "../motion";

export const NoSalahCrossPill: React.FC<{ shotStart: number; triggerFrame: number }> = ({ shotStart, triggerFrame }) => {
  const { visible, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  return (
    <div data-el="NoSalahCrossPill" style={{ position: "absolute", top: 460, left: 0, width: 984, height: 260, transform: `scale(${settleScale})` }}>
      <SfxAt shotStart={shotStart} triggerFrame={triggerFrame} file="switch.wav" volume={0.12} />
      <div style={{ backgroundColor: PALETTE.violetSoft, border: `4px solid ${PALETTE.borderDark}`, borderRadius: 28, padding: 40, height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 800, color: PALETTE.violet }}>Koi Investment Salah Nahi</div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 48, fontWeight: 800, color: PALETTE.vermilion }}>✕</div>
      </div>
    </div>
  );
};
