import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxAt, useWordTrigger } from "../motion";

export const AhaPayoffSunburst: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const pulse = 1 + Math.sin(elapsed * 0.2) * 0.02;

  return (
    <div data-el="AhaPayoffSunburst" style={{ position: "absolute", top: 0, left: 0, width: 984, height: 215, transform: `scale(${settleScale * pulse})` }}>
      <SfxAt shotStart={shotStart} triggerFrame={triggerFrame} file="ding.mp3" volume={0.16} />
      <div style={{ backgroundColor: PALETTE.violet, color: PALETTE.surface, border: `4px solid ${PALETTE.borderDark}`, borderRadius: 28, padding: 36, height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", boxShadow: `8px 8px 0px ${PALETTE.borderDark}` }}>
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, opacity: 0.9 }}>
          ASLI NICHOD • RHP SUMMARY
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 46, fontWeight: 800, marginTop: 6 }}>
          ZYADA PAISA KARZ AUR MALIKON MEIN!
        </div>
      </div>
    </div>
  );
};
