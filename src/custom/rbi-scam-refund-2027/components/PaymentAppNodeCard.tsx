import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { ScheduledSfx, ShieldCardFrame, useWordTrigger } from "../motion";

export const PaymentAppNodeCard: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 816,
  triggerFrame = 832,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const floatY = Math.sin(elapsed * 0.12) * 6;

  return (
    <div
      data-el="PaymentAppNodeCard"
      style={{
        position: "absolute",
        top: 528,
        left: 0,
        width: 470,
        transform: `translateX(${interpolate(spr, [0, 1], [-140, 0])}px) translateY(${floatY}px)`,
        opacity: spr,
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="pop.mp3" />
      <ShieldCardFrame accent={PALETTE.cerulean} style={{ height: 760, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.cerulean }}>
          ECOSYSTEM NODE A
        </div>

        <svg width={180} height={180} viewBox="0 0 180 180">
          <rect x="34" y="16" width="112" height="148" rx={24} fill={PALETTE.bgPeriwinkle} stroke={PALETTE.borderDark} strokeWidth={5} />
          <rect x="52" y="42" width="76" height="62" rx={12} fill={PALETTE.cerulean} />
          <text x="90" y="84" textAnchor="middle" fill="#FFFFFF" fontFamily={FONT_HEADING} fontSize="34" fontWeight="800">
            UPI
          </text>
          <circle cx="90" cy="134" r="10" fill={PALETTE.jade} />
        </svg>

        <div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 48, fontWeight: 800, color: PALETTE.ink }}>
            Payment App
          </div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 600, color: PALETTE.inkMuted, marginTop: 12 }}>
            Gateway ya TPAP app ki technical leak
          </div>
        </div>
      </ShieldCardFrame>
    </div>
  );
};
