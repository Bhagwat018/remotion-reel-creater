import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxCue, useWordTrigger } from "../motion";

export const MidpointFlipBanner: React.FC<{
  shotStart: number;
  triggerFrame: number;
  shotEndFrame: number;
}> = ({ shotStart, triggerFrame, shotEndFrame }) => {
  const { visible, spr, settleScale, exitOpacity, localFrame } = useWordTrigger(
    shotStart,
    triggerFrame,
    false,
    shotEndFrame
  );
  if (!visible) return null;

  const pulse = 1 + Math.sin(localFrame * 0.22) * 0.02;

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 180,
        padding: "28px 44px",
        borderRadius: 32,
        backgroundColor: PALETTE.ultramarine,
        border: `3px solid ${PALETTE.borderStrong}`,
        transform: `scale(${settleScale * pulse})`,
        opacity: spr * exitOpacity,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        color: "#FFFFFF",
      }}
    >
      <SfxCue file="whoosh.wav" triggerLocalFrame={triggerFrame - shotStart} volume={0.14} />
      <div>
        <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 25, color: PALETTE.ultramarineSoft }}>
          MIDPOINT REVEAL • BACHE PAISE KA ENGINE
        </div>
        <div style={{ marginTop: 6, fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 48 }}>
          REMAINING CORPUS STILL GROWS
        </div>
      </div>
    </div>
  );
};
