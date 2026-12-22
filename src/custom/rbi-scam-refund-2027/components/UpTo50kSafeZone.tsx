import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { ScheduledSfx, ShieldCardFrame, useWordTrigger } from "../motion";

export const UpTo50kSafeZone: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 504,
  triggerFrame = 511,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const ty = interpolate(spr, [0, 1], [120, 0]);
  const floatY = Math.sin(elapsed * 0.12) * 5;

  return (
    <div
      data-el="UpTo50kSafeZone"
      style={{
        position: "absolute",
        top: 530,
        left: 0,
        width: 472,
        transform: `translateY(${ty + floatY}px)`,
        opacity: spr,
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="ding.mp3" />
      <ShieldCardFrame accent={PALETTE.jade} bg={PALETTE.jadeSoft} style={{ height: 770, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div style={{ backgroundColor: PALETTE.jade, color: "#FFFFFF", borderRadius: 16, padding: "10px 22px", fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, alignSelf: "flex-start" }}>
          ELIGIBLE ZONE
        </div>

        <svg width={150} height={150} viewBox="0 0 150 150">
          <circle cx="75" cy="75" r="68" fill="#FFFFFF" stroke={PALETTE.jade} strokeWidth={6} />
          <path d="M44 77 L66 99 L108 53" fill="none" stroke={PALETTE.jade} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
        </svg>

        <div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 64, fontWeight: 800, color: PALETTE.ink, fontVariantNumeric: "tabular-nums" }}>
            ≤ ₹50,000
          </div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 700, color: PALETTE.jade, marginTop: 10 }}>
            Is scheme mein cover hai
          </div>
        </div>
      </ShieldCardFrame>
    </div>
  );
};
