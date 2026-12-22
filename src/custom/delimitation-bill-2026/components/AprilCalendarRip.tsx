import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxHit, useWordTrigger } from "../motion";

export const AprilCalendarRip: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const ripY = interpolate(elapsed, [12, 34], [0, 26], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const rot = -2 + Math.sin(elapsed * 0.12) * 1.5;

  return (
    <div
      data-el="AprilCalendarRip"
      style={{
        position: "absolute",
        top: 255,
        left: 0,
        width: 470,
        height: 455,
        backgroundColor: PALETTE.surface,
        borderRadius: 28,
        border: `4px solid ${PALETTE.borderDark}`,
        boxShadow: `8px 8px 0px ${PALETTE.terracotta}`,
        padding: 40,
        transform: `scale(${spr}) rotate(${rot}deg)`,
        opacity: spr,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <SfxHit file="page-turn.wav" volume={0.14} />
      <div
        style={{
          backgroundColor: PALETTE.terracotta,
          color: PALETTE.surface,
          borderRadius: 16,
          padding: "14px 20px",
          fontFamily: FONT_HEADING,
          fontSize: 38,
          fontWeight: 700,
          textAlign: "center",
        }}
      >
        APRIL 2026
      </div>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, transform: `translateY(${ripY * 0.3}px)` }}>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 88, fontWeight: 700, color: PALETTE.ink, lineHeight: 1 }}>
          17
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.muted }}>
          LOK SABHA VOTE
        </div>
      </div>

      <div
        style={{
          backgroundColor: PALETTE.terracottaSoft,
          border: `2px dashed ${PALETTE.terracotta}`,
          borderRadius: 16,
          padding: "14px 18px",
          fontFamily: FONT_BODY,
          fontSize: 26,
          fontWeight: 700,
          color: PALETTE.terracotta,
          textAlign: "center",
        }}
      >
        2/3 MAJORITY MISSING
      </div>
    </div>
  );
};
