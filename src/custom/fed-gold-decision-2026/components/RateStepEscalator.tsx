import React from "react";
import { FED_PALETTE, FONT_BODY, FONT_DISPLAY } from "../theme";
import { FedSfx, useWordPop } from "../motion";

export const RateStepEscalator: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordPop(shotStart, triggerFrame, false, 0);
  if (!visible) return null;

  const glow = 0.8 + Math.sin(elapsed * 0.2) * 0.2;

  return (
    <div
      data-el="RateStepEscalator"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 410,
        backgroundColor: FED_PALETTE.cardWhite,
        borderRadius: 34,
        border: `4px solid ${FED_PALETTE.lineBold}`,
        boxShadow: `10px 10px 0px ${FED_PALETTE.cobalt}`,
        padding: 40,
        transform: `scale(${spr})`,
        opacity: spr,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <FedSfx file="whoosh.mp3" volume={0.14} />

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: FED_PALETTE.cobalt }}>
          EXPECTED RATE HIKE STEP
        </span>
        <span style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 700, color: FED_PALETTE.bullion }}>
          DEC 9 FOMC
        </span>
      </div>

      {/* 2-Step Escalator SVG */}
      <svg width="900" height="220" viewBox="0 0 900 220">
        {/* Step 1: Current 3.75 - 4.00% */}
        <rect x="20" y="110" width="370" height="90" rx="18" fill={FED_PALETTE.bgMist} stroke={FED_PALETTE.cobalt} strokeWidth="4" />
        <text x="205" y="148" textAnchor="middle" fill={FED_PALETTE.inkSlate} fontFamily={FONT_BODY} fontSize="24" fontWeight="700">
          CURRENT RANGE
        </text>
        <text x="205" y="185" textAnchor="middle" fill={FED_PALETTE.inkDeep} fontFamily={FONT_DISPLAY} fontSize="38" fontWeight="800">
          3.75% – 4.00%
        </text>

        {/* Curved Jump Arrow */}
        <path d="M 410 135 Q 450 54 495 92" fill="none" stroke={FED_PALETTE.bullion} strokeWidth="7" strokeLinecap="round" />
        <polygon points="488,76 508,96 482,102" fill={FED_PALETTE.bullion} />

        {/* Step 2: Projected 4.00 - 4.25% */}
        <rect x="515" y="42" width="365" height="158" rx="20" fill={FED_PALETTE.cobalt} stroke={FED_PALETTE.lineBold} strokeWidth="4" opacity={glow} />
        <text x="698" y="88" textAnchor="middle" fill={FED_PALETTE.bullionSoft} fontFamily={FONT_BODY} fontSize="24" fontWeight="700">
          EXPECTED TONIGHT
        </text>
        <text x="698" y="142" textAnchor="middle" fill={FED_PALETTE.cardWhite} fontFamily={FONT_DISPLAY} fontSize="42" fontWeight="800">
          4.00% – 4.25%
        </text>
        <text x="698" y="178" textAnchor="middle" fill={FED_PALETTE.bullionBright} fontFamily={FONT_BODY} fontSize="24" fontWeight="700">
          +25 BPS HIKE
        </text>
      </svg>
    </div>
  );
};
