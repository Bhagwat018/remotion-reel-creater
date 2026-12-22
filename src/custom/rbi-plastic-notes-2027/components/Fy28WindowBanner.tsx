import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useWordCue } from "../motion";

export const Fy28WindowBanner: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const bob = Math.sin(elapsed * 0.16) * 4;

  return (
    <div
      data-el="Fy28WindowBanner"
      style={{
        position: "absolute",
        top: 816,
        left: 0,
        width: 984,
        height: 188,
        backgroundColor: PALETTE.sapphireSoft,
        borderRadius: 28,
        border: `4px solid ${PALETTE.sapphire}`,
        padding: "26px 40px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        transform: `scale(${spr}) translateY(${bob}px)`,
        opacity: spr,
      }}
    >
      <SfxTrigger file="pop.mp3" volume={0.14} />
      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.sapphire }}>
          NO FIXED DATE YET
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 40, fontWeight: 800, color: PALETTE.ink }}>
          Climate & Machine Testing Ke Baad
        </div>
      </div>
      <div
        style={{
          backgroundColor: PALETTE.sapphire,
          color: PALETTE.card,
          fontFamily: FONT_HEADING,
          fontSize: 32,
          fontWeight: 800,
          padding: "16px 28px",
          borderRadius: 18,
        }}
      >
        FY28
      </div>
    </div>
  );
};
