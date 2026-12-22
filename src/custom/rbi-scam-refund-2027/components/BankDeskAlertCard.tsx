import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { ScheduledSfx, ShieldCardFrame, useWordTrigger } from "../motion";

export const BankDeskAlertCard: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 570,
  triggerFrame = 580,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const floatY = Math.sin(elapsed * 0.14) * 5;

  return (
    <div
      data-el="BankDeskAlertCard"
      style={{
        position: "absolute",
        top: 380,
        right: 0,
        width: 452,
        transform: `translateX(${interpolate(spr, [0, 1], [110, 0])}px) translateY(${floatY}px)`,
        opacity: spr,
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="pop.mp3" />
      <ShieldCardFrame accent={PALETTE.vermilion} bg={PALETTE.bgPeriwinkle} style={{ height: 610, display: "flex", flexDirection: "column", justifyContent: "space-between", alignItems: "center", textAlign: "center" }}>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.vermilion }}>
          STEP #1 REPORT
        </div>

        {/* Custom Vector Bank Columns */}
        <svg width={170} height={170} viewBox="0 0 170 170">
          <path d="M20 62 L85 20 L150 62 Z" fill={PALETTE.cerulean} stroke={PALETTE.borderDark} strokeWidth={4} />
          <rect x="30" y="68" width="22" height="62" fill="#FFFFFF" stroke={PALETTE.borderDark} strokeWidth={4} />
          <rect x="74" y="68" width="22" height="62" fill="#FFFFFF" stroke={PALETTE.borderDark} strokeWidth={4} />
          <rect x="118" y="68" width="22" height="62" fill="#FFFFFF" stroke={PALETTE.borderDark} strokeWidth={4} />
          <rect x="20" y="132" width="130" height="16" rx={6} fill={PALETTE.ink} />
        </svg>

        <div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 800, color: PALETTE.ink }}>
            Bank Ko Batao
          </div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.inkMuted, marginTop: 10 }}>
            Fraud desk par turant complaint
          </div>
        </div>
      </ShieldCardFrame>
    </div>
  );
};
