import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxCue, useWordTrigger } from "../motion";

export const SwpPhaseSwitchBanner: React.FC<{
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

  const rotY = interpolate(spr, [0, 1], [75, 0]);
  const ledOn = Math.floor(localFrame / 8) % 2 === 0;

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 174,
        padding: "28px 44px",
        borderRadius: 32,
        backgroundColor: PALETTE.ink,
        border: `3px solid ${PALETTE.jade}`,
        transform: `perspective(900px) rotateY(${rotY}deg)`,
        opacity: spr * exitOpacity,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        color: "#FFFFFF",
      }}
    >
      <SfxCue file="switch.wav" triggerLocalFrame={triggerFrame - shotStart} volume={0.14} />
      <div>
        <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 25, color: PALETTE.jadeSoft }}>
          SIP OFF • SWP MODE ACTIVATED
        </div>
        <div style={{ marginTop: 6, fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 48 }}>
          PHASE 2: MONTHLY PAYOUT
        </div>
      </div>

      <div
        style={{
          padding: "14px 28px",
          borderRadius: 999,
          backgroundColor: PALETTE.jade,
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <div
          style={{
            width: 18,
            height: 18,
            borderRadius: "50%",
            backgroundColor: ledOn ? "#FFFFFF" : PALETTE.jadeSoft,
          }}
        />
        <span style={{ fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 28 }}>SWP ON</span>
      </div>
    </div>
  );
};
