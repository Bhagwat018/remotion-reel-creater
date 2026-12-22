import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxAt, useWordTrigger } from "../motion";

export const FollowTechWithGenzPill: React.FC<{ shotStart: number; triggerFrame: number }> = ({ shotStart, triggerFrame }) => {
  const { visible, elapsed, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const pulse = 1 + Math.sin(elapsed * 0.2) * 0.025;

  return (
    <div data-el="FollowTechWithGenzPill" style={{ position: "absolute", top: 140, left: 0, width: 984, height: 320, transform: `scale(${settleScale * pulse})` }}>
      <SfxAt shotStart={shotStart} triggerFrame={triggerFrame} file="ding.mp3" volume={0.16} />
      <div style={{ backgroundColor: PALETTE.cobalt, color: PALETTE.surface, border: `5px solid ${PALETTE.borderDark}`, borderRadius: 34, padding: 44, height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", boxShadow: `12px 12px 0px ${PALETTE.borderDark}` }}>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, opacity: 0.9 }}>DAILY IPO & MARKET TRUTH</div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 54, fontWeight: 800, marginTop: 10 }}>Follow Tech With GenZ</div>
      </div>
    </div>
  );
};
