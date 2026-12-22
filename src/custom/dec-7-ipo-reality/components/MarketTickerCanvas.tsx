import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { noise2D } from "@remotion/noise";
import { PALETTE, SAFE } from "../theme";

export const MarketTickerCanvas: React.FC<{ tint?: string }> = ({ tint = PALETTE.bgSand }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const driftX1 = Math.sin(frame * 0.022) * 38 + noise2D("bx1", frame * 0.009, 0) * 20;
  const driftY1 = Math.cos(frame * 0.017) * 30;
  const driftX2 = Math.cos(frame * 0.019) * 34;
  const driftY2 = Math.sin(frame * 0.021) * 32;
  const lineShift = interpolate(frame, [0, Math.max(300, durationInFrames)], [0, 80]);

  return (
    <AbsoluteFill
      data-el="MarketTickerCanvas"
      data-role="background"
      style={{
        background: `linear-gradient(168deg, ${PALETTE.bgBase} 0%, ${tint} 56%, ${PALETTE.bgSkyTint} 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Top ambient aura (decorative only in top 300px, opacity <= 0.22) */}
      <div
        style={{
          position: "absolute",
          top: -80 + driftY1,
          right: -90 + driftX1,
          width: 620,
          height: 620,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(43,52,184,0.12) 0%, rgba(43,52,184,0) 70%)",
        }}
      />

      {/* Mid-left warm saffron aura */}
      <div
        style={{
          position: "absolute",
          top: 520 + driftY2,
          left: -140 + driftX2,
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(217,130,11,0.11) 0%, rgba(217,130,11,0) 72%)",
        }}
      />

      {/* Bottom ambient emerald glow */}
      <div
        style={{
          position: "absolute",
          bottom: -110 - driftY1,
          right: 80 - driftX2,
          width: 760,
          height: 520,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(11,138,95,0.12) 0%, rgba(11,138,95,0) 70%)",
        }}
      />

      {/* Subtle architectural market grid + drifting geometric price motif (opacity <= 0.16) */}
      <svg
        width={SAFE.width}
        height={SAFE.height}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, opacity: 0.16, pointerEvents: "none" }}
      >
        <defs>
          <pattern id="alabasterMarketGrid" width="56" height="56" patternUnits="userSpaceOnUse">
            <path d="M 56 0 L 0 0 0 56" fill="none" stroke={PALETTE.indigo} strokeWidth="1" opacity="0.28" />
            <circle cx="0" cy="0" r="2" fill={PALETTE.indigo} opacity="0.45" />
          </pattern>
        </defs>
        <rect width="1080" height="1920" fill="url(#alabasterMarketGrid)" />

        {/* Subtle decorative corner ring in top 300px */}
        <circle
          cx="150"
          cy="145"
          r={72 + Math.sin(frame * 0.045) * 6}
          fill="none"
          stroke={PALETTE.indigo}
          strokeWidth="2.5"
          strokeDasharray="10 10"
        />
        <circle
          cx="930"
          cy="190"
          r={56 + Math.cos(frame * 0.05) * 5}
          fill="none"
          stroke={PALETTE.vermilion}
          strokeWidth="2"
        />

        {/* Subtle bottom market wave inside bottom 220px */}
        <g transform={`translate(${-lineShift * 0.5}, 0)`}>
          <path
            d="M 0 1775 Q 180 1720, 360 1770 T 720 1760 T 1080 1745 T 1440 1770"
            fill="none"
            stroke={PALETTE.indigo}
            strokeWidth="3.5"
          />
          <path
            d="M 0 1825 Q 200 1790, 400 1835 T 800 1810 T 1200 1830"
            fill="none"
            stroke={PALETTE.jade}
            strokeWidth="2.5"
            strokeDasharray="8 12"
          />
        </g>
      </svg>

      {/* Bottom warm gradient edge inside bottom 220px */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 180,
          background: "linear-gradient(to top, rgba(43,52,184,0.06), rgba(43,52,184,0))",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
