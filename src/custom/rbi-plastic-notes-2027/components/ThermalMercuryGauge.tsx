import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useTickerNumber, useWordCue } from "../motion";

export const ThermalMercuryGauge: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const temp = useTickerNumber(elapsed, 35, 120, 26);
  const mercH = interpolate(elapsed, [0, 26], [80, 360], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div
      data-el="ThermalMercuryGauge"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 792,
        pointerEvents: "none",
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxTrigger file="switch.wav" volume={0.14} />

      {/* Left Vertical Thermometer Pillar (0..792) */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 330,
          height: 792,
          backgroundColor: PALETTE.card,
          borderRadius: 34,
          border: `4px solid ${PALETTE.vermilion}`,
          boxShadow: `10px 10px 0px ${PALETTE.darkBorder}`,
          padding: 36,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 700, color: PALETTE.vermilion }}>
          HEAT METER
        </div>
        <svg width="160" height="460" viewBox="0 0 160 460">
          <rect x="58" y="18" width="44" height="360" rx="22" fill={PALETTE.vermilionSoft} stroke={PALETTE.darkBorder} strokeWidth="5" />
          <rect x="66" y={378 - mercH} width="28" height={mercH} rx="14" fill={PALETTE.vermilion} />
          <circle cx="80" cy="400" r="44" fill={PALETTE.vermilion} stroke={PALETTE.darkBorder} strokeWidth="5" />
        </svg>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 64, fontWeight: 800, color: PALETTE.vermilion, fontVariantNumeric: "tabular-nums" }}>
          {temp}°C+
        </div>
      </div>

      {/* Top-Right Banner (0..190) leaving Mid-Right (214..792) for PolymerShrinkDemoCard */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 354,
          width: 630,
          height: 190,
          backgroundColor: PALETTE.ochreSoft,
          borderRadius: 30,
          border: `4px solid ${PALETTE.ochre}`,
          padding: "28px 36px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <div style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 700, color: PALETTE.ochre }}>
          BOPP THERMOPLASTIC FACT
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 42, fontWeight: 800, color: PALETTE.ink }}>
          Tez Garmi Ka Asar
        </div>
      </div>
    </div>
  );
};
