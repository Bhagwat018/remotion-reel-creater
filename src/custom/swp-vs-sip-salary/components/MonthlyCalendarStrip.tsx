import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxCue, useWordTrigger } from "../motion";

export const MonthlyCalendarStrip: React.FC<{
  shotStart: number;
  triggerFrame: number;
  shotEndFrame: number;
}> = ({ shotStart, triggerFrame, shotEndFrame }) => {
  const { visible, spr, exitOpacity, localFrame } = useWordTrigger(
    shotStart,
    triggerFrame,
    false,
    shotEndFrame
  );
  if (!visible) return null;

  const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN"];
  const activeIdx = Math.floor((localFrame / 8) % months.length);
  const slideY = interpolate(spr, [0, 1], [44, 0]);

  return (
    <div
      style={{
        position: "absolute",
        top: 780,
        left: 0,
        width: 984,
        height: 146,
        padding: "24px 36px",
        borderRadius: 28,
        backgroundColor: PALETTE.surfaceElevated,
        border: `3px solid ${PALETTE.borderStrong}`,
        transform: `translateY(${slideY}px)`,
        opacity: spr * exitOpacity,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 16,
      }}
    >
      <SfxCue file="click.mp3" triggerLocalFrame={triggerFrame - shotStart} volume={0.12} />
      {months.map((m, idx) => {
        const isHit = idx === activeIdx;
        return (
          <div
            key={m}
            style={{
              flex: 1,
              height: 92,
              borderRadius: 20,
              backgroundColor: isHit ? PALETTE.jade : PALETTE.surfaceSubtle,
              border: `2px solid ${isHit ? PALETTE.borderStrong : PALETTE.border}`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              transform: isHit ? "scale(1.06)" : "scale(1)",
            }}
          >
            <span
              style={{
                fontFamily: FONT_HEADING,
                fontWeight: 800,
                fontSize: 28,
                color: isHit ? "#FFFFFF" : PALETTE.ink,
              }}
            >
              {m}
            </span>
            <span
              style={{
                fontFamily: FONT_BODY,
                fontWeight: 700,
                fontSize: 24,
                color: isHit ? PALETTE.jadeSoft : PALETTE.jade,
              }}
            >
              +₹
            </span>
          </div>
        );
      })}
    </div>
  );
};
