import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxAt, useWordTrigger } from "../motion";

export const SirfNaamBlindSpotCard: React.FC<{ shotStart: number; triggerFrame: number }> = ({ shotStart, triggerFrame }) => {
  const { visible, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  return (
    <div data-el="SirfNaamBlindSpotCard" style={{ position: "absolute", top: 740, left: 0, width: 984, height: 290, transform: `scale(${settleScale})` }}>
      <SfxAt shotStart={shotStart} triggerFrame={triggerFrame} file="ding.mp3" volume={0.14} />
      <div style={{ backgroundColor: PALETTE.cobaltSoft, border: `3.5px solid ${PALETTE.borderDark}`, borderRadius: 28, padding: 40, height: "100%", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 38, fontWeight: 800, color: PALETTE.ink }}>Sirf Brand Naam Dekhna Kaafi Nahi</div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.muted, marginTop: 10 }}>Asli kagaz (RHP) mein paison ka hisab zaroor dekho.</div>
      </div>
    </div>
  );
};
