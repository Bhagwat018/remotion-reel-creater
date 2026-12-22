import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE, TYPE_CEILING } from "../theme";
import { SfxCue, useWordTrigger } from "../motion";

export const AhaTwoTruthsHeadline: React.FC<{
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

  const shakeX = localFrame < 10 ? Math.sin(localFrame * 2.2) * 8 : 0;

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 204,
        padding: "28px 44px",
        borderRadius: 34,
        backgroundColor: PALETTE.coral,
        border: `3px solid ${PALETTE.borderStrong}`,
        boxShadow: "0 18px 42px rgba(216, 67, 21, 0.28)",
        transform: `translateX(${shakeX}px) scale(${settleScale})`,
        opacity: spr * exitOpacity,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        color: "#FFFFFF",
      }}
    >
      <SfxCue file="whoosh.wav" triggerLocalFrame={triggerFrame - shotStart} volume={0.16} />
      <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 26, color: PALETTE.coralSoft }}>
        REALITY CHECK • DON'T MISS THIS
      </div>
      <div
        style={{
          marginTop: 6,
          fontFamily: FONT_HEADING,
          fontWeight: 800,
          fontSize: Math.min(TYPE_CEILING.headlineMax, 66),
          lineHeight: 1.04,
        }}
      >
        PAR 2 SACH JAANIYE!
      </div>
    </div>
  );
};
