import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxAt, useCountUpValue, useWordTrigger } from "../motion";

export const DebtSiphon90CrPipe: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const val = useCountUpValue(elapsed, 0, 90, 22);

  return (
    <div data-el="DebtSiphon90CrPipe" style={{ position: "absolute", top: 240, left: 0, width: 984, height: 500, transform: `scale(${settleScale})` }}>
      <SfxAt shotStart={shotStart} triggerFrame={triggerFrame} file="ding.mp3" volume={0.14} />
      <div style={{ backgroundColor: PALETTE.surface, border: `4px solid ${PALETTE.borderDark}`, borderRadius: 32, padding: 44, height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: `10px 10px 0px ${PALETTE.vermilion}` }}>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.vermilion }}>
          PURANA KARZ REPAYMENT
        </div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 18 }}>
          <span style={{ fontFamily: FONT_HEADING, fontSize: 94, fontWeight: 800, color: PALETTE.ink, fontVariantNumeric: "tabular-nums", lineHeight: 1 }}>
            ₹{val}
          </span>
          <span style={{ fontFamily: FONT_HEADING, fontSize: 48, fontWeight: 800, color: PALETTE.vermilion }}>
            CRORE
          </span>
        </div>
        <div style={{ backgroundColor: PALETTE.vermilionSoft, border: `2.5px solid ${PALETTE.borderDark}`, borderRadius: 20, padding: "22px 28px", fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.ink }}>
          Naye paise mein se ₹90 Cr seedha karz chukane mein jayega.
        </div>
      </div>
    </div>
  );
};
