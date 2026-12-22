import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { useWordTrigger } from "../motion";

export const PercentShareCalloutChip: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  return (
    <div data-el="PercentShareCalloutChip" style={{ position: "absolute", top: 820, left: 654, width: 330, height: 210, transform: `scale(${settleScale})` }}>
      <div style={{ backgroundColor: PALETTE.surface, border: `4px solid ${PALETTE.borderDark}`, borderRadius: 28, padding: 28, height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", boxShadow: `6px 8px 0px ${PALETTE.vermilion}` }}>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 64, fontWeight: 800, color: PALETTE.vermilion }}>3/3</div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.ink }}>IPOs Checked</div>
      </div>
    </div>
  );
};
