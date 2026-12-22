import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxHit, useWordTrigger } from "../motion";

export const LoopCursorTap: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const cursorY = interpolate(elapsed, [0, 18], [55, -24], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const clickDip = elapsed > 18 && elapsed < 26 ? 0.86 : 1;
  const spin = (elapsed * 3.5) % 360;

  return (
    <div
      data-el="LoopCursorTap"
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        width: 984,
        height: 265,
        backgroundColor: PALETTE.surface,
        borderRadius: 30,
        border: `4px solid ${PALETTE.borderDark}`,
        padding: 40,
        transform: `translateY(${(1 - spr) * 28}px)`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 24,
      }}
    >
      <SfxHit file="mouse-click.wav" volume={0.16} />

      <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
        <svg width="78" height="78" viewBox="0 0 78 78" style={{ transform: `rotate(${spin}deg)`, flexShrink: 0 }}>
          <path d="M 39 10 A 29 29 0 1 1 14 54" fill="none" stroke={PALETTE.forest} strokeWidth="7" strokeLinecap="round" />
          <polygon points="10,40 24,52 6,58" fill={PALETTE.terracotta} />
        </svg>
        <div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.terracotta }}>
            WATCH AGAIN / LOOP
          </div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 40, fontWeight: 700, color: PALETTE.ink }}>
            816 Seats Bill Kaise Pass Hua?
          </div>
        </div>
      </div>

      {/* Animated Crisp Pointer Cursor */}
      <svg
        width="74"
        height="74"
        viewBox="0 0 74 74"
        style={{
          transform: `translateY(${cursorY}px) scale(${clickDip})`,
          flexShrink: 0,
        }}
      >
        <polygon
          points="14,8 56,36 36,41 48,62 38,67 26,46 14,58"
          fill={PALETTE.ink}
          stroke={PALETTE.surface}
          strokeWidth="4"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
