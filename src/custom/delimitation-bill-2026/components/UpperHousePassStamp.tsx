import React from "react";
import { interpolate, spring, useVideoConfig } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxHit, useWordTrigger } from "../motion";

export const UpperHousePassStamp: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed } = useWordTrigger(shotStart, triggerFrame);
  const { fps } = useVideoConfig();
  if (!visible) return null;

  const slam = spring({ frame: elapsed, fps, config: { damping: 10, stiffness: 200 } });
  const scale = interpolate(slam, [0, 1], [1.35, 1]);

  return (
    <div
      data-el="UpperHousePassStamp"
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        width: 984,
        height: 430,
        backgroundColor: PALETTE.surface,
        borderRadius: 30,
        border: `4px solid ${PALETTE.forest}`,
        boxShadow: `10px 10px 0px ${PALETTE.forest}`,
        padding: 40,
        transform: `scale(${scale})`,
        opacity: Math.min(1, slam * 1.4),
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 32,
      }}
    >
      <SfxHit file="ding.mp3" volume={0.16} />

      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 12 }}>
        <span
          style={{
            alignSelf: "flex-start",
            fontFamily: FONT_BODY,
            fontSize: 26,
            fontWeight: 700,
            color: PALETTE.surface,
            backgroundColor: PALETTE.forest,
            padding: "8px 20px",
            borderRadius: 999,
          }}
        >
          UPPER HOUSE CLEAR
        </span>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 56, fontWeight: 700, color: PALETTE.ink }}>
          Rajya Sabha Pass ✓
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.muted }}>
          3 December ko Upper House se bhi bill nikal gaya
        </div>
      </div>

      <svg width="150" height="150" viewBox="0 0 150 150" style={{ flexShrink: 0 }}>
        <circle cx="75" cy="75" r="66" fill={PALETTE.forestSoft} stroke={PALETTE.forest} strokeWidth="7" strokeDasharray="10 6" />
        <path d="M 46 76 L 66 96 L 106 54" fill="none" stroke={PALETTE.forest} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
};
