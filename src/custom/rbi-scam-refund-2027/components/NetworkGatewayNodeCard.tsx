import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { ScheduledSfx, ShieldCardFrame, useWordTrigger } from "../motion";

export const NetworkGatewayNodeCard: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 816,
  triggerFrame = 844,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const waveOp = 0.4 + 0.6 * Math.abs(Math.sin(elapsed * 0.2));

  return (
    <div
      data-el="NetworkGatewayNodeCard"
      style={{
        position: "absolute",
        top: 528,
        right: 0,
        width: 470,
        transform: `translateX(${interpolate(spr, [0, 1], [140, 0])}px)`,
        opacity: spr,
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="ding.mp3" />
      <ShieldCardFrame accent={PALETTE.tangerine} bg={PALETTE.bgApricot} style={{ height: 760, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.tangerine }}>
          ECOSYSTEM NODE B
        </div>

        <svg width={180} height={180} viewBox="0 0 180 180">
          <path d="M90 60 L58 156 H122 Z" fill={PALETTE.tangerine} stroke={PALETTE.borderDark} strokeWidth={4} />
          <circle cx="90" cy="48" r="14" fill={PALETTE.ink} />
          <path d="M56 32 Q90 8 124 32" fill="none" stroke={PALETTE.cerulean} strokeWidth={6} strokeLinecap="round" opacity={waveOp} />
          <path d="M40 18 Q90 -14 140 18" fill="none" stroke={PALETTE.cerulean} strokeWidth={5} strokeLinecap="round" opacity={waveOp * 0.7} />
        </svg>

        <div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 48, fontWeight: 800, color: PALETTE.ink }}>
            Network Breach
          </div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 600, color: PALETTE.inkMuted, marginTop: 12 }}>
            Telecom ya service partner flaw
          </div>
        </div>
      </ShieldCardFrame>
    </div>
  );
};
