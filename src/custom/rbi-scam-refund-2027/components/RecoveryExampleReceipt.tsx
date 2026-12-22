import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { ScheduledSfx, ShieldCardFrame, useWordTrigger } from "../motion";

export const RecoveryExampleReceipt: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 363,
  triggerFrame = 383,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const tx = interpolate(spr, [0, 1], [130, 0]);
  const floatY = Math.sin(elapsed * 0.1) * 5;

  return (
    <div
      data-el="RecoveryExampleReceipt"
      style={{
        position: "absolute",
        top: 510,
        right: 0,
        width: 454,
        transform: `translateX(${tx}px) translateY(${floatY}px)`,
        opacity: spr,
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="pop.mp3" />
      <ShieldCardFrame accent={PALETTE.cerulean} bg={PALETTE.bgPeriwinkle} style={{ height: 790, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.cerulean }}>
          EXAMPLE MATH
        </div>

        <div style={{ backgroundColor: "#FFFFFF", border: `3px solid ${PALETTE.borderDark}`, borderRadius: 22, padding: 28 }}>
          <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.inkMuted }}>
            Agar Scam Hua:
          </div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 54, fontWeight: 800, color: PALETTE.vermilion, fontVariantNumeric: "tabular-nums", marginTop: 4 }}>
            ₹20,000
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "center" }}>
          <svg width={50} height={54} viewBox="0 0 50 54">
            <path d="M25 4 V44 M10 30 L25 46 L40 30" fill="none" stroke={PALETTE.jade} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        <div style={{ backgroundColor: PALETTE.jadeSoft, border: `3px solid ${PALETTE.jade}`, borderRadius: 22, padding: 28 }}>
          <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.jade }}>
            85% Wapas:
          </div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 58, fontWeight: 800, color: PALETTE.ink, fontVariantNumeric: "tabular-nums", marginTop: 4 }}>
            ₹17,000
          </div>
        </div>
      </ShieldCardFrame>
    </div>
  );
};
