import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxAt, useCountUpValue, useWordTrigger } from "../motion";

export const Scale68TugOfWar: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const pct = useCountUpValue(elapsed, 0, 68, 22);
  const tilt = interpolate(elapsed, [0, 20], [0, -8], { extrapolateRight: "clamp" });

  return (
    <div data-el="Scale68TugOfWar" style={{ position: "absolute", top: 190, left: 0, width: 984, height: 510, transform: `scale(${settleScale})` }}>
      <SfxAt shotStart={shotStart} triggerFrame={triggerFrame} file="ding.mp3" volume={0.14} />
      <div style={{ backgroundColor: PALETTE.surface, border: `4px solid ${PALETTE.borderDark}`, borderRadius: 32, padding: 40, height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: `10px 10px 0px ${PALETTE.vermilion}` }}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
          <span style={{ fontFamily: FONT_HEADING, fontSize: 94, fontWeight: 800, color: PALETTE.vermilion, fontVariantNumeric: "tabular-nums" }}>{pct}%</span>
          <span style={{ fontFamily: FONT_HEADING, fontSize: 38, fontWeight: 800, color: PALETTE.ink }}>Purane Malik Exit</span>
        </div>

        <div style={{ transform: `rotate(${tilt}deg)`, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20, padding: "24px 0" }}>
          <div style={{ flex: 2, backgroundColor: PALETTE.vermilion, color: PALETTE.surface, border: `3px solid ${PALETTE.borderDark}`, borderRadius: 20, padding: 24, fontFamily: FONT_HEADING, fontSize: 32, fontWeight: 800, textAlign: "center" }}>
            Purane Malik (68%)
          </div>
          <div style={{ flex: 1, backgroundColor: PALETTE.cobaltSoft, color: PALETTE.cobalt, border: `3px solid ${PALETTE.borderDark}`, borderRadius: 20, padding: 24, fontFamily: FONT_HEADING, fontSize: 28, fontWeight: 800, textAlign: "center" }}>
            Company (32%)
          </div>
        </div>

        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.muted }}>
          Do-tihai se zyada paisa purane investors le jayenge!
        </div>
      </div>
    </div>
  );
};
