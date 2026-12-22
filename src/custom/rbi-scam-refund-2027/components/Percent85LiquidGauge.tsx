import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { ScheduledSfx, ShieldCardFrame, useCountUp, useWordTrigger } from "../motion";

export const Percent85LiquidGauge: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 363,
  triggerFrame = 376,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const pct = useCountUp(elapsed, 0, 85, 22);
  const circumference = 2 * Math.PI * 116;
  const dashOffset = circumference * (1 - pct / 100);

  return (
    <div
      data-el="Percent85LiquidGauge"
      style={{
        position: "absolute",
        top: 510,
        left: 0,
        width: 490,
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="ding.mp3" />
      <ShieldCardFrame accent={PALETTE.jade} style={{ height: 790, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.jade }}>
          REFUND SHARE
        </div>

        <svg width={300} height={300} viewBox="0 0 300 300">
          <circle cx="150" cy="150" r="116" fill={PALETTE.jadeSoft} stroke={PALETTE.borderSoft} strokeWidth={24} />
          <circle
            cx="150"
            cy="150"
            r="116"
            fill="none"
            stroke={PALETTE.jade}
            strokeWidth={24}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            transform="rotate(-90 150 150)"
          />
          <text
            x="150"
            y="168"
            textAnchor="middle"
            fill={PALETTE.ink}
            fontFamily={FONT_HEADING}
            fontSize="84"
            fontWeight="800"
          >
            {pct}%
          </text>
        </svg>

        <div style={{ textAlign: "center" }}>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 42, fontWeight: 800, color: PALETTE.ink }}>
            Wapas Mil Sakta Hai
          </div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.inkMuted, marginTop: 10 }}>
            Bache hue nuksan ka 85%
          </div>
        </div>
      </ShieldCardFrame>
    </div>
  );
};
