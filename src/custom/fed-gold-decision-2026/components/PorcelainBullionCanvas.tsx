import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { noise2D } from "@remotion/noise";
import { CANVAS_SAFE, FED_PALETTE } from "../theme";

export const PorcelainBullionCanvas: React.FC = () => {
  const frame = useCurrentFrame();

  const orbGoldX = Math.sin(frame * 0.017) * 38 + noise2D("gx", frame * 0.008, 0) * 18;
  const orbGoldY = Math.cos(frame * 0.015) * 32;
  const orbCobaltX = Math.cos(frame * 0.014) * 34;
  const orbCobaltY = Math.sin(frame * 0.019) * 36;
  const compassSpin = (frame * 0.35) % 360;
  const driftY = interpolate(frame, [0, 1239], [0, 44]);

  return (
    <AbsoluteFill
      data-el="PorcelainBullionCanvas"
      data-role="background"
      style={{
        background: `linear-gradient(168deg, ${FED_PALETTE.bgIce} 0%, ${FED_PALETTE.bgMist} 52%, ${FED_PALETTE.bgChampagne} 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Top-left subtle cobalt aura (opacity <= 0.25 in top 300px) */}
      <div
        style={{
          position: "absolute",
          top: -110 + orbCobaltY,
          left: -90 + orbCobaltX,
          width: 620,
          height: 620,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(22,58,112,0.13) 0%, rgba(22,58,112,0) 70%)",
        }}
      />

      {/* Mid-right warm bullion glow */}
      <div
        style={{
          position: "absolute",
          top: 520 + orbGoldY,
          right: -130 + orbGoldX,
          width: 640,
          height: 640,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(201,122,0,0.14) 0%, rgba(201,122,0,0) 72%)",
        }}
      />

      {/* Bottom-left soft ruby-amber mist (fills bottom 220px smoothly) */}
      <div
        style={{
          position: "absolute",
          bottom: -150 - orbGoldY,
          left: 110 - orbCobaltX,
          width: 780,
          height: 520,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(200,30,58,0.10) 0%, rgba(200,30,58,0) 72%)",
        }}
      />

      {/* Recurring Motif: Dual-orbit Bullion & Rate Compass SVG + Grid */}
      <svg
        width={CANVAS_SAFE.width}
        height={CANVAS_SAFE.height}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, opacity: 0.2, pointerEvents: "none" }}
      >
        <defs>
          <pattern id="fedMicroGrid" width="48" height="48" patternUnits="userSpaceOnUse">
            <circle cx="24" cy="24" r="2" fill={FED_PALETTE.cobalt} opacity="0.4" />
          </pattern>
        </defs>
        <rect width="1080" height="1920" fill="url(#fedMicroGrid)" />

        {/* Left & right margin kinetic ruler ticks (keeps 48px edges alive) */}
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((idx) => {
          const yPos = 340 + idx * 105 + ((frame * 0.9) % 105);
          return (
            <g key={idx} opacity="0.45">
              <line x1="8" y1={yPos} x2="30" y2={yPos} stroke={FED_PALETTE.bullion} strokeWidth="3" strokeLinecap="round" />
              <line x1="1050" y1={yPos} x2="1072" y2={yPos} stroke={FED_PALETTE.cobalt} strokeWidth="3" strokeLinecap="round" />
            </g>
          );
        })}

        {/* Top decorative compass rings (<= 0.20 opacity inside top 300px) */}
        <g transform={`translate(930, 140) rotate(${compassSpin})`}>
          <circle cx="0" cy="0" r="88" fill="none" stroke={FED_PALETTE.bullion} strokeWidth="2.5" strokeDasharray="10 12" />
          <circle cx="0" cy="0" r="56" fill="none" stroke={FED_PALETTE.cobalt} strokeWidth="2" />
        </g>
        <g transform={`translate(145, 165) rotate(${-compassSpin * 0.8})`}>
          <circle cx="0" cy="0" r="64" fill="none" stroke={FED_PALETTE.cobalt} strokeWidth="2" strokeDasharray="8 10" />
        </g>

        {/* Bottom concentric compass arcs */}
        <g transform={`translate(0, ${driftY * 0.35})`}>
          <path d="M 120 1900 A 420 420 0 0 1 960 1900" fill="none" stroke={FED_PALETTE.cobalt} strokeWidth="3" strokeDasharray="12 14" />
          <path d="M 220 1900 A 320 320 0 0 1 860 1900" fill="none" stroke={FED_PALETTE.bullion} strokeWidth="2.5" strokeDasharray="6 12" />
        </g>
      </svg>

      {/* Bottom 220px moving bullion horizon wave */}
      <svg
        width="1080"
        height="220"
        viewBox="0 0 1080 220"
        style={{ position: "absolute", bottom: 0, left: 0, opacity: 0.24, pointerEvents: "none" }}
      >
        <path
          d={`M0 115 Q 270 ${65 + Math.sin(frame * 0.045) * 16} 540 110 T 1080 95 L 1080 220 L 0 220 Z`}
          fill={FED_PALETTE.cobalt}
        />
        <path
          d={`M0 155 Q 320 ${125 + Math.cos(frame * 0.04) * 14} 640 150 T 1080 140 L 1080 220 L 0 220 Z`}
          fill={FED_PALETTE.bullion}
        />
      </svg>
    </AbsoluteFill>
  );
};
