import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxCue, useWordTrigger } from "../motion";

export const SipAccumulationBadge: React.FC<{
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

  const slideX = interpolate(spr, [0, 1], [-90, 0]);
  const bob = Math.sin(localFrame * 0.14) * 4;

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 472,
        height: 760,
        padding: "42px 38px",
        borderRadius: 34,
        backgroundColor: PALETTE.ultramarine,
        border: `3px solid ${PALETTE.borderStrong}`,
        boxShadow: "0 18px 40px rgba(43, 58, 224, 0.22)",
        transform: `translate3d(${slideX}px, ${bob}px, 0)`,
        opacity: spr * exitOpacity,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        color: "#FFFFFF",
      }}
    >
      <SfxCue file="whoosh.wav" triggerLocalFrame={triggerFrame - shotStart} volume={0.14} />
      <div
        style={{
          alignSelf: "flex-start",
          padding: "8px 20px",
          borderRadius: 999,
          backgroundColor: "rgba(255,255,255,0.18)",
          fontFamily: FONT_BODY,
          fontWeight: 700,
          fontSize: 25,
        }}
      >
        STEP 1 • BUILD
      </div>

      <div>
        <div
          style={{
            fontFamily: FONT_HEADING,
            fontWeight: 800,
            fontSize: 88,
            lineHeight: 0.95,
            letterSpacing: "-0.01em",
          }}
        >
          SIP
        </div>
        <div
          style={{
            marginTop: 18,
            fontFamily: FONT_BODY,
            fontWeight: 600,
            fontSize: 32,
            lineHeight: 1.3,
            color: PALETTE.ultramarineSoft,
          }}
        >
          Systematic Investment Plan
        </div>
      </div>

      <div
        style={{
          padding: "24px 24px",
          borderRadius: 24,
          backgroundColor: PALETTE.surfaceElevated,
          color: PALETTE.ink,
          border: `2px solid ${PALETTE.borderStrong}`,
        }}
      >
        <div style={{ fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 36, color: PALETTE.ultramarine }}>
          PAISA JODTI HAI
        </div>
        <div style={{ marginTop: 8, fontFamily: FONT_BODY, fontWeight: 600, fontSize: 26, color: PALETTE.inkMuted }}>
          Har mahine fixed jama
        </div>
      </div>
    </div>
  );
};
