import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxAt, useWordTrigger } from "../motion";

export const MalikShareOutflowBar: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const w = interpolate(elapsed, [0, 18], [15, 68], { extrapolateRight: "clamp" });

  return (
    <div data-el="MalikShareOutflowBar" style={{ position: "absolute", top: 730, left: 0, width: 984, height: 300, transform: `scale(${settleScale})` }}>
      <SfxAt shotStart={shotStart} triggerFrame={triggerFrame} file="whoosh.mp3" volume={0.14} />
      <div style={{ backgroundColor: PALETTE.vermilionSoft, border: `3.5px solid ${PALETTE.borderDark}`, borderRadius: 28, padding: 40, height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 36, fontWeight: 800, color: PALETTE.ink }}>
          Company Growth Ko Sirf 32% Mila
        </div>
        <div style={{ width: "100%", height: 36, backgroundColor: PALETTE.surface, border: `2.5px solid ${PALETTE.borderDark}`, borderRadius: 99, overflow: "hidden" }}>
          <div style={{ width: `${w}%`, height: "100%", backgroundColor: PALETTE.vermilion }} />
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.muted }}>
          Aur us bache naye paise mein bhi ek aur hissa...
        </div>
      </div>
    </div>
  );
};
