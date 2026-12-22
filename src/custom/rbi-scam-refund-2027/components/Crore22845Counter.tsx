import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE, TYPE_SCALE } from "../theme";
import { ScheduledSfx, ShieldCardFrame, useCountUp, useWordTrigger } from "../motion";

export const Crore22845Counter: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 84,
  triggerFrame = 103,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const val = useCountUp(elapsed, 0, 22845, 26);

  return (
    <div
      data-el="Crore22845Counter"
      style={{
        position: "absolute",
        top: 472,
        left: 0,
        width: 550,
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="ding.mp3" />
      <ShieldCardFrame accent={PALETTE.vermilion} bg={PALETTE.cardBg} style={{ height: 590, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div>
          <div
            style={{
              fontFamily: FONT_BODY,
              fontSize: 28,
              fontWeight: 700,
              color: PALETTE.vermilion,
              letterSpacing: TYPE_SCALE.tracking,
            }}
          >
            KUL NUKSAAN (INDIA)
          </div>
          <div
            style={{
              fontFamily: FONT_HEADING,
              fontSize: 88,
              fontWeight: 800,
              color: PALETTE.ink,
              fontVariantNumeric: "tabular-nums",
              lineHeight: 1.05,
              marginTop: 18,
            }}
          >
            ₹{val.toLocaleString("en-IN")}
          </div>
          <div
            style={{
              fontFamily: FONT_HEADING,
              fontSize: 58,
              fontWeight: 800,
              color: PALETTE.vermilion,
              marginTop: 6,
            }}
          >
            CRORE
          </div>
        </div>

        {/* Visual Money-Drain Meter */}
        <div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontFamily: FONT_BODY,
              fontSize: 26,
              fontWeight: 700,
              color: PALETTE.inkMuted,
              marginBottom: 12,
            }}
          >
            <span>DIGITAL SCAM SURGE</span>
            <span style={{ color: PALETTE.vermilion }}>HIGH</span>
          </div>
          <div
            style={{
              height: 22,
              borderRadius: 99,
              backgroundColor: PALETTE.vermilionSoft,
              border: `2.5px solid ${PALETTE.borderDark}`,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${Math.round((val / 22845) * 92)}%`,
                height: "100%",
                backgroundColor: PALETTE.vermilion,
                borderRadius: 99,
              }}
            />
          </div>
          <div
            style={{
              fontFamily: FONT_BODY,
              fontSize: 26,
              fontWeight: 600,
              color: PALETTE.inkMuted,
              marginTop: 16,
            }}
          >
            Parliament / MHA 2024 Report
          </div>
        </div>
      </ShieldCardFrame>
    </div>
  );
};
