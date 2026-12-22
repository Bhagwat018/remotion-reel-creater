import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE, TYPE_SCALE } from "../theme";
import { ScheduledSfx, useWordTrigger } from "../motion";

export const RefundQuestionOrb: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 0,
  triggerFrame = 34,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const rot = interpolate(elapsed, [0, 90], [0, 120]);
  const scale = interpolate(spr, [0, 1], [0.5, 1]);

  return (
    <div
      data-el="RefundQuestionOrb"
      style={{
        position: "absolute",
        top: 810,
        right: 0,
        width: 404,
        height: 490,
        backgroundColor: PALETTE.jadeSoft,
        border: `4px solid ${PALETTE.borderDark}`,
        borderRadius: 34,
        padding: 40,
        boxShadow: `10px 10px 0px ${PALETTE.jade}`,
        transform: `scale(${scale}) rotate(1.5deg)`,
        opacity: spr,
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="ding.mp3" />
      <div
        style={{
          fontFamily: FONT_BODY,
          fontSize: 26,
          fontWeight: 700,
          color: PALETTE.jade,
          letterSpacing: TYPE_SCALE.tracking,
        }}
      >
        REFUND POSSIBLE?
      </div>

      <svg width={210} height={210} viewBox="0 0 210 210">
        <g transform={`translate(105,105) rotate(${rot})`}>
          <circle
            r={92}
            fill={PALETTE.cardBg}
            stroke={PALETTE.jade}
            strokeWidth={7}
            strokeDasharray="22 12"
          />
        </g>
        <text
          x="105"
          y="124"
          textAnchor="middle"
          fill={PALETTE.jade}
          fontFamily={FONT_HEADING}
          fontSize="74"
          fontWeight="800"
        >
          ₹?
        </text>
      </svg>

      <div
        style={{
          backgroundColor: PALETTE.jade,
          color: "#FFFFFF",
          borderRadius: 16,
          padding: "12px 28px",
          fontFamily: FONT_HEADING,
          fontSize: 34,
          fontWeight: 800,
        }}
      >
        WAPAS?
      </div>
    </div>
  );
};
