import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE, TYPE_CEILING } from "../theme";
import { SfxCue, useCountUp, useVoiceWaveform, useWordTrigger } from "../motion";

export const OneLakhSalaryFaucet: React.FC<{
  shotStart: number;
  triggerFrame: number;
  shotEndFrame: number;
}> = ({ shotStart, triggerFrame, shotEndFrame }) => {
  const { visible, elapsed, spr, settleScale, exitOpacity, localFrame } = useWordTrigger(
    shotStart,
    triggerFrame,
    false,
    shotEndFrame
  );
  const wave = useVoiceWaveform(8);
  if (!visible) return null;

  const monthlyAmt = useCountUp(elapsed, 0, 100000, 26, 0).toLocaleString("en-IN");
  const coinDrop = (localFrame * 5.2) % 140;
  const energy = wave.reduce((a, b) => a + b, 0) / Math.max(1, wave.length);
  const tankPulse = 1 + energy * 0.03;

  return (
    <div
      style={{
        position: "absolute",
        top: 206,
        left: 0,
        width: 984,
        height: 586,
        padding: "38px 44px",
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
      <svg width="390" height="490" viewBox="0 0 390 490">
        {/* Fund tank */}
        <g transform={`translate(195,120) scale(${tankPulse}) translate(-195,-120)`}>
          <rect x="45" y="25" width="300" height="170" rx="30" fill={PALETTE.ultramarine} stroke={PALETTE.ink} strokeWidth="5" />
          <text x="195" y="102" textAnchor="middle" fill="#FFFFFF" fontFamily={FONT_HEADING} fontWeight="800" fontSize="42">
            ₹1.9 Cr
          </text>
          <text x="195" y="144" textAnchor="middle" fill={PALETTE.ultramarineSoft} fontFamily={FONT_BODY} fontWeight="700" fontSize="22">
            STAYING INVESTED
          </text>
        </g>

        {/* Faucet nozzle */}
        <path d="M 180 195 V 245 H 225 V 270" fill="none" stroke={PALETTE.ink} strokeWidth="18" strokeLinecap="round" />

        {/* Falling rupee stream */}
        <circle cx="225" cy={280 + coinDrop} r="20" fill={PALETTE.jade} stroke={PALETTE.ink} strokeWidth="3" />
        <text x="225" y={288 + coinDrop} textAnchor="middle" fill="#FFFFFF" fontFamily={FONT_HEADING} fontWeight="800" fontSize="22">
          ₹
        </text>

        {/* Bank receiver */}
        <rect x="75" y="385" width="280" height="90" rx="22" fill={PALETTE.jadeSoft} stroke={PALETTE.jade} strokeWidth="4" />
        <text x="215" y="440" textAnchor="middle" fill={PALETTE.ink} fontFamily={FONT_HEADING} fontWeight="800" fontSize="30">
          YOUR BANK A/C
        </text>
      </svg>

      <div style={{ width: 470, display: "flex", flexDirection: "column", gap: 22 }}>
        <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 28, color: PALETTE.jade }}>
          HAR MAHINE NIKALIYE
        </div>
        <div
          style={{
            fontFamily: FONT_HEADING,
            fontWeight: 800,
            fontSize: Math.min(TYPE_CEILING.heroNumMax, 80),
            lineHeight: 1.0,
            color: PALETTE.ink,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          ₹{monthlyAmt}
        </div>
        <div
          style={{
            padding: "22px 26px",
            borderRadius: 24,
            backgroundColor: PALETTE.jadeSoft,
            border: `2px solid ${PALETTE.jade}`,
            fontFamily: FONT_BODY,
            fontWeight: 700,
            fontSize: 28,
            color: PALETTE.ink,
          }}
        >
          Sirf zaroorat ke units redeem hote hain — baki paisa badhta rehta hai!
        </div>
      </div>
    </div>
  );
};
