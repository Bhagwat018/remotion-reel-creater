import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DISPLAY_FONT, BODY_FONT, PALETTE } from "../tokens";
import { StickerCard } from "./StickerCard";

export const ZeroOfsVaultMeter: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 150 } });
  const angle = interpolate(frame, [0, 35], [60, -75], { extrapolateRight: "clamp" });

  return (
    <StickerCard
      name="ZeroOfsVaultMeter"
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
        transform: `scale(${0.85 + s * 0.15})`,
      }}
    >
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: BODY_FONT, fontWeight: 800, fontSize: 56, color: PALETTE.purple }}>
          EK RUPAYE KA BHI
        </div>
        <div style={{ fontFamily: DISPLAY_FONT, fontWeight: 800, fontSize: 130, lineHeight: 0.95, color: PALETTE.ink }}>
          OFS
        </div>
        <div style={{ fontFamily: DISPLAY_FONT, fontWeight: 800, fontSize: 90, color: PALETTE.emerald }}>
          NAHI HAI!
        </div>
      </div>
      <svg width="310" height="300" viewBox="0 0 310 300">
        <path d="M 35 220 A 120 120 0 0 1 275 220" fill="none" stroke={PALETTE.fields.lilac.panel} strokeWidth="28" strokeLinecap="round" />
        <path d="M 35 220 A 120 120 0 0 1 110 108" fill="none" stroke={PALETTE.emerald} strokeWidth="28" strokeLinecap="round" />
        <g transform={`rotate(${angle}, 155, 220)`}>
          <line x1="155" y1="220" x2="155" y2="110" stroke={PALETTE.ink} strokeWidth="14" strokeLinecap="round" />
        </g>
        <circle cx="155" cy="220" r="22" fill={PALETTE.crimson} stroke={PALETTE.ink} strokeWidth="6" />
      </svg>
    </StickerCard>
  );
};
