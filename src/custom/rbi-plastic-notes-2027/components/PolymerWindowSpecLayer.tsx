import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useWordCue } from "../motion";

export const PolymerWindowSpecLayer: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const sweep = interpolate((elapsed * 11) % 380, [0, 380], [-100, 420]);

  return (
    <div
      data-el="PolymerWindowSpecLayer"
      style={{
        position: "absolute",
        top: 568,
        left: 580,
        width: 404,
        height: 224,
        backgroundColor: PALETTE.jadeSoft,
        borderRadius: 28,
        border: `4px solid ${PALETTE.jade}`,
        boxShadow: `6px 6px 0px ${PALETTE.darkBorder}`,
        padding: "24px 32px",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 10,
        transform: `scale(${spr}) rotate(${interpolate(spr, [0, 1], [-4, 0])}deg)`,
        opacity: spr,
      }}
    >
      <SfxTrigger file="whoosh.mp3" volume={0.14} />
      <div
        style={{
          position: "absolute",
          top: 0,
          left: sweep,
          width: 70,
          height: "100%",
          background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.65), transparent)",
          transform: "skewX(-20deg)",
        }}
      />
      <div style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 700, color: PALETTE.jade }}>
        BOPP SUBSTRATE
      </div>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 40, fontWeight: 800, color: PALETTE.ink, lineHeight: 1.1 }}>
        Plastic Polymer
      </div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 600, color: PALETTE.muted }}>
        Waterproof Clear Window
      </div>
    </div>
  );
};
