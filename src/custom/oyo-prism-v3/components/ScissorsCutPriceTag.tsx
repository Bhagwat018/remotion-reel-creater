import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DISPLAY_FONT, BODY_FONT, PALETTE } from "../tokens";
import { StickerCard } from "./StickerCard";

export const ScissorsCutPriceTag: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 12, stiffness: 160 } });
  const val = Math.round(interpolate(frame, [0, 32], [6650, 3350], { extrapolateRight: "clamp" }));
  const snip = Math.sin(frame * 0.35) * 14;

  return (
    <StickerCard
      name="ScissorsCutPriceTag"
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
        <div style={{ fontFamily: BODY_FONT, fontWeight: 800, fontSize: 56, color: PALETTE.crimson, textDecoration: "line-through" }}>
          ₹6,650 CR
        </div>
        <div style={{ fontFamily: DISPLAY_FONT, fontWeight: 800, fontSize: 152, lineHeight: 0.95, color: PALETTE.emerald }}>
          ₹{val.toLocaleString("en-IN")}
        </div>
        <div style={{ fontFamily: DISPLAY_FONT, fontWeight: 800, fontSize: 72, color: PALETTE.ink }}>
          CRORE (50% CUT)
        </div>
      </div>
      <svg width="260" height="300" viewBox="0 0 260 300">
        <g transform={`rotate(${snip}, 130, 150)`}>
          <line x1="60" y1="60" x2="210" y2="210" stroke={PALETTE.ink} strokeWidth="18" strokeLinecap="round" />
          <line x1="210" y1="60" x2="60" y2="210" stroke={PALETTE.crimson} strokeWidth="18" strokeLinecap="round" />
          <circle cx="55" cy="225" r="34" fill="none" stroke={PALETTE.ink} strokeWidth="12" />
          <circle cx="205" cy="225" r="34" fill="none" stroke={PALETTE.ink} strokeWidth="12" />
        </g>
      </svg>
    </StickerCard>
  );
};
