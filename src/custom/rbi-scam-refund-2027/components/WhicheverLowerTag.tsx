import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE, TYPE_SCALE } from "../theme";
import { ScheduledSfx, useWordTrigger } from "../motion";

export const WhicheverLowerTag: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 438,
  triggerFrame = 463,
}) => {
  const { visible, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  return (
    <div
      data-el="WhicheverLowerTag"
      style={{
        position: "absolute",
        top: 1066,
        left: 0,
        right: 0,
        height: 256,
        backgroundColor: PALETTE.bgApricot,
        border: `4px solid ${PALETTE.borderDark}`,
        borderRadius: 28,
        padding: 40,
        boxSizing: "border-box",
        transform: `translateY(${interpolate(spr, [0, 1], [80, 0])}px)`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="pop.mp3" />
      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.tangerine, letterSpacing: TYPE_SCALE.tracking }}>
          RBI PAYOUT FORMULA
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 800, color: PALETTE.ink, marginTop: 8 }}>
          85% ya ₹25,000 — Jo Kam Ho
        </div>
      </div>

      <div style={{ backgroundColor: PALETTE.ink, color: "#FFFFFF", borderRadius: 20, padding: "18px 28px", fontFamily: FONT_HEADING, fontSize: 32, fontWeight: 800 }}>
        MIN()
      </div>
    </div>
  );
};
