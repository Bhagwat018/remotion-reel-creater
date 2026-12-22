import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { ScheduledSfx, ShieldCardFrame, useWordTrigger } from "../motion";

export const BankSystemFaultCard: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 735,
  triggerFrame = 751,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const pulse = 1 + Math.sin(elapsed * 0.16) * 0.02;

  return (
    <div
      data-el="BankSystemFaultCard"
      style={{
        position: "absolute",
        top: 520,
        left: 0,
        width: 470,
        transform: `translateX(${interpolate(spr, [0, 1], [-110, 0])}px) scale(${pulse})`,
        opacity: spr,
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="pop.mp3" />
      <ShieldCardFrame accent={PALETTE.cerulean} style={{ height: 495, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <svg width={130} height={130} viewBox="0 0 130 130">
          <rect x="14" y="20" width="102" height="90" rx={18} fill={PALETTE.bgPeriwinkle} stroke={PALETTE.borderDark} strokeWidth={4} />
          <path d="M35 55 H95 M35 78 H75" stroke={PALETTE.cerulean} strokeWidth={7} strokeLinecap="round" />
          <circle cx="96" cy="36" r="14" fill={PALETTE.vermilion} stroke={PALETTE.borderDark} strokeWidth={3} />
        </svg>

        <div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 42, fontWeight: 800, color: PALETTE.ink }}>
            Bank System Fault
          </div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.inkMuted, marginTop: 10 }}>
            Bank server ya security mein kami
          </div>
        </div>

        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.cerulean }}>
          BURDEN ON BANK
        </div>
      </ShieldCardFrame>
    </div>
  );
};
