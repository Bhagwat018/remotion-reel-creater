import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useWordCue } from "../motion";

export const HotIronHazardSvg: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const waveY = Math.sin(elapsed * 0.25) * 6;
  const shakeX = Math.sin(elapsed * 0.6) * (elapsed < 10 ? 5 : 1);

  return (
    <div
      data-el="HotIronHazardSvg"
      style={{
        position: "absolute",
        top: 234,
        left: 0,
        width: 516,
        height: 558,
        backgroundColor: PALETTE.vermilionSoft,
        borderRadius: 30,
        border: `4px solid ${PALETTE.vermilion}`,
        boxShadow: `10px 10px 0px ${PALETTE.darkBorder}`,
        padding: 40,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        transform: `scale(${spr}) translateX(${shakeX}px)`,
        opacity: spr,
      }}
    >
      <SfxTrigger file="whoosh.mp3" volume={0.14} />
      <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.vermilion }}>
        DIRECT HEAT HAZARD
      </div>
      <svg width="430" height="300" viewBox="0 0 430 300">
        {/* Hot Iron Silhouette */}
        <path d="M 70 155 L 320 155 C 365 155 390 190 390 212 L 50 212 C 50 185 60 155 70 155 Z" fill={PALETTE.darkBorder} />
        <path d="M 110 155 L 145 88 L 285 88 L 270 155" fill="none" stroke={PALETTE.darkBorder} strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" />
        {/* Glowing Soleplate */}
        <rect x="46" y="212" width="348" height="22" rx="10" fill={PALETTE.vermilion} />
        {/* Rising Heat Waves */}
        {[110, 195, 280].map((x, idx) => (
          <path
            key={x}
            d={`M ${x} ${250 + waveY} Q ${x + 15} 265 ${x} 280`}
            fill="none"
            stroke={PALETTE.ochre}
            strokeWidth="6"
            strokeLinecap="round"
            opacity={0.7 + idx * 0.1}
          />
        ))}
      </svg>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 38, fontWeight: 800, color: PALETTE.vermilion }}>
        Garm Press = Danger!
      </div>
    </div>
  );
};
