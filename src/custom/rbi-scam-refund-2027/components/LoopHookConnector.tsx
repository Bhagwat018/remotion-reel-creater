import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE, TYPE_SCALE } from "../theme";
import { ScheduledSfx, useWordTrigger } from "../motion";

export const LoopHookConnector: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 1224,
  triggerFrame = 1234,
}) => {
  const { visible, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  return (
    <div
      data-el="LoopHookConnector"
      style={{
        position: "absolute",
        top: 860,
        left: 0,
        right: 0,
        height: 360,
        backgroundColor: PALETTE.cardBg,
        border: `4px solid ${PALETTE.borderDark}`,
        borderRadius: 30,
        padding: 40,
        boxSizing: "border-box",
        transform: `translateY(${interpolate(spr, [0, 1], [80, 0])}px)`,
        opacity: spr,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="whoosh.mp3" />
      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.jade, letterSpacing: TYPE_SCALE.tracking }}>
        ↺ SEAMLESS LOOP
      </div>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 52, fontWeight: 800, color: PALETTE.ink, lineHeight: 1.12 }}>
        OTP Khud Bataya, Phir Bhi Scam Ke Paise Wapas?
      </div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.inkMuted }}>
        1 January 2027 RBI Scam Protection Rule
      </div>
    </div>
  );
};
