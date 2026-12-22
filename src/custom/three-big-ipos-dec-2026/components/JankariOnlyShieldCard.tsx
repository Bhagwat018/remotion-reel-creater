import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxAt, useWordTrigger } from "../motion";

export const JankariOnlyShieldCard: React.FC<{ shotStart: number; triggerFrame: number }> = ({ shotStart, triggerFrame }) => {
  const { visible, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  return (
    <div data-el="JankariOnlyShieldCard" style={{ position: "absolute", top: 0, left: 0, width: 984, height: 430, transform: `scale(${settleScale})` }}>
      <SfxAt shotStart={shotStart} triggerFrame={triggerFrame} file="pop.mp3" volume={0.14} />
      <div style={{ backgroundColor: PALETTE.surface, border: `4px solid ${PALETTE.borderDark}`, borderRadius: 32, padding: 44, height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between", boxShadow: `10px 10px 0px ${PALETTE.violet}` }}>
        <svg width="100" height="100" viewBox="0 0 100 100">
          <path d="M50 10 L86 26 V52 C86 72 68 86 50 92 C32 86 14 72 14 52 V26 Z" fill={PALETTE.violetSoft} stroke={PALETTE.violet} strokeWidth="6" />
          <path d="M36 52 L46 62 L66 40" fill="none" stroke={PALETTE.violet} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 52, fontWeight: 800, color: PALETTE.ink, textAlign: "center" }}>YE SIRF JANKARI HAI</div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.muted }}>100% Educational Market Breakdown</div>
      </div>
    </div>
  );
};
