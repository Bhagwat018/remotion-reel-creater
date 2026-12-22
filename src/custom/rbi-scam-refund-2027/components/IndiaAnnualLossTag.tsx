import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE, TYPE_SCALE } from "../theme";
import { ScheduledSfx, useWordTrigger } from "../motion";

export const IndiaAnnualLossTag: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 84,
  triggerFrame = 84,
}) => {
  const { visible, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const ty = interpolate(spr, [0, 1], [-50, 0]);

  return (
    <div
      data-el="IndiaAnnualLossTag"
      style={{
        position: "absolute",
        top: 392,
        left: 0,
        backgroundColor: PALETTE.ink,
        color: PALETTE.bgPorcelain,
        borderRadius: 20,
        padding: "18px 34px",
        border: `3.5px solid ${PALETTE.borderDark}`,
        transform: `translateY(${ty}px) scale(${spr})`,
        opacity: spr,
        display: "inline-flex",
        alignItems: "center",
        gap: 14,
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="whoosh.mp3" />
      <span
        style={{
          fontFamily: FONT_BODY,
          fontSize: 28,
          fontWeight: 700,
          color: PALETTE.tangerineSoft,
          letterSpacing: TYPE_SCALE.tracking,
        }}
      >
        MHA / I4C DATA • 1 SAAL MEIN
      </span>
      <span
        style={{
          fontFamily: FONT_HEADING,
          fontSize: 28,
          fontWeight: 800,
          color: "#FFFFFF",
        }}
      >
        CYBER SCAM LOSS
      </span>
    </div>
  );
};
