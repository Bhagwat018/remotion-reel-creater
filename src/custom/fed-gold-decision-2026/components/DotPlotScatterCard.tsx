import React from "react";
import { FED_PALETTE, FONT_BODY } from "../theme";
import { FedSfx, useWordPop } from "../motion";

export const DotPlotScatterCard: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordPop(shotStart, triggerFrame, false, 2);
  if (!visible) return null;

  const dots = [
    { x: 64, y: 180 },
    { x: 108, y: 160 },
    { x: 152, y: 132 },
    { x: 196, y: 120 },
    { x: 240, y: 92 },
    { x: 284, y: 112 },
    { x: 328, y: 74 },
  ];

  return (
    <div
      data-el="DotPlotScatterCard"
      style={{
        position: "absolute",
        top: 196,
        left: 496,
        width: 488,
        height: 460,
        backgroundColor: FED_PALETTE.cardWhite,
        borderRadius: 34,
        border: `4px solid ${FED_PALETTE.lineBold}`,
        padding: 40,
        transform: `translateX(${(1 - spr) * 36}px) scale(${spr})`,
        opacity: spr,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <FedSfx file="pop.mp3" volume={0.13} />

      <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: FED_PALETTE.cobalt }}>
        FED DOT PLOT PROJECTIONS
      </div>

      <svg width="400" height="230" viewBox="0 0 400 230">
        <line x1="30" y1="200" x2="380" y2="200" stroke={FED_PALETTE.lineSoft} strokeWidth="4" />
        <line x1="30" y1="20" x2="30" y2="200" stroke={FED_PALETTE.lineSoft} strokeWidth="4" />
        {dots.map((d, i) => {
          const r = 11 + Math.sin(elapsed * 0.2 + i) * 2.5;
          return (
            <circle
              key={i}
              cx={d.x}
              cy={d.y}
              r={r}
              fill={i >= 4 ? FED_PALETTE.ruby : FED_PALETTE.bullionBright}
              stroke={FED_PALETTE.lineBold}
              strokeWidth="3"
            />
          );
        })}
      </svg>

      <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: FED_PALETTE.inkSlate }}>
        Kitne aur hikes honge 2027 mein?
      </div>
    </div>
  );
};
