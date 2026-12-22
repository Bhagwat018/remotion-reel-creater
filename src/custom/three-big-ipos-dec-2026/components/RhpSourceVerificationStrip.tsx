import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { useWordTrigger } from "../motion";

export const RhpSourceVerificationStrip: React.FC<{ shotStart: number; triggerFrame: number }> = ({ shotStart, triggerFrame }) => {
  const { visible, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  return (
    <div data-el="RhpSourceVerificationStrip" style={{ position: "absolute", top: 750, left: 0, width: 984, height: 280, transform: `scale(${settleScale})` }}>
      <div style={{ backgroundColor: PALETTE.surface, border: `3.5px solid ${PALETTE.borderDark}`, borderRadius: 28, padding: 40, height: "100%", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 34, fontWeight: 800, color: PALETTE.ink }}>Primary Sources Verified (9 Dec 2026)</div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.muted, marginTop: 10 }}>SEBI RHP Filings • Chittorgarh • Groww • The Hindu</div>
      </div>
    </div>
  );
};
