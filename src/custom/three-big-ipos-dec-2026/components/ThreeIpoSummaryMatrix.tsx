import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxAt, useWordTrigger } from "../motion";

export const ThreeIpoSummaryMatrix: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const rows = [
    { name: "FIBE (10 Dec)", stat: "47% Purane Malik", pct: 47, color: PALETTE.cobalt },
    { name: "OYO (11 Dec)", stat: "75% Purana Karz", pct: 75, color: PALETTE.violet },
    { name: "ATOMBERG (11 Dec)", stat: "68% Malik + 90Cr Karz", pct: 68, color: PALETTE.vermilion },
  ];

  return (
    <div data-el="ThreeIpoSummaryMatrix" style={{ position: "absolute", top: 242, left: 0, width: 984, height: 550, transform: `scale(${settleScale})` }}>
      <SfxAt shotStart={shotStart} triggerFrame={triggerFrame} file="whoosh.mp3" volume={0.14} />
      <div style={{ backgroundColor: PALETTE.surface, border: `4px solid ${PALETTE.borderDark}`, borderRadius: 32, padding: 40, height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: `10px 10px 0px ${PALETTE.violet}` }}>
        {rows.map((r, i) => {
          const w = interpolate(elapsed, [i * 4, i * 4 + 18], [12, r.pct], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          return (
            <div key={r.name} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: FONT_HEADING, fontSize: 32, fontWeight: 800, color: PALETTE.ink }}>{r.name}</span>
                <span style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: r.color }}>{r.stat}</span>
              </div>
              <div style={{ width: "100%", height: 28, backgroundColor: PALETTE.bgMid, borderRadius: 99, border: `2.5px solid ${PALETTE.borderDark}`, overflow: "hidden" }}>
                <div style={{ width: `${w}%`, height: "100%", backgroundColor: r.color }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
