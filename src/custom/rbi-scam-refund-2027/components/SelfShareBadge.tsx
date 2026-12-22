import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, PALETTE, TYPE_SCALE } from "../theme";
import { ScheduledSfx, useWordTrigger } from "../motion";

export const SelfShareBadge: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 0,
  triggerFrame = 10,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const tx = interpolate(spr, [0, 1], [-120, 0]);
  const pulse = 1 + Math.sin(elapsed * 0.22) * 0.025;

  return (
    <div
      data-el="SelfShareBadge"
      style={{
        position: "absolute",
        top: 668,
        left: 0,
        backgroundColor: PALETTE.vermilionSoft,
        border: `3.5px solid ${PALETTE.vermilion}`,
        borderRadius: 20,
        padding: "16px 32px",
        display: "inline-flex",
        alignItems: "center",
        gap: 14,
        transform: `translateX(${tx}px) scale(${spr * pulse})`,
        opacity: spr,
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="click.mp3" />
      <svg width={32} height={32} viewBox="0 0 32 32">
        <polygon points="16,3 30,28 2,28" fill={PALETTE.vermilion} />
        <text x="16" y="24" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="800">
          !
        </text>
      </svg>
      <span
        style={{
          fontFamily: FONT_BODY,
          fontSize: 28,
          fontWeight: 700,
          color: PALETTE.vermilion,
          letterSpacing: TYPE_SCALE.tracking,
        }}
      >
        GALTI AAPKI • OTP SHARED
      </span>
    </div>
  );
};
