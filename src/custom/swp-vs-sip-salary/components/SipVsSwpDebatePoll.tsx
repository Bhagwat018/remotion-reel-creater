import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxCue, useWordTrigger } from "../motion";

export const SipVsSwpDebatePoll: React.FC<{
  shotStart: number;
  triggerFrame: number;
  shotEndFrame: number;
}> = ({ shotStart, triggerFrame, shotEndFrame }) => {
  const { visible, spr } = useWordTrigger(shotStart, triggerFrame, false, shotEndFrame);
  if (!visible) return null;

  const slideY = interpolate(spr, [0, 1], [-30, 0]);

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 416,
        padding: "36px 44px",
        borderRadius: 36,
        backgroundColor: PALETTE.surfaceElevated,
        border: `3px solid ${PALETTE.borderStrong}`,
        transform: `translateY(${slideY}px)`,
        opacity: spr,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <SfxCue file="pop.mp3" triggerLocalFrame={triggerFrame - shotStart} volume={0.14} />
      <div>
        <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 25, color: PALETTE.ultramarine }}>
          COMMENT BELOW
        </div>
        <div style={{ marginTop: 6, fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 44, color: PALETTE.ink }}>
          AAP KAUNSA TOPIC SAMJHEIN?
        </div>
      </div>

      <div style={{ display: "flex", gap: 24 }}>
        <div
          style={{
            flex: 1,
            padding: "24px 28px",
            borderRadius: 24,
            backgroundColor: PALETTE.ultramarineSoft,
            border: `3px solid ${PALETTE.ultramarine}`,
          }}
        >
          <div style={{ fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 32, color: PALETTE.ultramarine }}>
            1. STEP-UP SIP MATH
          </div>
          <div style={{ marginTop: 6, fontFamily: FONT_BODY, fontWeight: 600, fontSize: 25, color: PALETTE.inkMuted }}>
            Inflation ko kaise beat karein
          </div>
        </div>

        <div
          style={{
            flex: 1,
            padding: "24px 28px",
            borderRadius: 24,
            backgroundColor: PALETTE.jadeSoft,
            border: `3px solid ${PALETTE.jade}`,
          }}
        >
          <div style={{ fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 32, color: PALETTE.jade }}>
            2. SWP TAX PLAN
          </div>
          <div style={{ marginTop: 6, fontFamily: FONT_BODY, fontWeight: 600, fontSize: 25, color: PALETTE.inkMuted }}>
            ₹1.25L exemption breakdown
          </div>
        </div>
      </div>
    </div>
  );
};
