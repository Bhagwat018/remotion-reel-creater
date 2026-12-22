import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DISPLAY_FONT, BODY_FONT, PALETTE } from "../tokens";
import { StickerCard } from "./StickerCard";

export const FastTrackRocket: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 12, stiffness: 160 } });
  const shake = Math.sin(frame * 0.6) * 4;

  return (
    <StickerCard
      name="FastTrackRocket"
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
        transform: `scale(${0.85 + s * 0.15}) translateY(${shake}px)`,
      }}
    >
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: DISPLAY_FONT, fontWeight: 800, fontSize: 112, lineHeight: 0.95, color: PALETTE.cobalt }}>
          FAST-
        </div>
        <div style={{ fontFamily: DISPLAY_FONT, fontWeight: 800, fontSize: 112, lineHeight: 0.95, color: PALETTE.crimson }}>
          TRACK
        </div>
        <div style={{ fontFamily: BODY_FONT, fontWeight: 800, fontSize: 58, color: PALETTE.ink, marginTop: 18 }}>
          LAUNCH READY
        </div>
      </div>
      <svg width="300" height="340" viewBox="0 0 300 340">
        <path d="M150 20 C210 80 220 190 200 250 L100 250 C80 190 90 80 150 20 Z" fill={PALETTE.crimson} stroke={PALETTE.ink} strokeWidth="8" />
        <circle cx="150" cy="125" r="32" fill={PALETTE.fields.sky.bg} stroke={PALETTE.ink} strokeWidth="7" />
        <polygon points="100,200 50,260 100,250" fill={PALETTE.cobalt} stroke={PALETTE.ink} strokeWidth="6" />
        <polygon points="200,200 250,260 200,250" fill={PALETTE.cobalt} stroke={PALETTE.ink} strokeWidth="6" />
        <polygon points="120,255 150,325 180,255" fill={PALETTE.fields.butter.panel} stroke={PALETTE.ink} strokeWidth="6" />
      </svg>
    </StickerCard>
  );
};
