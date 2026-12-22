import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxAt, useWordTrigger } from "../motion";

export const Atomberg68ExitHeader: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  return (
    <div data-el="Atomberg68ExitHeader" style={{ position: "absolute", top: 0, left: 0, width: 984, height: 160, transform: `scale(${settleScale})` }}>
      <SfxAt shotStart={shotStart} triggerFrame={triggerFrame} file="pop.mp3" volume={0.14} />
      <div style={{ backgroundColor: PALETTE.vermilion, color: PALETTE.surface, border: `4px solid ${PALETTE.borderDark}`, borderRadius: 26, padding: "26px 40px", height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontFamily: FONT_HEADING, fontSize: 42, fontWeight: 800 }}>ATOMBERG • PURANE MALIK</span>
        <span style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, backgroundColor: PALETTE.surface, color: PALETTE.vermilion, padding: "6px 18px", borderRadius: 99 }}>68% OFS</span>
      </div>
    </div>
  );
};
