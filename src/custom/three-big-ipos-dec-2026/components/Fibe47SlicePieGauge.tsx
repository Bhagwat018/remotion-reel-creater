import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxAt, useCountUpValue, useWordTrigger } from "../motion";

export const Fibe47SlicePieGauge: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const pct = useCountUpValue(elapsed, 0, 47, 22);
  const r = 170;
  const circ = 2 * Math.PI * r;
  const dash = (pct / 100) * circ;

  return (
    <div
      data-el="Fibe47SlicePieGauge"
      style={{
        position: "absolute",
        top: 175,
        left: 0,
        width: 984,
        height: 855,
        transform: `scale(${settleScale})`,
      }}
    >
      <SfxAt shotStart={shotStart} triggerFrame={triggerFrame} file="ding.mp3" volume={0.14} />
      <div
        style={{
          backgroundColor: PALETTE.surface,
          border: `4px solid ${PALETTE.borderDark}`,
          borderRadius: 34,
          padding: 44,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          boxShadow: `10px 10px 0px ${PALETTE.vermilion}`,
        }}
      >
        <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 800, color: PALETTE.ink }}>
          Fibe Issue Split (RHP)
        </div>

        <div style={{ position: "relative", width: 420, height: 420, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="420" height="420" viewBox="0 0 420 420" style={{ transform: "rotate(-90deg)" }}>
            <circle cx="210" cy="210" r={r} fill="none" stroke={PALETTE.cobaltSoft} strokeWidth="52" />
            <circle
              cx="210"
              cy="210"
              r={r}
              fill="none"
              stroke={PALETTE.vermilion}
              strokeWidth="52"
              strokeDasharray={`${dash} ${circ}`}
              strokeLinecap="round"
            />
          </svg>
          <div style={{ position: "absolute", textAlign: "center" }}>
            <div style={{ fontFamily: FONT_HEADING, fontSize: 92, fontWeight: 800, color: PALETTE.vermilion, fontVariantNumeric: "tabular-nums" }}>
              {pct}%
            </div>
            <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.muted }}>
              OFS HISSA
            </div>
          </div>
        </div>

        <div style={{ width: "100%", backgroundColor: PALETTE.vermilionSoft, border: `2.5px solid ${PALETTE.borderDark}`, borderRadius: 20, padding: "22px 32px", textAlign: "center", fontFamily: FONT_BODY, fontSize: 30, fontWeight: 700, color: PALETTE.ink }}>
          Lagbhag aadha paisa company ke bahar jayega!
        </div>
      </div>
    </div>
  );
};
