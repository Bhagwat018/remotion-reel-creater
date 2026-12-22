import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxCue, useVoiceWaveform, useWordTrigger } from "../motion";

export const FollowTechWithGenzPill: React.FC<{
  shotStart: number;
  triggerFrame: number;
  shotEndFrame: number;
}> = ({ shotStart, triggerFrame, shotEndFrame }) => {
  const { visible, spr, settleScale, localFrame } = useWordTrigger(
    shotStart,
    triggerFrame,
    false,
    shotEndFrame
  );
  const wave = useVoiceWaveform(8);
  if (!visible) return null;

  const energy = wave.reduce((a, b) => a + b, 0) / Math.max(1, wave.length);
  const pulse = 1 + energy * 0.03 + Math.sin(localFrame * 0.2) * 0.015;

  return (
    <div
      style={{
        position: "absolute",
        top: 448,
        left: 0,
        width: 984,
        height: 280,
        padding: "32px 48px",
        borderRadius: 38,
        background: `linear-gradient(135deg, ${PALETTE.ultramarine} 0%, ${PALETTE.jade} 100%)`,
        border: `4px solid ${PALETTE.borderStrong}`,
        boxShadow: "0 20px 44px rgba(43, 58, 224, 0.26)",
        transform: `scale(${settleScale * pulse})`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        color: "#FFFFFF",
      }}
    >
      <SfxCue file="ding.wav" triggerLocalFrame={triggerFrame - shotStart} volume={0.14} />
      <div>
        <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 26, color: PALETTE.jadeSoft }}>
          SMART FINANCE SIMPLIFIED
        </div>
        <div style={{ marginTop: 8, fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 52 }}>
          Follow Tech With GenZ
        </div>
      </div>

      <div
        style={{
          padding: "20px 38px",
          borderRadius: 999,
          backgroundColor: "#FFFFFF",
          color: PALETTE.ultramarine,
          fontFamily: FONT_HEADING,
          fontWeight: 800,
          fontSize: 34,
          border: `3px solid ${PALETTE.borderStrong}`,
        }}
      >
        FOLLOW +
      </div>
    </div>
  );
};
