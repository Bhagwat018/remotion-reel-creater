import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { noise2D } from "@remotion/noise";
import { PALETTE, SAFE } from "../theme";

export const LedgerAtmosphereBg: React.FC<{
  tint?: string;
  accent?: string;
}> = ({ tint = PALETTE.bgBase, accent = PALETTE.ultramarine }) => {
  const frame = useCurrentFrame();

  const orb1X = 180 + noise2D("orb1x", frame * 0.008, 0) * 140;
  const orb1Y = 580 + noise2D("orb1y", 0, frame * 0.008) * 180;
  const orb2X = 880 + noise2D("orb2x", frame * 0.007, 1.5) * 150;
  const orb2Y = 1280 + noise2D("orb2y", 1.5, frame * 0.007) * 170;
  const gridShiftX = (frame * 0.55) % 56;
  const gridShiftY = (frame * 0.35) % 56;
  const wavePhase = frame * 0.04;
  const ringRot = frame * 0.35;

  const wavePathBottom = [
    `M 0 ${1740 + Math.sin(wavePhase) * 18}`,
    `Q 270 ${1695 + Math.cos(wavePhase * 0.9) * 24}, 540 ${1745 + Math.sin(wavePhase + 1) * 18}`,
    `T 1080 ${1735 + Math.cos(wavePhase) * 20}`,
    `L 1080 1920 L 0 1920 Z`,
  ].join(" ");

  const bandOpacity = interpolate(Math.sin(frame * 0.06), [-1, 1], [0.16, 0.28]);

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(170deg, ${tint} 0%, ${PALETTE.bgWash} 52%, ${tint} 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Subtle drifting architectural dot-grid across full bleed */}
      <svg
        width={SAFE.width}
        height={SAFE.height}
        style={{ position: "absolute", inset: 0, opacity: 0.45 }}
      >
        <defs>
          <pattern
            id="swpLedgerDots"
            width="56"
            height="56"
            patternUnits="userSpaceOnUse"
            patternTransform={`translate(${gridShiftX}, ${gridShiftY})`}
          >
            <circle cx="8" cy="8" r="2.2" fill={PALETTE.border} />
            <path d="M 36 0 V 14 M 29 7 H 43" stroke={PALETTE.border} strokeWidth="1.2" opacity="0.55" />
          </pattern>
        </defs>
        <rect width={SAFE.width} height={SAFE.height} fill="url(#swpLedgerDots)" />
      </svg>

      {/* Soft drifting pastel ambient orbs (strictly low opacity in top 300px) */}
      <div
        style={{
          position: "absolute",
          left: orb1X - 320,
          top: orb1Y - 320,
          width: 640,
          height: 640,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accent}24 0%, transparent 70%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: orb2X - 300,
          top: orb2Y - 300,
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${PALETTE.jade}22 0%, transparent 70%)`,
        }}
      />

      {/* Side-margin vertical ledger guide rails (fills left/right 48px subtly without clutter) */}
      <svg
        width={SAFE.width}
        height={SAFE.height}
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <line
          x1="24"
          y1="320"
          x2="24"
          y2="1680"
          stroke={accent}
          strokeWidth="2"
          strokeDasharray="10 14"
          strokeDashoffset={-frame * 1.4}
          opacity="0.24"
        />
        <line
          x1="1056"
          y1="320"
          x2="1056"
          y2="1680"
          stroke={PALETTE.jade}
          strokeWidth="2"
          strokeDasharray="10 14"
          strokeDashoffset={frame * 1.4}
          opacity="0.24"
        />

        {/* Rotating faint coin-vault motif watermark behind safe center */}
        <g transform={`translate(540, 860) rotate(${ringRot})`} opacity="0.09">
          <circle cx="0" cy="0" r="410" fill="none" stroke={accent} strokeWidth="3" strokeDasharray="24 18" />
          <circle cx="0" cy="0" r="320" fill="none" stroke={PALETTE.ink} strokeWidth="2" strokeDasharray="12 16" />
        </g>

        {/* Ambient wave ribbon in bottom 220px safe zone */}
        <path d={wavePathBottom} fill={accent} opacity={bandOpacity} />
      </svg>

      {/* Top-safe area y=0..300 remains strictly pure background (<=0.18 ambient wash only) */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: SAFE.width,
          height: 280,
          background: `linear-gradient(180deg, ${tint} 0%, ${tint}00 100%)`,
          opacity: 0.75,
        }}
      />
    </AbsoluteFill>
  );
};
