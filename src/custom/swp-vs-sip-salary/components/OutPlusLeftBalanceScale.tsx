import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxCue, useWordTrigger } from "../motion";

export const OutPlusLeftBalanceScale: React.FC<{
  shotStart: number;
  triggerFrame: number;
  shotEndFrame: number;
}> = ({ shotStart, triggerFrame, shotEndFrame }) => {
  const { visible, spr, exitOpacity } = useWordTrigger(
    shotStart,
    triggerFrame,
    false,
    shotEndFrame
  );
  if (!visible) return null;

  const slideY = interpolate(spr, [0, 1], [44, 0]);

  return (
    <div
      style={{
        position: "absolute",
        top: 574,
        left: 0,
        width: 984,
        height: 294,
        display: "flex",
        gap: 28,
        transform: `translateY(${slideY}px)`,
        opacity: spr * exitOpacity,
      }}
    >
      <SfxCue file="pop.mp3" triggerLocalFrame={triggerFrame - shotStart} volume={0.12} />
      <div
        style={{
          flex: 1,
          padding: "32px 36px",
          borderRadius: 32,
          backgroundColor: PALETTE.surfaceElevated,
          border: `3px solid ${PALETTE.copper}`,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 25, color: PALETTE.copper }}>
          WITHDRAWN (20 YRS)
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 58, color: PALETTE.ink }}>
          ₹2.4 Cr
        </div>
        <div style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 26, color: PALETTE.inkMuted }}>
          Salary ke roop mein mila
        </div>
      </div>

      <div
        style={{
          flex: 1,
          padding: "32px 36px",
          borderRadius: 32,
          backgroundColor: PALETTE.jadeSoft,
          border: `3px solid ${PALETTE.jade}`,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 25, color: PALETTE.jade }}>
          REMAINING BALANCE
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 58, color: PALETTE.jade }}>
          ₹5.6 Cr
        </div>
        <div style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 26, color: PALETTE.ink }}>
          Fund mein bacha raha
        </div>
      </div>
    </div>
  );
};
