import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useWordCue } from "../motion";

export const PaperPlaneArcFlight: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const planeX = interpolate(elapsed, [0, 26], [-20, 40], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div
      data-el="PaperPlaneArcFlight"
      style={{
        position: "absolute",
        top: 816,
        left: 0,
        width: 984,
        height: 188,
        backgroundColor: PALETTE.card,
        borderRadius: 28,
        border: `4px solid ${PALETTE.sapphire}`,
        padding: "24px 40px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxTrigger file="whoosh.mp3" volume={0.14} />
      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 700, color: PALETTE.sapphire }}>
          SEND NOW
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 40, fontWeight: 800, color: PALETTE.ink }}>
          Parents & WhatsApp Groups Mein Share Karein
        </div>
      </div>
      <svg width="90" height="90" viewBox="0 0 90 90" style={{ transform: `translateX(${planeX * 0.4}px)`, flexShrink: 0 }}>
        <polygon points="10,45 80,14 58,76 42,54" fill={PALETTE.sapphire} stroke={PALETTE.darkBorder} strokeWidth="4" strokeLinejoin="round" />
      </svg>
    </div>
  );
};
