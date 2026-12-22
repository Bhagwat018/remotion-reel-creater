import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { noise2D } from "@remotion/noise";
import { PALETTE } from "../theme";

export const PorcelainShieldCanvas: React.FC<{
  tint?: string;
  accent?: string;
}> = ({ tint = PALETTE.bgPorcelain, accent = PALETTE.cerulean }) => {
  const frame = useCurrentFrame();

  const orb1X = 180 + noise2D("orb1x", frame * 0.008, 0) * 90;
  const orb1Y = 520 + noise2D("orb1y", 0, frame * 0.008) * 110;
  const orb2X = 860 + noise2D("orb2x", frame * 0.009, 1) * 95;
  const orb2Y = 1280 + noise2D("orb2y", 1, frame * 0.009) * 110;
  const ringRot = interpolate(frame, [0, 300], [0, 360]);

  return (
    <AbsoluteFill style={{ backgroundColor: tint, overflow: "hidden" }}>
      {/* Soft drifting pastel ambient blobs (low opacity so top 300px stays decorative only) */}
      <div
        style={{
          position: "absolute",
          left: orb1X - 240,
          top: orb1Y - 240,
          width: 480,
          height: 480,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accent}22 0%, transparent 70%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: orb2X - 260,
          top: orb2Y - 260,
          width: 520,
          height: 520,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${PALETTE.jade}1C 0%, transparent 72%)`,
        }}
      />

      {/* Drifting geometric grid dots */}
      <svg
        width={1080}
        height={1920}
        style={{ position: "absolute", inset: 0, opacity: 0.24, pointerEvents: "none" }}
      >
        {Array.from({ length: 12 }).map((_, r) =>
          Array.from({ length: 7 }).map((__, c) => {
            const x = 75 + c * 155 + Math.sin(frame * 0.03 + r) * 5;
            const y = 110 + r * 155 + Math.cos(frame * 0.03 + c) * 5;
            return (
              <circle
                key={`${r}-${c}`}
                cx={x}
                cy={y}
                r={3.5}
                fill={PALETTE.inkMuted}
                opacity={0.38}
              />
            );
          })
        )}

        {/* Recurring Hexagonal Shield Motif watermark */}
        <g
          transform={`translate(920, 1680) rotate(${ringRot * 0.15})`}
          opacity={0.14}
          stroke={accent}
          strokeWidth={3}
          fill="none"
        >
          <polygon points="0,-130 112,-65 112,65 0,130 -112,65 -112,-65" />
          <polygon points="0,-92 80,-46 80,46 0,92 -80,46 -80,-46" strokeDasharray="10 8" />
        </g>

        {/* Left-bleeding geometric accent rings */}
        <g transform={`translate(-30, 860) rotate(${-ringRot * 0.12})`} opacity={0.14}>
          <circle r={175} fill="none" stroke={accent} strokeWidth={3} strokeDasharray="16 14" />
          <circle r={120} fill="none" stroke={PALETTE.tangerine} strokeWidth={2.5} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
