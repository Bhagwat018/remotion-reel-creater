import React from "react";
import { FONT_HEADING, PALETTE } from "../theme";
import { SfxAt, useWordTrigger } from "../motion";

export const KarzAndMalikVerdictBar: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  return (
    <div data-el="KarzAndMalikVerdictBar" style={{ position: "absolute", top: 820, left: 0, width: 630, height: 210, transform: `scale(${settleScale})` }}>
      <SfxAt shotStart={shotStart} triggerFrame={triggerFrame} file="pop.mp3" volume={0.14} />
      <div style={{ backgroundColor: PALETTE.vermilionSoft, border: `4px solid ${PALETTE.borderDark}`, borderRadius: 28, padding: 36, height: "100%", display: "flex", alignItems: "center", fontFamily: FONT_HEADING, fontSize: 36, fontWeight: 800, color: PALETTE.vermilion }}>
        Kagaz Padhna Zaroori Hai!
      </div>
    </div>
  );
};
