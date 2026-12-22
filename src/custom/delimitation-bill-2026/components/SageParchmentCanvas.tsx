import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { noise2D } from "@remotion/noise";
import { PALETTE, SAFE } from "../theme";

export const SageParchmentCanvas: React.FC = () => {
  const frame = useCurrentFrame();

  const orb1X = Math.sin(frame * 0.018) * 34 + noise2D("x1", frame * 0.008, 0) * 18;
  const orb1Y = Math.cos(frame * 0.014) * 28;
  const orb2X = Math.cos(frame * 0.016) * 32;
  const orb2Y = Math.sin(frame * 0.019) * 30;
  const arcDrift = interpolate(frame, [0, 1308], [0, 36]);

  return (
    <AbsoluteFill
      data-el="SageParchmentCanvas"
      data-role="background"
      style={{
        background: `linear-gradient(170deg, ${PALETTE.bgBase} 0%, ${PALETTE.bgAlt} 52%, ${PALETTE.bgMint} 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Top atmospheric soft aura (subtle decorative only in top 300px, opacity <= 0.25) */}
      <div
        style={{
          position: "absolute",
          top: -90 + orb1Y,
          left: -110 + orb1X,
          width: 640,
          height: 640,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(10,123,86,0.14) 0%, rgba(10,123,86,0) 70%)`,
        }}
      />

      {/* Mid-right warm marigold glow */}
      <div
        style={{
          position: "absolute",
          top: 560 + orb2Y,
          right: -150 + orb2X,
          width: 620,
          height: 620,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(196,127,0,0.12) 0%, rgba(196,127,0,0) 70%)`,
        }}
      />

      {/* Bottom sage-terracotta glow (fills bottom 220px with gentle motion) */}
      <div
        style={{
          position: "absolute",
          bottom: -140 - orb1Y,
          left: 140 - orb2X,
          width: 780,
          height: 540,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(217,72,43,0.11) 0%, rgba(217,72,43,0) 72%)`,
        }}
      />

      {/* Subtle architectural Parliament hemicycle motif arcs (<= 0.18 opacity) */}
      <svg
        width={SAFE.width}
        height={SAFE.height}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, opacity: 0.16, pointerEvents: "none" }}
      >
        <defs>
          <pattern id="sageDots" width="52" height="52" patternUnits="userSpaceOnUse">
            <circle cx="26" cy="26" r="2.2" fill={PALETTE.forest} opacity="0.45" />
          </pattern>
        </defs>
        <rect width="1080" height="1920" fill="url(#sageDots)" />
        <g transform={`translate(0, ${arcDrift * 0.4})`}>
          <path
            d="M 140 1890 A 400 400 0 0 1 940 1890"
            fill="none"
            stroke={PALETTE.forest}
            strokeWidth="3"
            strokeDasharray="10 14"
          />
          <path
            d="M 220 1890 A 320 320 0 0 1 860 1890"
            fill="none"
            stroke={PALETTE.marigold}
            strokeWidth="2.5"
            strokeDasharray="6 12"
          />
        </g>
        {/* Top subtle decorative rings in top 300px (opacity <= 0.16) */}
        <circle cx="920" cy="140" r={95 + Math.sin(frame * 0.04) * 6} fill="none" stroke={PALETTE.forest} strokeWidth="2" />
        <circle cx="130" cy="180" r={64 + Math.cos(frame * 0.05) * 5} fill="none" stroke={PALETTE.terracotta} strokeWidth="2" />
      </svg>

      {/* Bottom edge subtle rolling botanical hill wave (decorative in bottom 220px) */}
      <svg
        width="1080"
        height="220"
        viewBox="0 0 1080 220"
        style={{ position: "absolute", bottom: 0, left: 0, opacity: 0.24, pointerEvents: "none" }}
      >
        <path
          d={`M0 120 Q 270 ${70 + Math.sin(frame * 0.04) * 14} 540 115 T 1080 100 L 1080 220 L 0 220 Z`}
          fill={PALETTE.forest}
        />
        <path
          d={`M0 155 Q 320 ${125 + Math.cos(frame * 0.035) * 12} 640 150 T 1080 140 L 1080 220 L 0 220 Z`}
          fill={PALETTE.borderDark}
        />
      </svg>
    </AbsoluteFill>
  );
};
