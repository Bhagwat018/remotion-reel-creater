import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE, TYPE_SCALE } from "../theme";
import { ScheduledSfx, useWordTrigger } from "../motion";

export const DeadlineClockStrip: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 570,
  triggerFrame = 584,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const handAngle = interpolate(elapsed, [0, 50], [0, 360]);

  return (
    <div
      data-el="DeadlineClockStrip"
      style={{
        position: "absolute",
        top: 1042,
        left: 0,
        right: 0,
        height: 274,
        backgroundColor: PALETTE.ink,
        border: `4px solid ${PALETTE.borderDark}`,
        borderRadius: 28,
        padding: 40,
        boxSizing: "border-box",
        transform: `translateY(${interpolate(spr, [0, 1], [80, 0])}px)`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="click.mp3" />
      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.tangerineSoft, letterSpacing: TYPE_SCALE.tracking }}>
          STRICT DEADLINE
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 46, fontWeight: 800, color: "#FFFFFF", marginTop: 8 }}>
          5 Din Se Late Mat Hona!
        </div>
      </div>

      <svg width={96} height={96} viewBox="0 0 96 96">
        <circle cx="48" cy="48" r="42" fill={PALETTE.tangerineSoft} stroke={PALETTE.tangerine} strokeWidth={6} />
        <line x1="48" y1="48" x2="48" y2="20" stroke={PALETTE.ink} strokeWidth={5} strokeLinecap="round" transform={`rotate(${handAngle} 48 48)`} />
        <circle cx="48" cy="48" r="5" fill={PALETTE.vermilion} />
      </svg>
    </div>
  );
};
