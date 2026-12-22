import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { noise2D } from "@remotion/noise";
import { PALETTE, SAFE } from "../theme";

export const AlabasterSecurityCanvas: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const orbA_X = Math.sin(frame * 0.017) * 38 + noise2D("ax", frame * 0.007, 0) * 16;
  const orbA_Y = Math.cos(frame * 0.013) * 30;
  const orbB_X = Math.cos(frame * 0.015) * 34;
  const orbB_Y = Math.sin(frame * 0.018) * 32;
  const threadShift = interpolate(frame, [0, Math.max(1, durationInFrames)], [0, 48]);

  return (
    <AbsoluteFill
      data-el="AlabasterSecurityCanvas"
      data-role="background"
      style={{
        background: `linear-gradient(168deg, ${PALETTE.bgBase} 0%, ${PALETTE.bgPearl} 54%, ${PALETTE.bgSand} 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Subtle top sapphire aura (opacity <= 0.25) */}
      <div
        style={{
          position: "absolute",
          top: -110 + orbA_Y,
          left: -90 + orbA_X,
          width: 650,
          height: 650,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(30,64,175,0.12) 0%, rgba(30,64,175,0) 70%)",
        }}
      />

      {/* Mid-right ochre security shimmer */}
      <div
        style={{
          position: "absolute",
          top: 600 + orbB_Y,
          right: -140 + orbB_X,
          width: 620,
          height: 620,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(180,83,9,0.11) 0%, rgba(180,83,9,0) 70%)",
        }}
      />

      {/* Bottom jade polymer aura (fills bottom 220px softly) */}
      <div
        style={{
          position: "absolute",
          bottom: -130 - orbA_Y,
          left: 160 - orbB_X,
          width: 780,
          height: 520,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(5,122,85,0.12) 0%, rgba(5,122,85,0) 72%)",
        }}
      />

      {/* Recurring Banknote Guilloche Lattice & Watermark Rings (opacity <= 0.16) */}
      <svg
        width={SAFE.width}
        height={SAFE.height}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, opacity: 0.16, pointerEvents: "none" }}
      >
        <defs>
          <pattern id="currencyGrid" width="56" height="56" patternUnits="userSpaceOnUse">
            <circle cx="28" cy="28" r="2.1" fill={PALETTE.sapphire} opacity="0.45" />
            <path d="M 0 28 L 56 28" stroke={PALETTE.stoneBorder} strokeWidth="0.6" opacity="0.35" />
          </pattern>
        </defs>
        <rect width="1080" height="1920" fill="url(#currencyGrid)" />

        {/* Subtle decorative circles in top 300px (opacity <= 0.16) */}
        <circle cx="910" cy="145" r={88 + Math.sin(frame * 0.04) * 6} fill="none" stroke={PALETTE.sapphire} strokeWidth="2" />
        <circle cx="150" cy="175" r={60 + Math.cos(frame * 0.05) * 5} fill="none" stroke={PALETTE.ochre} strokeWidth="2" />

        {/* Side vertical micro security thread lines (keeps left/right 48px active) */}
        <line
          x1="22"
          y1="0"
          x2="22"
          y2="1920"
          stroke={PALETTE.sapphire}
          strokeWidth="3"
          strokeDasharray="18 14"
          strokeDashoffset={-threadShift * 2}
        />
        <line
          x1="1058"
          y1="0"
          x2="1058"
          y2="1920"
          stroke={PALETTE.jade}
          strokeWidth="3"
          strokeDasharray="18 14"
          strokeDashoffset={threadShift * 2}
        />
      </svg>

      {/* Bottom decorative currency wave (fills bottom 220px smoothly) */}
      <svg
        width="1080"
        height="220"
        viewBox="0 0 1080 220"
        style={{ position: "absolute", bottom: 0, left: 0, opacity: 0.25, pointerEvents: "none" }}
      >
        <path
          d={`M0 118 Q 270 ${68 + Math.sin(frame * 0.04) * 14} 540 112 T 1080 96 L 1080 220 L 0 220 Z`}
          fill={PALETTE.sapphire}
        />
        <path
          d={`M0 156 Q 340 ${126 + Math.cos(frame * 0.036) * 12} 680 152 T 1080 138 L 1080 220 L 0 220 Z`}
          fill={PALETTE.jade}
        />
      </svg>
    </AbsoluteFill>
  );
};
