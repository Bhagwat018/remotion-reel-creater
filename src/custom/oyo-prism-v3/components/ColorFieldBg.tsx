import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { FieldKey, PALETTE } from "../tokens";

export const ColorFieldBg: React.FC<{ field: FieldKey }> = ({ field }) => {
  const frame = useCurrentFrame();
  const f = PALETTE.fields[field];
  const driftX = Math.sin(frame * 0.03) * 18;
  const driftY = Math.cos(frame * 0.025) * 18;
  const rot = interpolate(frame, [0, 90], [0, 6]);

  return (
    <AbsoluteFill data-el="ColorFieldBg" data-role="bg" style={{ backgroundColor: f.bg, overflow: "hidden" }}>
      {/* Bold >30% Color Panel */}
      <div
        data-el="BgColorPanel"
        data-role="bg"
        style={{
          position: "absolute",
          top: -120 + driftY * 0.3,
          right: -140 + driftX * 0.3,
          width: 820,
          height: 1180,
          backgroundColor: f.panel,
          borderRadius: 120,
          transform: `rotate(${-12 + rot * 0.4}deg)`,
          border: `6px solid ${PALETTE.ink}`,
        }}
      />
      {/* Bottom Bleed Circle */}
      <div
        data-el="BgCircleDecor"
        data-role="decor"
        style={{
          position: "absolute",
          bottom: -240 - driftY * 0.4,
          left: -180 + driftX * 0.4,
          width: 680,
          height: 680,
          borderRadius: "50%",
          backgroundColor: f.panel,
          border: `6px solid ${PALETTE.ink}`,
          opacity: 0.75,
        }}
      />
      {/* Subtle Editorial Dot Grid */}
      <svg
        data-el="BgDotGrid"
        data-role="bg"
        width="1080"
        height="1920"
        style={{ position: "absolute", inset: 0, opacity: 0.12, pointerEvents: "none" }}
      >
        <defs>
          <pattern id={`dots-${field}`} width="48" height="48" patternUnits="userSpaceOnUse">
            <circle cx="12" cy="12" r="3" fill={PALETTE.ink} />
          </pattern>
        </defs>
        <rect width="1080" height="1920" fill={`url(#dots-${field})`} />
      </svg>
    </AbsoluteFill>
  );
};
