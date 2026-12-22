import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { PALETTE } from "../theme";

interface BackgroundCanvasProps {
  accent?: string;
  secondary?: string;
}

/**
 * Full-bleed animated light background (Alabaster-Ice + drifting Fintech Credit Hexagons + soft ambient orbs).
 * Keeps opacity <= 0.28 across top (0-300px) and bottom (1620-1920px) platform UI zones.
 */
export const BackgroundCanvas: React.FC<BackgroundCanvasProps> = ({
  accent = PALETTE.royal,
  secondary = PALETTE.emerald,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const orb1X = interpolate(Math.sin(frame * 0.025), [-1, 1], [-80, 140]);
  const orb1Y = interpolate(Math.cos(frame * 0.02), [-1, 1], [120, 420]);
  const orb2X = interpolate(Math.cos(frame * 0.022), [-1, 1], [600, 860]);
  const orb2Y = interpolate(Math.sin(frame * 0.028), [-1, 1], [1050, 1450]);
  const gridShiftY = (frame * 0.8) % 64;
  const hexRot = (frame * 0.45) % 360;
  const bandSweep = interpolate(frame % 180, [0, 180], [-200, 1280]);

  const progress = Math.min(1, frame / Math.max(1, durationInFrames));

  return (
    <AbsoluteFill
      data-role="bg"
      style={{
        background: `linear-gradient(165deg, ${PALETTE.bgBase} 0%, ${PALETTE.bgTint} 52%, ${PALETTE.bgSky} 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Subtle drifting ambient color orbs */}
      <div
        style={{
          position: "absolute",
          left: orb1X,
          top: orb1Y,
          width: 620,
          height: 620,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accent}22 0%, transparent 70%)`,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: orb2X,
          top: orb2Y,
          width: 680,
          height: 680,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${secondary}1E 0%, transparent 72%)`,
          pointerEvents: "none",
        }}
      />

      {/* Full-bleed subtle moving dot-matrix ledger across entire canvas (incl. top 300 & bottom 220 bands) */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, opacity: 0.24, pointerEvents: "none" }}
      >
        <defs>
          <pattern
            id="fibe-dot-grid"
            width="64"
            height="64"
            patternUnits="userSpaceOnUse"
            patternTransform={`translate(0 ${gridShiftY})`}
          >
            <circle cx="16" cy="16" r="2.2" fill={PALETTE.muted} />
            <path d="M48 12 L52 16 L48 20 L44 16 Z" fill={accent} opacity="0.55" />
          </pattern>
        </defs>
        <rect width="1080" height="1920" fill="url(#fibe-dot-grid)" />
      </svg>

      {/* Subtle diagonal shimmer ribbon for continuous pixel motion */}
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: bandSweep,
          width: 240,
          background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.42), transparent)",
          transform: "skewX(-18deg)",
          opacity: 0.35,
          pointerEvents: "none",
        }}
      />

      {/* Recurring Motif: subtle floating geometric Credit Vault Hexagons (opacity <= 0.22 in edge/UI zones) */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <g
          transform={`translate(950, 170) rotate(${hexRot})`}
          opacity="0.22"
        >
          <polygon
            points="0,-54 47,-27 47,27 0,54 -47,27 -47,-27"
            fill="none"
            stroke={accent}
            strokeWidth="3"
          />
          <circle cx="0" cy="0" r="18" fill="none" stroke={secondary} strokeWidth="2.5" />
        </g>

        <g
          transform={`translate(110, 1790) rotate(${-hexRot * 0.8})`}
          opacity="0.22"
        >
          <polygon
            points="0,-64 55,-32 55,32 0,64 -55,32 -55,-32"
            fill="none"
            stroke={secondary}
            strokeWidth="3"
          />
        </g>

        <g
          transform={`translate(945, 1785) rotate(${hexRot * 0.6})`}
          opacity="0.2"
        >
          <rect
            x="-36"
            y="-36"
            width="72"
            height="72"
            rx="16"
            fill="none"
            stroke={accent}
            strokeWidth="2.5"
          />
        </g>

        {/* Subtle progress bar strip along y=1894 (bottom safe band decorative line, opacity 0.25) */}
        <rect x="64" y="1888" width="952" height="6" rx="3" fill={PALETTE.border} opacity="0.28" />
        <rect
          x="64"
          y="1888"
          width={952 * progress}
          height="6"
          rx="3"
          fill={accent}
          opacity="0.28"
        />
      </svg>
    </AbsoluteFill>
  );
};
