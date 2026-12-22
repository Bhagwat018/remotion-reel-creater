import React from "react";
import { interpolate } from "remotion";
import { FED_PALETTE, FONT_BODY, FONT_DISPLAY } from "../theme";
import { FedSfx, useSmoothCount, useWordPop } from "../motion";

export const PricedInDonut95: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr, floatY } = useWordPop(shotStart, triggerFrame, false, 1);
  if (!visible) return null;

  const pct = useSmoothCount(elapsed, 0, 95, 22);
  const circum = 2 * Math.PI * 135;
  const filled = interpolate(elapsed, [0, 22], [0, 0.95], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div
      data-el="PricedInDonut95"
      style={{
        position: "absolute",
        top: 172,
        left: 0,
        width: 500,
        height: 818,
        backgroundColor: FED_PALETTE.cardWhite,
        borderRadius: 34,
        border: `4px solid ${FED_PALETTE.lineBold}`,
        boxShadow: `10px 10px 0px ${FED_PALETTE.mint}`,
        padding: 40,
        transform: `translateY(${floatY}px) scale(${spr})`,
        opacity: spr,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <FedSfx file="ding.mp3" volume={0.14} />

      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: FED_PALETTE.mint }}>
        MARKET ODDS (+0.25%)
      </div>

      <svg width="340" height="340" viewBox="0 0 340 340">
        <circle cx="170" cy="170" r="135" fill="none" stroke={FED_PALETTE.bgMist} strokeWidth="32" />
        <circle
          cx="170"
          cy="170"
          r="135"
          fill="none"
          stroke={FED_PALETTE.mint}
          strokeWidth="32"
          strokeLinecap="round"
          strokeDasharray={circum}
          strokeDashoffset={circum * (1 - filled)}
          transform="rotate(-90 170 170)"
        />
        <text x="170" y="182" textAnchor="middle" fill={FED_PALETTE.inkDeep} fontFamily={FONT_DISPLAY} fontSize="82" fontWeight="800">
          {pct}%
        </text>
        <text x="170" y="224" textAnchor="middle" fill={FED_PALETTE.inkSlate} fontFamily={FONT_BODY} fontSize="24" fontWeight="700">
          PRICED IN
        </text>
      </svg>

      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: FED_PALETTE.inkSlate, textAlign: "center" }}>
        0.50% Hike Odds: Sirf 5–7%
      </div>
    </div>
  );
};
