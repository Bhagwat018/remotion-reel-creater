import React from "react";
import { interpolate } from "remotion";
import { FONT_HEADING, PALETTE } from "../theme";
import { SfxCue, useWordTrigger } from "../motion";

export const CuriosityQuestionTag: React.FC<{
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

  const tilt = interpolate(spr, [0, 1], [-8, -1.5]);
  const pulse = 1 + Math.sin(localFrame * 0.2) * 0.025;

  return (
    <div
      style={{
        position: "absolute",
        top: 954,
        left: 0,
        width: 984,
        height: 102,
        borderRadius: 28,
        backgroundColor: PALETTE.coral,
        border: `3px solid ${PALETTE.borderStrong}`,
        boxShadow: "0 12px 28px rgba(216, 67, 21, 0.25)",
        transform: `rotate(${tilt}deg) scale(${settleScale * pulse})`,
        opacity: exitOpacity,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 40px",
      }}
    >
      <SfxCue file="pop.mp3" triggerLocalFrame={triggerFrame - shotStart} volume={0.14} />
      <span
        style={{
          fontFamily: FONT_HEADING,
          fontWeight: 800,
          fontSize: 34,
          color: "#FFFFFF",
          letterSpacing: "0.01em",
        }}
      >
        KAISE KAAM KARTA HAI YE SYSTEM?
      </span>
    </div>
  );
};
