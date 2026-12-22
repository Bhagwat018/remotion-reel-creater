import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { ScheduledSfx, ShieldCardFrame, useWordTrigger } from "../motion";

export const Above50kLockedZone: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 504,
  triggerFrame = 533,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const ty = interpolate(spr, [0, 1], [-120, 0]);
  const shake = elapsed < 12 ? Math.sin(elapsed * 1.4) * 4 : 0;

  return (
    <div
      data-el="Above50kLockedZone"
      style={{
        position: "absolute",
        top: 530,
        right: 0,
        width: 472,
        transform: `translateY(${ty}px) translateX(${shake}px)`,
        opacity: spr,
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="switch.wav" />
      <ShieldCardFrame accent={PALETTE.vermilion} bg={PALETTE.vermilionSoft} style={{ height: 770, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div style={{ backgroundColor: PALETTE.vermilion, color: "#FFFFFF", borderRadius: 16, padding: "10px 22px", fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, alignSelf: "flex-start" }}>
          EXCLUDED ZONE
        </div>

        <svg width={150} height={150} viewBox="0 0 150 150">
          <circle cx="75" cy="75" r="68" fill="#FFFFFF" stroke={PALETTE.vermilion} strokeWidth={6} />
          <path d="M48 48 L102 102 M102 48 L48 102" fill="none" stroke={PALETTE.vermilion} strokeWidth={11} strokeLinecap="round" />
        </svg>

        <div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 64, fontWeight: 800, color: PALETTE.ink, fontVariantNumeric: "tabular-nums" }}>
            &gt; ₹50,000
          </div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 700, color: PALETTE.vermilion, marginTop: 10 }}>
            Is scheme se bahar
          </div>
        </div>
      </ShieldCardFrame>
    </div>
  );
};
