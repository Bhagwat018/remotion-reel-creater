import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE, TYPE_SCALE } from "../theme";
import { ScheduledSfx, useWordTrigger } from "../motion";

export const CyberAlertBanner: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 84,
  triggerFrame = 103,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const ty = interpolate(spr, [0, 1], [100, 0]);
  const pulse = 1 + Math.sin(elapsed * 0.18) * 0.018;

  return (
    <div
      data-el="CyberAlertBanner"
      style={{
        position: "absolute",
        top: 1110,
        left: 0,
        right: 0,
        height: 210,
        backgroundColor: PALETTE.vermilion,
        border: `4px solid ${PALETTE.borderDark}`,
        borderRadius: 28,
        padding: 40,
        boxSizing: "border-box",
        transform: `translateY(${ty}px) scale(${pulse})`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="pop.mp3" />
      <div>
        <div
          style={{
            fontFamily: FONT_BODY,
            fontSize: 28,
            fontWeight: 700,
            color: PALETTE.vermilionSoft,
            letterSpacing: TYPE_SCALE.tracking,
          }}
        >
          OTP, FAKE LINK AUR APP FRAUDS
        </div>
        <div
          style={{
            fontFamily: FONT_HEADING,
            fontSize: 46,
            fontWeight: 800,
            color: "#FFFFFF",
            marginTop: 8,
          }}
        >
          Har Saal Bada Nuksaan
        </div>
      </div>

      <svg width={84} height={84} viewBox="0 0 84 84">
        <circle cx="42" cy="42" r="38" fill="#FFFFFF" stroke={PALETTE.borderDark} strokeWidth={4} />
        <polygon points="42,18 66,62 18,62" fill={PALETTE.vermilion} />
        <text x="42" y="55" textAnchor="middle" fill="#FFFFFF" fontSize="24" fontWeight="800">
          !
        </text>
      </svg>
    </div>
  );
};
