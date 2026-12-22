import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxAt, useWordTrigger } from "../motion";

export const PaperPlaneForwardArc: React.FC<{ shotStart: number; triggerFrame: number }> = ({ shotStart, triggerFrame }) => {
  const { visible, elapsed, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const bob = Math.sin(elapsed * 0.2) * 10;

  return (
    <div data-el="PaperPlaneForwardArc" style={{ position: "absolute", top: 225, left: 0, width: 984, height: 485, transform: `scale(${settleScale})` }}>
      <SfxAt shotStart={shotStart} triggerFrame={triggerFrame} file="whoosh.mp3" volume={0.14} />
      <div style={{ backgroundColor: PALETTE.surface, border: `4px solid ${PALETTE.borderDark}`, borderRadius: 32, padding: 44, height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between", boxShadow: `10px 10px 0px ${PALETTE.cobalt}` }}>
        <svg width="210" height="210" viewBox="0 0 210 210" style={{ transform: `translateY(${bob}px)` }}>
          <polygon points="24,105 186,32 142,178 104,126" fill={PALETTE.cobalt} stroke={PALETTE.borderDark} strokeWidth="6" strokeLinejoin="round" />
          <line x1="186" y1="32" x2="104" y2="126" stroke={PALETTE.surface} strokeWidth="5" />
        </svg>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 800, color: PALETTE.ink, textAlign: "center" }}>
          Forward Karo Abhi!
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.muted }}>
          Jo dost sirf company ka naam dekh kar IPO dekhta hai
        </div>
      </div>
    </div>
  );
};
