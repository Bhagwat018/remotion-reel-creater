import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useWordCue } from "../motion";

export const PolymerShrinkDemoCard: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const shrinkScale = interpolate(elapsed, [0, 24], [1.0, 0.72], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const skew = interpolate(elapsed, [0, 24], [0, 10], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div
      data-el="PolymerShrinkDemoCard"
      style={{
        position: "absolute",
        top: 214,
        left: 354,
        width: 630,
        height: 578,
        backgroundColor: PALETTE.card,
        borderRadius: 30,
        border: `4px solid ${PALETTE.darkBorder}`,
        boxShadow: `10px 10px 0px ${PALETTE.vermilion}`,
        padding: 40,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxTrigger file="whoosh.mp3" volume={0.14} />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 800, color: PALETTE.ink }}>
        Note Sikud Sakta Hai!
      </div>

      <div style={{ height: 280, backgroundColor: PALETTE.vermilionSoft, borderRadius: 24, border: `3px dashed ${PALETTE.vermilion}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div
          style={{
            width: 390,
            height: 170,
            borderRadius: 20,
            backgroundColor: PALETTE.jadeSoft,
            border: `4px solid ${PALETTE.vermilion}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-around",
            transform: `scale(${shrinkScale}) skewX(${skew}deg)`,
          }}
        >
          <span style={{ fontFamily: FONT_HEADING, fontSize: 56, fontWeight: 800, color: PALETTE.jade }}>₹20</span>
          <span style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.vermilion }}>WARPED!</span>
        </div>
      </div>

      <div style={{ fontFamily: FONT_BODY, fontSize: 27, fontWeight: 600, color: PALETTE.muted }}>
        90–120°C+ par BOPP film mud aur sikud sakti hai
      </div>
    </div>
  );
};
