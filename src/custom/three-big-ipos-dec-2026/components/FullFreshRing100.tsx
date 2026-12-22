import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxAt, useCountUpValue, useWordTrigger } from "../motion";

export const FullFreshRing100: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const pct = useCountUpValue(elapsed, 0, 100, 22);
  const r = 132;
  const circ = 2 * Math.PI * r;
  const dash = (pct / 100) * circ;

  return (
    <div
      data-el="FullFreshRing100"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 472,
        height: 480,
        transform: `scale(${settleScale})`,
      }}
    >
      <SfxAt shotStart={shotStart} triggerFrame={triggerFrame} file="pop.mp3" volume={0.14} />
      <div
        style={{
          backgroundColor: PALETTE.surface,
          border: `4px solid ${PALETTE.borderDark}`,
          borderRadius: 30,
          padding: 36,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          boxShadow: `8px 8px 0px ${PALETTE.cobalt}`,
        }}
      >
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.cobalt }}>
          FRESH ISSUE
        </div>
        <div style={{ position: "relative", width: 310, height: 310, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="310" height="310" viewBox="0 0 310 310" style={{ transform: "rotate(-90deg)" }}>
            <circle cx="155" cy="155" r={r} fill="none" stroke={PALETTE.cobaltSoft} strokeWidth="36" />
            <circle
              cx="155"
              cy="155"
              r={r}
              fill="none"
              stroke={PALETTE.cobalt}
              strokeWidth="36"
              strokeDasharray={`${dash} ${circ}`}
              strokeLinecap="round"
            />
          </svg>
          <div style={{ position: "absolute", fontFamily: FONT_HEADING, fontSize: 78, fontWeight: 800, color: PALETTE.ink, fontVariantNumeric: "tabular-nums" }}>
            {pct}%
          </div>
        </div>
      </div>
    </div>
  );
};
