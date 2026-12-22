import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useTickerNumber, useWordCue } from "../motion";

export const Dec4CalendarLeaf: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const dayVal = useTickerNumber(elapsed, 1, 4, 16);
  const tilt = interpolate(Math.sin(elapsed * 0.1), [-1, 1], [-1.5, 1.5]);

  return (
    <div
      data-el="Dec4CalendarLeaf"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 430,
        height: 792,
        backgroundColor: PALETTE.card,
        borderRadius: 34,
        border: `4px solid ${PALETTE.darkBorder}`,
        boxShadow: `10px 10px 0px ${PALETTE.sapphire}`,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        transform: `scale(${spr}) rotate(${tilt}deg)`,
        opacity: spr,
      }}
    >
      <SfxTrigger file="page-turn.wav" volume={0.16} />
      <div
        style={{
          backgroundColor: PALETTE.sapphire,
          color: PALETTE.card,
          padding: "32px 36px",
          textAlign: "center",
          fontFamily: FONT_HEADING,
          fontSize: 44,
          fontWeight: 800,
          letterSpacing: "0.02em",
        }}
      >
        DECEMBER
      </div>
      <div
        style={{
          flex: 1,
          padding: 40,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            fontFamily: FONT_HEADING,
            fontSize: 96,
            fontWeight: 800,
            color: PALETTE.vermilion,
            fontVariantNumeric: "tabular-nums",
            lineHeight: 1,
          }}
        >
          {dayVal}
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 48, fontWeight: 700, color: PALETTE.ink }}>
          2026
        </div>
        <div
          style={{
            width: "100%",
            backgroundColor: PALETTE.sapphireSoft,
            border: `3px solid ${PALETTE.sapphire}`,
            borderRadius: 20,
            padding: "18px 20px",
            textAlign: "center",
            fontFamily: FONT_BODY,
            fontSize: 28,
            fontWeight: 700,
            color: PALETTE.sapphire,
          }}
        >
          MPC BRIEFING DAY
        </div>
      </div>
    </div>
  );
};
