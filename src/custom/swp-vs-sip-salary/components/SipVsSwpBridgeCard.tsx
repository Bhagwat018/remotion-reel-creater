import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxCue, useWordTrigger } from "../motion";

export const SipVsSwpBridgeCard: React.FC<{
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

  const scaleX = interpolate(spr, [0, 1], [0.85, 1]);
  const dash = -localFrame * 4;

  return (
    <div
      style={{
        position: "absolute",
        top: 786,
        left: 0,
        width: 984,
        height: 270,
        padding: "32px 44px",
        borderRadius: 34,
        backgroundColor: PALETTE.surfaceElevated,
        border: `3px solid ${PALETTE.borderStrong}`,
        transform: `scale(${scaleX})`,
        opacity: spr * exitOpacity,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <SfxCue file="ding.wav" triggerLocalFrame={triggerFrame - shotStart} volume={0.14} />
      <div
        style={{
          width: 310,
          padding: "26px 28px",
          borderRadius: 24,
          backgroundColor: PALETTE.ultramarineSoft,
          border: `2px solid ${PALETTE.ultramarine}`,
          textAlign: "center",
        }}
      >
        <div style={{ fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 42, color: PALETTE.ultramarine }}>
          SIP
        </div>
        <div style={{ marginTop: 6, fontFamily: FONT_BODY, fontWeight: 700, fontSize: 26, color: PALETTE.ink }}>
          Paisa Dalna (Input)
        </div>
      </div>

      <svg width="210" height="80" viewBox="0 0 210 80">
        <line x1="10" y1="40" x2="180" y2="40" stroke={PALETTE.ink} strokeWidth="7" strokeDasharray="14 10" strokeDashoffset={dash} />
        <polygon points="172,24 202,40 172,56" fill={PALETTE.jade} />
      </svg>

      <div
        style={{
          width: 310,
          padding: "26px 28px",
          borderRadius: 24,
          backgroundColor: PALETTE.jadeSoft,
          border: `2px solid ${PALETTE.jade}`,
          textAlign: "center",
        }}
      >
        <div style={{ fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 42, color: PALETTE.jade }}>
          SWP
        </div>
        <div style={{ marginTop: 6, fontFamily: FONT_BODY, fontWeight: 700, fontSize: 26, color: PALETTE.ink }}>
          Salary Nikalna (Output)
        </div>
      </div>
    </div>
  );
};
