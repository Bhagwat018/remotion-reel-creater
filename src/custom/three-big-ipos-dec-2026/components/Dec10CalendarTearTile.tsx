import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxAt, useWordTrigger } from "../motion";

export const Dec10CalendarTearTile: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const flipY = interpolate(elapsed, [0, 12], [-25, 0], { extrapolateRight: "clamp" });

  return (
    <div
      data-el="Dec10CalendarTearTile"
      style={{
        position: "absolute",
        top: 618,
        left: 92,
        width: 800,
        height: 410,
        transform: `translateY(${flipY}px) scale(${settleScale})`,
      }}
    >
      <SfxAt shotStart={shotStart} triggerFrame={triggerFrame} file="click.mp3" volume={0.14} />
      <div
        style={{
          backgroundColor: PALETTE.surface,
          border: `4px solid ${PALETTE.borderDark}`,
          borderRadius: 32,
          overflow: "hidden",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          boxShadow: `8px 10px 0px ${PALETTE.borderDark}`,
        }}
      >
        <div
          style={{
            backgroundColor: PALETTE.cobalt,
            color: PALETTE.surface,
            padding: "18px 40px",
            fontFamily: FONT_BODY,
            fontSize: 30,
            fontWeight: 700,
            textAlign: "center",
          }}
        >
          OPENING DATE • DECEMBER 2026
        </div>
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 28,
            padding: 36,
          }}
        >
          <span style={{ fontFamily: FONT_HEADING, fontSize: 94, fontWeight: 800, color: PALETTE.ink, fontVariantNumeric: "tabular-nums" }}>
            10
          </span>
          <div>
            <div style={{ fontFamily: FONT_HEADING, fontSize: 48, fontWeight: 800, color: PALETTE.cobalt }}>
              DECEMBER
            </div>
            <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.muted }}>
              IPO Khulne Ki Tarikh
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
