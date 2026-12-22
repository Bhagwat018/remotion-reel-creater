import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE, TYPE_SCALE } from "../theme";
import { ScheduledSfx, useWordTrigger } from "../motion";

export const ScamOtpPhoneMock: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 0,
  triggerFrame = 16,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const ty = interpolate(spr, [0, 1], [140, 0]);
  const floatY = Math.sin(elapsed * 0.1) * 7;

  return (
    <div
      data-el="ScamOtpPhoneMock"
      style={{
        position: "absolute",
        top: 780,
        left: 0,
        width: 540,
        height: 550,
        backgroundColor: PALETTE.cardBg,
        border: `4px solid ${PALETTE.borderDark}`,
        borderRadius: 34,
        padding: 40,
        boxShadow: `10px 10px 0px ${PALETTE.cerulean}`,
        transform: `translateY(${ty + floatY}px) rotate(-1.5deg)`,
        opacity: spr,
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="page-turn.wav" />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span
          style={{
            fontFamily: FONT_BODY,
            fontSize: 26,
            fontWeight: 700,
            color: PALETTE.inkMuted,
          }}
        >
          SMS ALERT
        </span>
        <div
          style={{
            padding: "6px 16px",
            borderRadius: 999,
            backgroundColor: PALETTE.vermilionSoft,
            color: PALETTE.vermilion,
            fontFamily: FONT_BODY,
            fontSize: 24,
            fontWeight: 700,
          }}
        >
          SCAM RISK
        </div>
      </div>

      {/* SMS Bubble Graphic */}
      <div
        style={{
          backgroundColor: PALETTE.bgPeriwinkle,
          border: `3px solid ${PALETTE.borderDark}`,
          borderRadius: 22,
          padding: 28,
        }}
      >
        <div
          style={{
            fontFamily: FONT_BODY,
            fontSize: 28,
            fontWeight: 600,
            color: PALETTE.inkMuted,
          }}
        >
          Aapka Bank OTP:
        </div>
        <div
          style={{
            fontFamily: FONT_HEADING,
            fontSize: 76,
            fontWeight: 800,
            color: PALETTE.cerulean,
            fontVariantNumeric: "tabular-nums",
            letterSpacing: "0.02em",
            marginTop: 6,
          }}
        >
          482 910
        </div>
        <div
          style={{
            marginTop: 14,
            height: 10,
            borderRadius: 99,
            backgroundColor: PALETTE.vermilionSoft,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: "78%",
              height: "100%",
              backgroundColor: PALETTE.vermilion,
            }}
          />
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontFamily: FONT_BODY,
          fontSize: 28,
          fontWeight: 700,
          color: PALETTE.ink,
          letterSpacing: TYPE_SCALE.tracking,
        }}
      >
        <span>Shared by mistake</span>
        <span style={{ color: PALETTE.vermilion }}>- ₹20,000</span>
      </div>
    </div>
  );
};
