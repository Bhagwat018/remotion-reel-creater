import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useWordCue } from "../motion";

export const BoppSpecTag: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const bob = Math.sin(elapsed * 0.16) * 4;

  return (
    <div
      data-el="BoppSpecTag"
      style={{
        position: "absolute",
        top: 816,
        left: 0,
        width: 470,
        height: 188,
        backgroundColor: PALETTE.card,
        borderRadius: 28,
        border: `4px solid ${PALETTE.sapphire}`,
        padding: "24px 32px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 6,
        transform: `scale(${spr}) translateY(${bob}px)`,
        opacity: spr,
      }}
    >
      <SfxTrigger file="click.mp3" volume={0.14} />
      <div style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 700, color: PALETTE.sapphire }}>
        MATERIAL SCIENCE
      </div>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 34, fontWeight: 800, color: PALETTE.ink }}>
        BOPP Plastic Film
      </div>
    </div>
  );
};
