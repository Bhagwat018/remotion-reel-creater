import React from "react";
import { interpolate } from "remotion";
import { evolvePath } from "@remotion/paths";
import { PALETTE } from "../theme";
import { ScheduledSfx, useWordTrigger } from "../motion";

export const GatewayFlowArrow: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 882,
  triggerFrame = 892,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const progress = interpolate(elapsed, [0, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const path = "M 10 50 H 115";
  const ev = evolvePath(progress, path);

  return (
    <div
      data-el="GatewayFlowArrow"
      style={{
        position: "absolute",
        top: 690,
        left: 424,
        width: 136,
        height: 100,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="whoosh.mp3" />
      <svg width={136} height={100} viewBox="0 0 136 100">
        <path
          d={path}
          fill="none"
          stroke={PALETTE.jade}
          strokeWidth={10}
          strokeLinecap="round"
          strokeDasharray={ev.strokeDasharray}
          strokeDashoffset={ev.strokeDashoffset}
        />
        <path
          d="M 96 28 L 122 50 L 96 72"
          fill="none"
          stroke={PALETTE.jade}
          strokeWidth={10}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={progress > 0.7 ? 1 : 0}
        />
      </svg>
    </div>
  );
};
