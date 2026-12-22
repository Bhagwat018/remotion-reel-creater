import React from "react";
import { interpolate, spring, useVideoConfig } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxHit, useWordTrigger } from "../motion";

export const LokSabhaPassedSeal: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed } = useWordTrigger(shotStart, triggerFrame);
  const { fps } = useVideoConfig();
  if (!visible) return null;

  const slam = spring({ frame: elapsed, fps, config: { damping: 10, stiffness: 200 } });
  const scale = interpolate(slam, [0, 1], [1.5, 1]);

  return (
    <div
      data-el="LokSabhaPassedSeal"
      style={{
        position: "absolute",
        top: 0,
        right: 0,
        width: 478,
        height: 670,
        backgroundColor: PALETTE.forest,
        color: PALETTE.surface,
        borderRadius: 30,
        border: `4px solid ${PALETTE.borderDark}`,
        padding: 40,
        transform: `scale(${scale}) rotate(-2deg)`,
        opacity: Math.min(1, slam * 1.4),
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <SfxHit file="ding.mp3" volume={0.16} />
      <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, letterSpacing: "0.02em", color: PALETTE.marigoldSoft }}>
        LOK SABHA RESULT
      </div>

      <svg width="160" height="160" viewBox="0 0 160 160">
        <circle cx="80" cy="80" r="70" fill={PALETTE.surface} stroke={PALETTE.marigold} strokeWidth="8" strokeDasharray="12 6" />
        <path d="M 50 82 L 70 102 L 114 56" fill="none" stroke={PALETTE.forest} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
      </svg>

      <div style={{ textAlign: "center" }}>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 64, fontWeight: 700, lineHeight: 1 }}>
          PASS ✓
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 700, marginTop: 12 }}>
          363 Votes In Favour
        </div>
      </div>
    </div>
  );
};
