import React from "react";
import { FED_PALETTE, FONT_BODY, FONT_DISPLAY } from "../theme";
import { FedSfx, useWordPop } from "../motion";

export const DollarStrengthCoinTower: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordPop(shotStart, triggerFrame, false, 2);
  if (!visible) return null;

  const coinGlint = 0.85 + Math.sin(elapsed * 0.25) * 0.15;

  return (
    <div
      data-el="DollarStrengthCoinTower"
      style={{
        position: "absolute",
        top: 172,
        left: 496,
        width: 488,
        height: 818,
        backgroundColor: FED_PALETTE.mintSoft,
        borderRadius: 34,
        border: `4px solid ${FED_PALETTE.mint}`,
        boxShadow: `10px 10px 0px ${FED_PALETTE.lineBold}`,
        padding: 40,
        transform: `translateX(${(1 - spr) * 40}px) scale(${spr})`,
        opacity: spr,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        textAlign: "center",
      }}
    >
      <FedSfx file="ding.mp3" volume={0.14} />

      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: FED_PALETTE.mint }}>
        STEP 2: US DOLLAR
      </div>

      {/* Stacked USD Coin Tower SVG */}
      <svg width="240" height="320" viewBox="0 0 240 320" opacity={coinGlint}>
        {[0, 1, 2, 3].map((idx) => {
          const y = 240 - idx * 48;
          return (
            <g key={idx}>
              <ellipse cx="120" cy={y + 18} rx="78" ry="24" fill={FED_PALETTE.mint} stroke={FED_PALETTE.lineBold} strokeWidth="4" />
              <ellipse cx="120" cy={y} rx="78" ry="24" fill="#34D399" stroke={FED_PALETTE.lineBold} strokeWidth="4" />
            </g>
          );
        })}
        <text x="120" y="106" textAnchor="middle" fill={FED_PALETTE.inkDeep} fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="800">
          USD $
        </text>
      </svg>

      <div>
        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 52, fontWeight: 800, color: FED_PALETTE.inkDeep }}>
          MAZBOOT HOTA
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: FED_PALETTE.inkSlate }}>
          Investors Shift to USD
        </div>
      </div>
    </div>
  );
};
