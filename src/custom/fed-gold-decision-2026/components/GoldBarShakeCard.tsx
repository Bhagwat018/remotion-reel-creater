import React from "react";
import { FED_PALETTE, FONT_BODY, FONT_DISPLAY } from "../theme";
import { FedSfx, useWordPop } from "../motion";

export const GoldBarShakeCard: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr, rotSettle } = useWordPop(shotStart, triggerFrame, false, 1);
  if (!visible) return null;

  const tremorX = Math.sin(elapsed * 0.95) * 6;
  const tremorY = Math.cos(elapsed * 0.65) * 5;

  return (
    <div
      data-el="GoldBarShakeCard"
      style={{
        position: "absolute",
        top: 32,
        left: 580,
        width: 404,
        height: 488,
        backgroundColor: FED_PALETTE.bullionSoft,
        borderRadius: 34,
        border: `4px solid ${FED_PALETTE.lineBold}`,
        boxShadow: `10px 10px 0px ${FED_PALETTE.cobalt}`,
        padding: 40,
        transform: `translate(${(1 - spr) * 54}px, ${tremorY}px) rotate(${rotSettle}deg) scale(${spr})`,
        opacity: spr,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <FedSfx file="whoosh.mp3" volume={0.14} />

      <div
        style={{
          backgroundColor: FED_PALETTE.bullion,
          color: FED_PALETTE.cardWhite,
          fontFamily: FONT_BODY,
          fontSize: 26,
          fontWeight: 700,
          padding: "8px 22px",
          borderRadius: 999,
        }}
      >
        XAU / USD
      </div>

      {/* Custom Vector Bullion Bar on Oscillation Coil */}
      <svg width="260" height="220" viewBox="0 0 260 220" style={{ transform: `translateX(${tremorX}px)` }}>
        {/* Coil spring base */}
        <path
          d="M 130 206 L 104 190 L 156 174 L 104 158 L 156 142 L 104 126 L 130 112"
          fill="none"
          stroke={FED_PALETTE.cobalt}
          strokeWidth="6"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        {/* 3D Gold Bullion Ingot */}
        <polygon points="56,74 204,74 226,112 34,112" fill={FED_PALETTE.bullionBright} stroke={FED_PALETTE.lineBold} strokeWidth="4.5" strokeLinejoin="round" />
        <polygon points="72,48 188,48 204,74 56,74" fill="#FCD34D" stroke={FED_PALETTE.lineBold} strokeWidth="4.5" strokeLinejoin="round" />
        <text x="130" y="100" textAnchor="middle" fill={FED_PALETTE.inkDeep} fontFamily={FONT_DISPLAY} fontSize="24" fontWeight="800">
          GOLD 999.9
        </text>
        {/* Shockwave rings */}
        <path d="M 22 64 Q 10 82 22 100" fill="none" stroke={FED_PALETTE.ruby} strokeWidth="5" strokeLinecap="round" />
        <path d="M 238 64 Q 250 82 238 100" fill="none" stroke={FED_PALETTE.ruby} strokeWidth="5" strokeLinecap="round" />
      </svg>

      <div style={{ textAlign: "center" }}>
        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 56, fontWeight: 800, color: FED_PALETTE.inkDeep }}>
          HIL SAKTA
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: FED_PALETTE.inkSlate }}>
          Aaj Raat Volatility
        </div>
      </div>
    </div>
  );
};
