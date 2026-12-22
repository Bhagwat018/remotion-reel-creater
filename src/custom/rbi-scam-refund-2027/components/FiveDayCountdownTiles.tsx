import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { ScheduledSfx, ShieldCardFrame, useWordTrigger } from "../motion";

export const FiveDayCountdownTiles: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 570,
  triggerFrame = 570,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const days = ["D1", "D2", "D3", "D4", "D5"];

  return (
    <div
      data-el="FiveDayCountdownTiles"
      style={{
        position: "absolute",
        top: 380,
        left: 0,
        width: 492,
        transform: `translateX(${interpolate(spr, [0, 1], [-100, 0])}px)`,
        opacity: spr,
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="click.mp3" />
      <ShieldCardFrame accent={PALETTE.cerulean} style={{ height: 610, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.cerulean }}>
            REPORT WINDOW
          </div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 88, fontWeight: 800, color: PALETTE.ink, fontVariantNumeric: "tabular-nums", lineHeight: 1.05, marginTop: 8 }}>
            5 DIN
          </div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.inkMuted, marginTop: 8 }}>
            5 Calendar Days Max
          </div>
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          {days.map((d, i) => {
            const active = elapsed >= i * 4;
            return (
              <div
                key={d}
                style={{
                  flex: 1,
                  height: 112,
                  borderRadius: 16,
                  border: `3px solid ${PALETTE.borderDark}`,
                  backgroundColor: active ? PALETTE.cerulean : PALETTE.bgPeriwinkle,
                  color: active ? "#FFFFFF" : PALETTE.inkMuted,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: FONT_HEADING,
                  fontSize: 30,
                  fontWeight: 800,
                }}
              >
                {d}
              </div>
            );
          })}
        </div>
      </ShieldCardFrame>
    </div>
  );
};
