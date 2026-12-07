import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DISPLAY_FONT, BODY_FONT, PALETTE } from "../tokens";
import { StickerCard } from "./StickerCard";

export const OYOKeycardSlam: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 12, stiffness: 160 } });
  const scale = interpolate(s, [0, 1], [0.6, 1]);
  const floatY = Math.sin(frame * 0.12) * 8;

  return (
    <StickerCard
      name="OYOKeycardSlam"
      role="hero"
      bg={PALETTE.cream}
      style={{
        position: "absolute",
        left: 72,
        top: 235,
        width: 868,
        height: 540,
        padding: 36,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        transform: `scale(${scale}) translateY(${floatY}px)`,
      }}
    >
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: DISPLAY_FONT, fontWeight: 800, fontSize: 156, lineHeight: 0.92, color: PALETTE.crimson }}>
          OYO
        </div>
        <div style={{ fontFamily: DISPLAY_FONT, fontWeight: 800, fontSize: 112, lineHeight: 1.0, color: PALETTE.ink, marginTop: 8 }}>
          PROFIT?
        </div>
        <div style={{ fontFamily: BODY_FONT, fontWeight: 700, fontSize: 56, color: PALETTE.cobalt, marginTop: 14 }}>
          LOG BOLTE THE...
        </div>
      </div>
      {/* Custom SVG Hotel Keycard >=300px */}
      <svg width="310" height="360" viewBox="0 0 310 360">
        <rect x="20" y="20" width="270" height="320" rx="28" fill={PALETTE.crimson} stroke={PALETTE.ink} strokeWidth="8" />
        <rect x="45" y="50" width="220" height="50" rx="12" fill={PALETTE.ink} />
        <circle cx="155" cy="195" r="54" fill={PALETTE.cream} stroke={PALETTE.ink} strokeWidth="7" />
        <path d="M155 170 L155 220 M130 195 L180 195" stroke={PALETTE.crimson} strokeWidth="10" strokeLinecap="round" />
        <rect x="75" y="278" width="160" height="24" rx="12" fill={PALETTE.fields.butter.bg} stroke={PALETTE.ink} strokeWidth="5" />
      </svg>
    </StickerCard>
  );
};
