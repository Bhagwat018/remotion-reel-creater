import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE, TYPE_SCALE } from "../theme";
import { ScheduledSfx, useWordTrigger } from "../motion";

export const LifetimeOnceTicket: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 687,
  triggerFrame = 687,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const tilt = interpolate(spr, [0, 1], [-8, -1.5]);
  const floatY = Math.sin(elapsed * 0.14) * 5;

  return (
    <div
      data-el="LifetimeOnceTicket"
      style={{
        position: "absolute",
        top: 400,
        left: 0,
        right: 0,
        height: 580,
        backgroundColor: PALETTE.tangerineSoft,
        border: `4px dashed ${PALETTE.borderDark}`,
        borderRadius: 34,
        padding: 44,
        boxShadow: `12px 12px 0px ${PALETTE.tangerine}`,
        boxSizing: "border-box",
        transform: `rotate(${tilt}deg) translateY(${floatY}px) scale(${spr})`,
        opacity: spr,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="page-turn.wav" />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.tangerine, letterSpacing: TYPE_SCALE.tracking }}>
          LIFETIME VOUCHER
        </span>
        <span style={{ backgroundColor: PALETTE.ink, color: "#FFFFFF", borderRadius: 999, padding: "8px 22px", fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700 }}>
          NON-REPEATABLE
        </span>
      </div>

      <div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 78, fontWeight: 800, color: PALETTE.ink, lineHeight: 1.05 }}>
          Zindagi Mein
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 82, fontWeight: 800, color: PALETTE.vermilion, lineHeight: 1.05 }}>
          Sirf Ek Baar
        </div>
      </div>

      <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 700, color: PALETTE.inkMuted }}>
        1 Customer = 1 Lifetime Claim Allowed
      </div>
    </div>
  );
};
