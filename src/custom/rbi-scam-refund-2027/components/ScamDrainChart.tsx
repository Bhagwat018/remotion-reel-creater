import React from "react";
import { interpolate } from "remotion";
import { evolvePath } from "@remotion/paths";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { ScheduledSfx, useWordTrigger } from "../motion";

export const ScamDrainChart: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 84,
  triggerFrame = 97,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const progress = interpolate(elapsed, [0, 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const trendPath = "M 32 340 L 140 270 L 250 185 L 365 65";
  const evolved = evolvePath(progress, trendPath);
  const bars = [
    { label: "Q1", h: 110, col: PALETTE.ceruleanSoft },
    { label: "Q2", h: 175, col: PALETTE.tangerineSoft },
    { label: "Q3", h: 255, col: PALETTE.vermilionSoft },
    { label: "Q4", h: 350, col: PALETTE.vermilion },
  ];

  return (
    <div
      data-el="ScamDrainChart"
      style={{
        position: "absolute",
        top: 472,
        right: -48, // intentionally bleeds off right canvas edge
        width: 452,
        height: 590,
        backgroundColor: PALETTE.bgApricot,
        border: `4px solid ${PALETTE.borderDark}`,
        borderRadius: "32px 0 0 32px",
        padding: 40,
        boxSizing: "border-box",
        transform: `translateX(${interpolate(spr, [0, 1], [160, 0])}px)`,
        opacity: spr,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="switch.wav" />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 32, fontWeight: 800, color: PALETTE.ink }}>
        SURGE CURVE
      </div>
      <svg width={380} height={390} viewBox="0 0 380 390">
        {bars.map((b, i) => {
          const bh = b.h * progress;
          return (
            <g key={b.label}>
              <rect
                x={20 + i * 92}
                y={355 - bh}
                width={62}
                height={bh}
                rx={12}
                fill={b.col}
                stroke={PALETTE.borderDark}
                strokeWidth={3}
              />
              <text
                x={51 + i * 92}
                y={384}
                textAnchor="middle"
                fill={PALETTE.inkMuted}
                fontFamily={FONT_BODY}
                fontSize={24}
                fontWeight={700}
              >
                {b.label}
              </text>
            </g>
          );
        })}
        <path
          d={trendPath}
          fill="none"
          stroke={PALETTE.ink}
          strokeWidth={6}
          strokeLinecap="round"
          strokeDasharray={evolved.strokeDasharray}
          strokeDashoffset={evolved.strokeDashoffset}
        />
      </svg>
    </div>
  );
};
