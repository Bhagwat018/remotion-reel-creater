import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useWordCue } from "../motion";

export const HookStatusStrip: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const dotOpacity = 0.45 + Math.abs(Math.sin(elapsed * 0.25)) * 0.55;

  return (
    <div
      data-el="HookStatusStrip"
      style={{
        position: "absolute",
        top: 816,
        left: 504,
        width: 480,
        height: 188,
        backgroundColor: PALETTE.card,
        borderRadius: 28,
        border: `4px solid ${PALETTE.darkBorder}`,
        boxShadow: `6px 6px 0px ${PALETTE.ochre}`,
        padding: "24px 32px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 10,
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxTrigger file="click.mp3" volume={0.14} />
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ width: 16, height: 16, borderRadius: "50%", backgroundColor: PALETTE.ochre, opacity: dotOpacity }} />
        <span style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 700, color: PALETTE.ochre }}>
          DEC 2026 FACT CHECK
        </span>
      </div>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 34, fontWeight: 800, color: PALETTE.ink, lineHeight: 1.15 }}>
        Poori Sachai & 3 Niyam
      </div>
    </div>
  );
};
