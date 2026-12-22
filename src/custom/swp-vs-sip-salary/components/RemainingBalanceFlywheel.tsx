import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxCue, useVoiceWaveform, useWordTrigger } from "../motion";

export const RemainingBalanceFlywheel: React.FC<{
  shotStart: number;
  triggerFrame: number;
  shotEndFrame: number;
}> = ({ shotStart, triggerFrame, shotEndFrame }) => {
  const { visible, spr, settleScale, exitOpacity, localFrame } = useWordTrigger(
    shotStart,
    triggerFrame,
    false,
    shotEndFrame
  );
  const wave = useVoiceWaveform(8);
  if (!visible) return null;

  const spin1 = localFrame * 1.9;
  const spin2 = -localFrame * 2.4;
  const energy = wave.reduce((a, b) => a + b, 0) / Math.max(1, wave.length);
  const haloScale = 1 + energy * 0.045;

  return (
    <div
      style={{
        position: "absolute",
        top: 212,
        left: 0,
        width: 984,
        height: 540,
        padding: "36px 44px",
        borderRadius: 36,
        backgroundColor: PALETTE.surfaceElevated,
        border: `3px solid ${PALETTE.borderStrong}`,
        transform: `scale(${settleScale})`,
        opacity: spr * exitOpacity,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <SfxCue file="pop.mp3" triggerLocalFrame={triggerFrame - shotStart} volume={0.14} />
      <svg width="420" height="420" viewBox="0 0 420 420" style={{ transform: `scale(${haloScale})` }}>
        <circle cx="210" cy="210" r="180" fill={PALETTE.ultramarineSoft} stroke={PALETTE.ultramarine} strokeWidth="6" />
        <g transform={`translate(210,210) rotate(${spin1})`}>
          <circle cx="0" cy="0" r="146" fill="none" stroke={PALETTE.jade} strokeWidth="14" strokeDasharray="36 18" />
        </g>
        <g transform={`translate(210,210) rotate(${spin2})`}>
          <circle cx="0" cy="0" r="106" fill="none" stroke={PALETTE.copper} strokeWidth="10" strokeDasharray="22 14" />
        </g>
        <circle cx="210" cy="210" r="68" fill={PALETTE.ink} />
        <text x="210" y="224" textAnchor="middle" fill="#FFFFFF" fontFamily={FONT_HEADING} fontWeight="800" fontSize="42">
          10%
        </text>
      </svg>

      <div style={{ width: 440, display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 28, color: PALETTE.ultramarine }}>
          ACTIVE COMPOUNDING
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 48, lineHeight: 1.1, color: PALETTE.ink }}>
          Bacha Hua Paisa Rukta Nahi!
        </div>
        <div
          style={{
            padding: "22px 26px",
            borderRadius: 22,
            backgroundColor: PALETTE.jadeSoft,
            border: `2px solid ${PALETTE.jade}`,
            fontFamily: FONT_BODY,
            fontWeight: 700,
            fontSize: 28,
            color: PALETTE.ink,
          }}
        >
          Har mahine 1L nikalne ke baad bhi baki units grow karte hain.
        </div>
      </div>
    </div>
  );
};
