import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useWordCue } from "../motion";

export const FakeForwardChatBubble: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const pulse = 1 + Math.sin(elapsed * 0.22) * 0.03;

  return (
    <div
      data-el="FakeForwardChatBubble"
      style={{
        position: "absolute",
        top: 528,
        left: 344,
        width: 640,
        height: 264,
        backgroundColor: PALETTE.vermilionSoft,
        borderRadius: 28,
        border: `4px solid ${PALETTE.vermilion}`,
        padding: "28px 36px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 20,
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxTrigger file="switch.wav" volume={0.14} />
      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 700, color: PALETTE.vermilion }}>
          FAKE WHATSAPP FORWARD
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 38, fontWeight: 800, color: PALETTE.ink, textDecoration: "line-through", marginTop: 6 }}>
          "Purane Note Badalwao!"
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 600, color: PALETTE.muted, marginTop: 6 }}>
          Aisi kisi afwah par vishwas na karein
        </div>
      </div>
      <div
        style={{
          width: 84,
          height: 84,
          borderRadius: "50%",
          backgroundColor: PALETTE.vermilion,
          color: PALETTE.card,
          fontFamily: FONT_HEADING,
          fontSize: 48,
          fontWeight: 800,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          transform: `scale(${pulse})`,
        }}
      >
        ✕
      </div>
    </div>
  );
};
