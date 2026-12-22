import React from "react";
import { interpolate, spring, useVideoConfig } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxHit, useWordTrigger } from "../motion";

export const BlockedStampSlam: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed } = useWordTrigger(shotStart, triggerFrame);
  const { fps } = useVideoConfig();
  if (!visible) return null;

  const slam = spring({ frame: elapsed, fps, config: { damping: 10, stiffness: 220 } });
  const scale = interpolate(slam, [0, 1], [1.65, 1]);
  const shakeX = elapsed < 10 ? Math.sin(elapsed * 2.4) * (10 - elapsed) * 0.9 : 0;

  return (
    <div
      data-el="BlockedStampSlam"
      style={{
        position: "absolute",
        top: 280,
        right: 0,
        width: 486,
        height: 410,
        backgroundColor: PALETTE.terracottaSoft,
        borderRadius: 28,
        border: `5px solid ${PALETTE.terracotta}`,
        padding: 40,
        transform: `translateX(${shakeX}px) scale(${scale}) rotate(4deg)`,
        opacity: Math.min(1, slam * 1.4),
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <SfxHit file="switch.wav" volume={0.16} />
      <svg width="92" height="92" viewBox="0 0 92 92">
        <circle cx="46" cy="46" r="40" fill={PALETTE.terracotta} />
        <line x1="28" y1="28" x2="64" y2="64" stroke={PALETTE.surface} strokeWidth="9" strokeLinecap="round" />
        <line x1="64" y1="28" x2="28" y2="64" stroke={PALETTE.surface} strokeWidth="9" strokeLinecap="round" />
      </svg>

      <div
        style={{
          fontFamily: FONT_HEADING,
          fontSize: 64,
          fontWeight: 700,
          color: PALETTE.terracotta,
          textAlign: "center",
          lineHeight: 1.05,
        }}
      >
        RUK GAYA
      </div>

      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.ink, textAlign: "center" }}>
        Bill Parliament Mein Atka
      </div>
    </div>
  );
};
