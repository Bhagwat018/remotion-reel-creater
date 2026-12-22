import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxAt, useWordTrigger } from "../motion";

export const ShareAlertBanner: React.FC<{ shotStart: number; triggerFrame: number }> = ({ shotStart, triggerFrame }) => {
  const { visible, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  return (
    <div data-el="ShareAlertBanner" style={{ position: "absolute", top: 0, left: 0, width: 984, height: 195, transform: `scale(${settleScale})` }}>
      <SfxAt shotStart={shotStart} triggerFrame={triggerFrame} file="pop.mp3" volume={0.14} />
      <div style={{ backgroundColor: PALETTE.cobalt, color: PALETTE.surface, border: `4px solid ${PALETTE.borderDark}`, borderRadius: 28, padding: 40, height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", boxShadow: `8px 8px 0px ${PALETTE.borderDark}` }}>
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, opacity: 0.9 }}>SHARE WITH A FRIEND</div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 48, fontWeight: 800, marginTop: 6 }}>YE US DOST KO BHEJO!</div>
      </div>
    </div>
  );
};
