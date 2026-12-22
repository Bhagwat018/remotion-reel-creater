import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxCue, useWordTrigger } from "../motion";

export const SipFriendPingBubble: React.FC<{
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

  const slideY = interpolate(spr, [0, 1], [50, 0]);

  return (
    <div
      style={{
        position: "absolute",
        top: 662,
        left: 0,
        width: 984,
        height: 392,
        padding: "36px 44px",
        borderRadius: 34,
        backgroundColor: PALETTE.surfaceElevated,
        border: `3px solid ${PALETTE.borderStrong}`,
        transform: `translateY(${slideY}px)`,
        opacity: spr * exitOpacity,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <SfxCue file="pop.mp3" triggerLocalFrame={triggerFrame - shotStart} volume={0.14} />
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div
          style={{
            width: 68,
            height: 68,
            borderRadius: "50%",
            backgroundColor: PALETTE.jade,
            color: "#FFFFFF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: FONT_HEADING,
            fontWeight: 800,
            fontSize: 32,
          }}
        >
          ✓
        </div>
        <div>
          <div style={{ fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 34, color: PALETTE.ink }}>
            SIP Friend • Forwarded
          </div>
          <div style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 25, color: PALETTE.inkMuted }}>
            "Bro, SWP tax + inflation math dekha?"
          </div>
        </div>
      </div>

      <div
        style={{
          padding: "24px 30px",
          borderRadius: 24,
          backgroundColor: PALETTE.jadeSoft,
          border: `2px solid ${PALETTE.jade}`,
          fontFamily: FONT_BODY,
          fontWeight: 700,
          fontSize: 28,
          color: PALETTE.ink,
        }}
      >
        Save aur Share karo taaki har SIP investor ko poora math pata ho.
      </div>
    </div>
  );
};
