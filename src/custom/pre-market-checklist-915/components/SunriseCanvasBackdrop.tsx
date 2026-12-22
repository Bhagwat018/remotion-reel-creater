import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { noise2D } from "@remotion/noise";
import { PALETTE, SAFE } from "../theme";

export const SunriseCanvasBackdrop: React.FC<{ isMidpointDawn?: boolean }> = ({ isMidpointDawn = false }) => {
  const frame = useCurrentFrame();

  const orb1X = Math.sin(frame * 0.022) * 44 + noise2D("sx1", frame * 0.01, 0) * 20;
  const orb1Y = Math.cos(frame * 0.017) * 32;
  const orb2X = Math.cos(frame * 0.019) * 40;
  const orb2Y = Math.sin(frame * 0.023) * 34;
  const sunSweep = interpolate(frame, [0, 1316], [0, 68]);

  const bgGrad = isMidpointDawn
    ? `linear-gradient(165deg, #FFF7E6 0%, #FFE8BA 50%, #FFF3D9 100%)`
    : `linear-gradient(168deg, ${PALETTE.bgWarm} 0%, ${PALETTE.bgButter} 48%, ${PALETTE.bgSky} 100%)`;

  return (
    <AbsoluteFill
      data-el="SunriseCanvasBackdrop"
      data-role="background"
      style={{
        background: bgGrad,
        overflow: "hidden",
      }}
    >
      {/* Top atmospheric soft dawn glow (decorative only inside top 300px, opacity <= 0.24) */}
      <div
        style={{
          position: "absolute",
          top: -110 + orb1Y,
          left: -90 + orb1X,
          width: 680,
          height: 680,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(234,88,12,0.16) 0%, rgba(234,88,12,0) 70%)",
        }}
      />

      {/* Mid-right cerulean morning sky wash */}
      <div
        style={{
          position: "absolute",
          top: 520 + orb2Y,
          right: -130 + orb2X,
          width: 660,
          height: 660,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(2,132,199,0.13) 0%, rgba(2,132,199,0) 70%)",
        }}
      />

      {/* Bottom jade-amber warm drift (keeps bottom 220px active) */}
      <div
        style={{
          position: "absolute",
          bottom: -140 - orb1Y,
          left: 120 - orb2X,
          width: 820,
          height: 540,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(5,150,105,0.12) 0%, rgba(5,150,105,0) 72%)",
        }}
      />

      {/* Subtle geometric morning clock & horizon rays (opacity 0.16) */}
      <svg
        width={SAFE.width}
        height={SAFE.height}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, opacity: 0.16, pointerEvents: "none" }}
      >
        <defs>
          <pattern id="sunriseGrid" width="56" height="56" patternUnits="userSpaceOnUse">
            <path d="M 56 0 L 0 0 0 56" fill="none" stroke={PALETTE.amber} strokeWidth="1.2" opacity="0.35" />
          </pattern>
        </defs>
        <rect width="1080" height="1920" fill="url(#sunriseGrid)" />

        {/* Top-safe subtle corner horizon rings (opacity <= 0.20) */}
        <circle
          cx="935"
          cy="145"
          r={88 + Math.sin(frame * 0.045) * 7}
          fill="none"
          stroke={PALETTE.tangerine}
          strokeWidth="2.5"
          strokeDasharray="10 10"
        />
        <circle
          cx="125"
          cy="170"
          r={58 + Math.cos(frame * 0.05) * 6}
          fill="none"
          stroke={PALETTE.cerulean}
          strokeWidth="2.5"
        />

        {/* Bottom horizon sun arcs (decorative in bottom 220px) */}
        <g transform={`translate(0, ${Math.sin(frame * 0.025) * 10 - sunSweep * 0.15})`}>
          <path
            d="M 110 1900 A 430 430 0 0 1 970 1900"
            fill="none"
            stroke={PALETTE.tangerine}
            strokeWidth="3"
            strokeDasharray="12 12"
          />
          <path
            d="M 220 1900 A 320 320 0 0 1 860 1900"
            fill="none"
            stroke={PALETTE.cerulean}
            strokeWidth="2.5"
            strokeDasharray="8 12"
          />
        </g>
      </svg>

      {/* Bottom edge rolling morning band (keeps bottom 220px moving & bright) */}
      <svg
        width="1080"
        height="220"
        viewBox="0 0 1080 220"
        style={{ position: "absolute", bottom: 0, left: 0, opacity: 0.24, pointerEvents: "none" }}
      >
        <path
          d={`M0,125 Q270,${70 + Math.sin(frame * 0.045) * 20} 540,120 T1080,105 L1080,220 L0,220 Z`}
          fill={PALETTE.tangerineSoft}
        />
        <path
          d={`M0,165 Q320,${115 + Math.cos(frame * 0.038) * 16} 700,155 T1080,150 L1080,220 L0,220 Z`}
          fill={PALETTE.ceruleanSoft}
        />
      </svg>
    </AbsoluteFill>
  );
};
