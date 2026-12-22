import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE, TYPE_SCALE } from "../theme";
import { fitHeadlineLines, ScheduledSfx, useWordTrigger } from "../motion";

export const HookOtpHeadline: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 0,
  triggerFrame = 0,
}) => {
  const { visible, elapsed, settleScale } = useWordTrigger(shotStart, triggerFrame, true);
  if (!visible) return null;

  const { fontSize, lines } = fitHeadlineLines(
    "OTP Khud Bataya, Phir Bhi Paise Wapas?",
    SAFE.contentWidth - 80,
    2,
    66,
    46
  );
  const floatY = Math.sin(elapsed * 0.12) * 5;

  return (
    <div
      data-el="HookOtpHeadline"
      style={{
        position: "absolute",
        top: 364,
        left: 0,
        right: 0,
        backgroundColor: PALETTE.cardBg,
        border: `4px solid ${PALETTE.borderDark}`,
        borderRadius: 28,
        padding: 40,
        boxShadow: `10px 10px 0px ${PALETTE.vermilion}`,
        transform: `scale(${settleScale}) translateY(${floatY}px)`,
        transformOrigin: "left top",
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="pop.mp3" />
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
        <div
          style={{
            width: 14,
            height: 14,
            borderRadius: "50%",
            backgroundColor: PALETTE.vermilion,
          }}
        />
        <span
          style={{
            fontFamily: FONT_BODY,
            fontSize: 26,
            fontWeight: 700,
            color: PALETTE.vermilion,
            letterSpacing: TYPE_SCALE.tracking,
          }}
        >
          RBI NAYA RULE • 2027
        </span>
      </div>
      {lines.map((ln, i) => (
        <div
          key={i}
          style={{
            fontFamily: FONT_HEADING,
            fontSize,
            fontWeight: 800,
            color: PALETTE.ink,
            lineHeight: 1.12,
            letterSpacing: TYPE_SCALE.tracking,
          }}
        >
          {ln}
        </div>
      ))}
    </div>
  );
};
