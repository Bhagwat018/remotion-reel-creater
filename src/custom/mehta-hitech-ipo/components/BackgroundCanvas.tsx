import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { PALETTE } from "../theme";

export const BackgroundCanvas: React.FC<{ accent?: string }> = ({ accent = PALETTE.indigo }) => {
  const frame = useCurrentFrame();
  const driftX = Math.sin(frame * 0.025) * 40;
  const driftY = Math.cos(frame * 0.02) * 35;
  const gridOffset = (frame * 0.6) % 48;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgBase, overflow: "hidden" }}>
      {/* Soft drifting radial blobs */}
      <div
        style={{
          position: "absolute",
          top: 180 + driftY,
          left: -120 + driftX,
          width: 680,
          height: 680,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${PALETTE.bgTintA} 0%, transparent 70%)`,
          opacity: 0.9,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 220 - driftY,
          right: -140 - driftX,
          width: 720,
          height: 720,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${PALETTE.bgTintB} 0%, transparent 70%)`,
          opacity: 0.85,
        }}
      />
      {/* Subtle moving dot grid */}
      <div
        style={{
          position: "absolute",
          inset: -48,
          backgroundImage: `radial-gradient(${accent}22 2px, transparent 2px)`,
          backgroundSize: "48px 48px",
          transform: `translate(${gridOffset}px, ${gridOffset * 0.5}px)`,
        }}
      />
      {/* Top-edge decorative laser-corner brackets (opacity <= 0.25, decorative only) */}
      <svg
        width="1080"
        height="1920"
        style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: 0.22 }}
      >
        <path d="M 48 90 L 48 48 L 90 48" fill="none" stroke={accent} strokeWidth="4" />
        <path d="M 1032 90 L 1032 48 L 990 48" fill="none" stroke={accent} strokeWidth="4" />
        <path d="M 48 1830 L 48 1872 L 90 1872" fill="none" stroke={accent} strokeWidth="4" />
        <path d="M 1032 1830 L 1032 1872 L 990 1872" fill="none" stroke={accent} strokeWidth="4" />
      </svg>
    </AbsoluteFill>
  );
};
