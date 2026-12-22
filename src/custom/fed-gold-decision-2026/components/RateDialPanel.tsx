import React from "react";
import { FED_PALETTE, FONT_BODY, FONT_DISPLAY } from "../theme";
import { FedSfx, useWordPop } from "../motion";

export const RateDialPanel: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordPop(shotStart, triggerFrame, false, 2);
  if (!visible) return null;

  const needleDeg = -20 + Math.sin(elapsed * 0.16) * 14;

  return (
    <div
      data-el="RateDialPanel"
      style={{
        position: "absolute",
        top: 730,
        left: 0,
        width: 984,
        height: 260,
        backgroundColor: FED_PALETTE.bullionSoft,
        borderRadius: 32,
        border: `4px solid ${FED_PALETTE.lineBold}`,
        padding: "36px 42px",
        transform: `translateY(${(1 - spr) * 34}px) scale(${spr})`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 32,
      }}
    >
      <FedSfx file="click.mp3" volume={0.12} />

      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: FED_PALETTE.bullion }}>
          CURRENT FED TARGET RANGE
        </div>
        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 80, fontWeight: 800, color: FED_PALETTE.inkDeep, fontVariantNumeric: "tabular-nums" }}>
          3.75% – 4.00%
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: FED_PALETTE.inkSlate }}>
          Source: FederalReserve.gov (Oct 28 Hold)
        </div>
      </div>

      {/* Gauge Dial SVG */}
      <svg width="200" height="140" viewBox="0 0 200 140" style={{ flexShrink: 0 }}>
        <path d="M 24 120 A 76 76 0 0 1 176 120" fill="none" stroke={FED_PALETTE.lineSoft} strokeWidth="18" strokeLinecap="round" />
        <path d="M 24 120 A 76 76 0 0 1 142 56" fill="none" stroke={FED_PALETTE.cobalt} strokeWidth="18" strokeLinecap="round" />
        <g transform={`translate(100, 120) rotate(${needleDeg})`}>
          <polygon points="-6,0 6,0 0,-64" fill={FED_PALETTE.ruby} />
          <circle cx="0" cy="0" r="11" fill={FED_PALETTE.inkDeep} />
        </g>
      </svg>
    </div>
  );
};
