import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useWordCue } from "../motion";

export const PlasticVoteOptionCard: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const bar = interpolate(elapsed, [0, 24], [20, 68], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const sway = Math.sin(elapsed * 0.14) * 5;

  return (
    <div
      data-el="PlasticVoteOptionCard"
      style={{
        position: "absolute",
        top: 244,
        left: 0,
        width: 430,
        height: 760,
        backgroundColor: PALETTE.sapphireSoft,
        borderRadius: 32,
        border: `4px solid ${PALETTE.sapphire}`,
        boxShadow: `8px 8px 0px ${PALETTE.darkBorder}`,
        padding: 36,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        transform: `scale(${spr}) translateY(${sway}px)`,
        opacity: spr,
      }}
    >
      <SfxTrigger file="ding.mp3" volume={0.14} />
      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 700, color: PALETTE.sapphire }}>
          OPTION A
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 48, fontWeight: 800, color: PALETTE.ink, lineHeight: 1.1, marginTop: 8 }}>
          Plastic Note
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.muted, marginTop: 8 }}>
          3X Life • Waterproof
        </div>
      </div>

      <div style={{ height: 220, display: "flex", alignItems: "flex-end" }}>
        <div style={{ width: "100%", height: `${bar}%`, backgroundColor: PALETTE.sapphire, borderRadius: 20, border: `3px solid ${PALETTE.darkBorder}`, display: "flex", alignItems: "center", justifyContent: "center", color: PALETTE.card, fontFamily: FONT_HEADING, fontSize: 42, fontWeight: 800 }}>
          {Math.round(bar)}%
        </div>
      </div>

      <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.sapphire, textAlign: "center" }}>
        Comment: "PLASTIC"
      </div>
    </div>
  );
};
