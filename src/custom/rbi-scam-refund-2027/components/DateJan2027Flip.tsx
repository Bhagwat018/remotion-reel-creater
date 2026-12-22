import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE, TYPE_SCALE } from "../theme";
import { ScheduledSfx, useWordTrigger } from "../motion";

export const DateJan2027Flip: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 183,
  triggerFrame = 183,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const rotX = interpolate(spr, [0, 1], [-65, 0]);
  const floatY = Math.sin(elapsed * 0.1) * 5;

  return (
    <div
      data-el="DateJan2027Flip"
      style={{
        position: "absolute",
        top: 386,
        left: 0,
        width: 470,
        height: 460,
        backgroundColor: PALETTE.cardBg,
        border: `4px solid ${PALETTE.borderDark}`,
        borderRadius: 30,
        overflow: "hidden",
        boxShadow: `10px 10px 0px ${PALETTE.cerulean}`,
        transform: `perspective(900px) rotateX(${rotX}deg) translateY(${floatY}px)`,
        opacity: spr,
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="page-turn.wav" />
      <div
        style={{
          backgroundColor: PALETTE.cerulean,
          padding: "22px 40px",
          borderBottom: `4px solid ${PALETTE.borderDark}`,
          fontFamily: FONT_HEADING,
          fontSize: 34,
          fontWeight: 800,
          color: "#FFFFFF",
          letterSpacing: TYPE_SCALE.tracking,
        }}
      >
        JANUARY 2027
      </div>
      <div
        style={{
          flex: 1,
          padding: 40,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            fontFamily: FONT_HEADING,
            fontSize: 92,
            fontWeight: 800,
            color: PALETTE.ink,
            fontVariantNumeric: "tabular-nums",
            lineHeight: 0.95,
          }}
        >
          01
        </div>
        <div
          style={{
            fontFamily: FONT_BODY,
            fontSize: 30,
            fontWeight: 700,
            color: PALETTE.cerulean,
          }}
        >
          EFFECTIVE DATE
        </div>
        <div
          style={{
            fontFamily: FONT_BODY,
            fontSize: 26,
            fontWeight: 600,
            color: PALETTE.inkMuted,
          }}
        >
          Naye scam rules shuru
        </div>
      </div>
    </div>
  );
};
