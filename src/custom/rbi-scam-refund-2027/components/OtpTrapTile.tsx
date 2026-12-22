import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE, TYPE_SCALE } from "../theme";
import { ScheduledSfx, ShieldCardFrame, useWordTrigger } from "../motion";

export const OtpTrapTile: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 282,
  triggerFrame = 295,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const tx = interpolate(spr, [0, 1], [-120, 0]);
  const floatY = Math.sin(elapsed * 0.12) * 6;

  return (
    <div
      data-el="OtpTrapTile"
      style={{
        position: "absolute",
        top: 520,
        left: 0,
        width: 472,
        transform: `translateX(${tx}px) translateY(${floatY}px)`,
        opacity: spr,
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="switch.wav" />
      <ShieldCardFrame accent={PALETTE.vermilion} style={{ height: 500, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <svg width={130} height={130} viewBox="0 0 130 130">
          <rect x="14" y="18" width="102" height="94" rx={18} fill={PALETTE.vermilionSoft} stroke={PALETTE.borderDark} strokeWidth={4} />
          <text x="65" y="70" textAnchor="middle" fill={PALETTE.vermilion} fontFamily={FONT_HEADING} fontSize="34" fontWeight="800">
            OTP
          </text>
          <path d="M34 92 H96" stroke={PALETTE.vermilion} strokeWidth={5} strokeLinecap="round" strokeDasharray="8 6" />
        </svg>

        <div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 800, color: PALETTE.ink }}>
            OTP Share
          </div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.inkMuted, marginTop: 10, letterSpacing: TYPE_SCALE.tracking }}>
            Fake prize call par code bata diya
          </div>
        </div>

        <div style={{ backgroundColor: PALETTE.vermilionSoft, color: PALETTE.vermilion, padding: "10px 20px", borderRadius: 14, fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, alignSelf: "flex-start" }}>
          SCAM TRAP #1
        </div>
      </ShieldCardFrame>
    </div>
  );
};
