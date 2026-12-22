import React from "react";
import { FED_PALETTE, FONT_BODY, FONT_DISPLAY } from "../theme";
import { FedSfx, useWordPop } from "../motion";

export const PressureClampMeter: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordPop(shotStart, triggerFrame, false, 1);
  if (!visible) return null;

  const squeeze = Math.sin(elapsed * 0.25) * 8;

  return (
    <div
      data-el="PressureClampMeter"
      style={{
        position: "absolute",
        top: 396,
        left: 0,
        width: 604,
        height: 594,
        backgroundColor: FED_PALETTE.cardWhite,
        borderRadius: 34,
        border: `4px solid ${FED_PALETTE.lineBold}`,
        boxShadow: `10px 10px 0px ${FED_PALETTE.ruby}`,
        padding: 40,
        transform: `scale(${spr})`,
        opacity: spr,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        textAlign: "center",
      }}
    >
      <FedSfx file="switch.wav" volume={0.14} />

      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: FED_PALETTE.ruby }}>
        OPPORTUNITY COST SQUEEZE
      </div>

      {/* Clamp Compression SVG */}
      <svg width="420" height="280" viewBox="0 0 420 280">
        {/* Left clamp */}
        <g transform={`translate(${squeeze}, 0)`}>
          <rect x="20" y="70" width="76" height="140" rx="16" fill={FED_PALETTE.cobalt} stroke={FED_PALETTE.lineBold} strokeWidth="4" />
          <path d="M 110 140 L 146 140 M 132 122 L 150 140 L 132 158" fill="none" stroke={FED_PALETTE.ruby} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        {/* Center Gold Coin */}
        <circle cx="210" cy="140" r="56" fill={FED_PALETTE.bullionBright} stroke={FED_PALETTE.lineBold} strokeWidth="5" />
        <text x="210" y="154" textAnchor="middle" fill={FED_PALETTE.inkDeep} fontFamily={FONT_DISPLAY} fontSize="42" fontWeight="800">
          AU
        </text>
        {/* Right clamp */}
        <g transform={`translate(${-squeeze}, 0)`}>
          <rect x="324" y="70" width="76" height="140" rx="16" fill={FED_PALETTE.cobalt} stroke={FED_PALETTE.lineBold} strokeWidth="4" />
          <path d="M 310 140 L 274 140 M 288 122 L 270 140 L 288 158" fill="none" stroke={FED_PALETTE.ruby} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>

      <div style={{ fontFamily: FONT_DISPLAY, fontSize: 48, fontWeight: 800, color: FED_PALETTE.inkDeep }}>
        DAAM PAR DABAV
      </div>
    </div>
  );
};
