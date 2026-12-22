import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useWordCue } from "../motion";

export const PaperNoteVaultCard: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const bob = Math.sin(elapsed * 0.14) * 5;

  return (
    <div
      data-el="PaperNoteVaultCard"
      style={{
        position: "absolute",
        top: 204,
        left: 344,
        width: 360,
        height: 300,
        backgroundColor: PALETTE.ochreSoft,
        borderRadius: 28,
        border: `4px solid ${PALETTE.ochre}`,
        padding: "28px 32px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        transform: `scale(${spr}) translateY(${bob}px)`,
        opacity: spr,
      }}
    >
      <SfxTrigger file="click.mp3" volume={0.14} />
      <div style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 700, color: PALETTE.ochre }}>
        OLD PAPER NOTES
      </div>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 56, fontWeight: 800, color: PALETTE.ink, lineHeight: 1.05 }}>
        ₹10 & ₹20
      </div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.muted }}>
        Saath-saath chalenge
      </div>
    </div>
  );
};
