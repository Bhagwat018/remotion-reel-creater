import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxAt, useWordTrigger } from "../motion";

export const ThreeIpoPollArena: React.FC<{ shotStart: number; triggerFrame: number }> = ({ shotStart, triggerFrame }) => {
  const { visible, elapsed, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const opts = [
    { label: "01. FIBE", sub: "10 Dec", color: PALETTE.cobalt },
    { label: "02. OYO", sub: "11 Dec", color: PALETTE.violet },
    { label: "03. ATOMBERG", sub: "11 Dec", color: PALETTE.vermilion },
  ];

  return (
    <div data-el="ThreeIpoPollArena" style={{ position: "absolute", top: 240, left: 0, width: 984, height: 515, display: "flex", flexDirection: "column", gap: 22, transform: `scale(${settleScale})` }}>
      <SfxAt shotStart={shotStart} triggerFrame={triggerFrame} file="whoosh.mp3" volume={0.14} />
      {opts.map((o, i) => {
        const pulse = 1 + Math.sin(elapsed * 0.16 + i) * 0.015;
        return (
          <div key={o.label} style={{ flex: 1, backgroundColor: PALETTE.surface, border: `4px solid ${PALETTE.borderDark}`, borderRadius: 26, padding: "24px 36px", display: "flex", alignItems: "center", justifyContent: "space-between", boxShadow: `6px 6px 0px ${o.color}`, transform: `scale(${pulse})` }}>
            <span style={{ fontFamily: FONT_HEADING, fontSize: 40, fontWeight: 800, color: o.color }}>{o.label}</span>
            <span style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.ink }}>{o.sub}</span>
          </div>
        );
      })}
    </div>
  );
};
