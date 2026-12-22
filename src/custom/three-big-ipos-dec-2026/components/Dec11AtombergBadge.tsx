import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxAt, useWordTrigger } from "../motion";

export const Dec11AtombergBadge: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  return (
    <div data-el="Dec11AtombergBadge" style={{ position: "absolute", top: 658, left: 60, width: 864, height: 370, transform: `scale(${settleScale})` }}>
      <SfxAt shotStart={shotStart} triggerFrame={triggerFrame} file="click.mp3" volume={0.14} />
      <div style={{ backgroundColor: PALETTE.surfaceTint, border: `4px solid ${PALETTE.borderDark}`, borderRadius: 30, padding: 40, height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", boxShadow: `8px 8px 0px ${PALETTE.violet}` }}>
        <div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 78, fontWeight: 800, color: PALETTE.violet, fontVariantNumeric: "tabular-nums" }}>11 DEC</div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 700, color: PALETTE.ink }}>Atomberg Mainboard IPO</div>
        </div>
        <div style={{ backgroundColor: PALETTE.vermilionSoft, border: `3px solid ${PALETTE.vermilion}`, borderRadius: 22, padding: "22px 30px", fontFamily: FONT_HEADING, fontSize: 34, fontWeight: 800, color: PALETTE.vermilion }}>
          68% EXIT!
        </div>
      </div>
    </div>
  );
};
