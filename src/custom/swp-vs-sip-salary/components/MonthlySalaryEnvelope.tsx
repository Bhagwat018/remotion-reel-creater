import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxCue, useWordTrigger } from "../motion";

export const MonthlySalaryEnvelope: React.FC<{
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
  if (!visible) return null;

  const slideX = interpolate(spr, [0, 1], [120, 0]);
  const floatY = Math.sin(localFrame * 0.12) * 7;

  return (
    <div
      style={{
        position: "absolute",
        top: 242,
        left: 0,
        width: 984,
        height: 510,
        padding: "40px 44px",
        borderRadius: 36,
        backgroundColor: PALETTE.surfaceElevated,
        border: `3px solid ${PALETTE.borderStrong}`,
        boxShadow: "0 18px 40px rgba(27, 28, 48, 0.08)",
        transform: `translate3d(${slideX}px, ${floatY}px, 0) scale(${settleScale})`,
        opacity: spr * exitOpacity,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <SfxCue file="page-turn.wav" triggerLocalFrame={triggerFrame - shotStart} volume={0.14} />
      <svg width="410" height="390" viewBox="0 0 410 390">
        {/* Paycheck emerging from open envelope */}
        <rect x="45" y="135" width="320" height="210" rx="26" fill={PALETTE.jadeSoft} stroke={PALETTE.ink} strokeWidth="5" />
        <rect
          x="75"
          y={55 + Math.sin(localFrame * 0.15) * 8}
          width="260"
          height="165"
          rx="20"
          fill="#FFFFFF"
          stroke={PALETTE.jade}
          strokeWidth="5"
        />
        <text x="205" y={118 + Math.sin(localFrame * 0.15) * 8} textAnchor="middle" fill={PALETTE.jade} fontFamily={FONT_HEADING} fontWeight="800" fontSize="34">
          SALARY CREDIT
        </text>
        <text x="205" y={166 + Math.sin(localFrame * 0.15) * 8} textAnchor="middle" fill={PALETTE.ink} fontFamily={FONT_BODY} fontWeight="700" fontSize="24">
          Auto SWP Payout
        </text>
        <polygon points="45,145 205,255 365,145 365,345 45,345" fill={PALETTE.jade} opacity="0.9" />
        <text x="205" y="305" textAnchor="middle" fill="#FFFFFF" fontFamily={FONT_HEADING} fontWeight="800" fontSize="30">
          FIXED EVERY MONTH
        </text>
      </svg>

      <div style={{ width: 450, display: "flex", flexDirection: "column", gap: 20 }}>
        <div
          style={{
            padding: "22px 28px",
            borderRadius: 24,
            backgroundColor: PALETTE.jadeSoft,
            border: `2px solid ${PALETTE.jade}`,
          }}
        >
          <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 25, color: PALETTE.jade }}>
            HOW SWP WORKS
          </div>
          <div style={{ marginTop: 8, fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 36, color: PALETTE.ink }}>
            Systematic Withdrawal Plan
          </div>
        </div>
        <div
          style={{
            padding: "22px 28px",
            borderRadius: 24,
            backgroundColor: PALETTE.surfaceSubtle,
            border: `2px solid ${PALETTE.border}`,
          }}
        >
          <div style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 28, lineHeight: 1.35, color: PALETTE.ink }}>
            Fund mein bacha paisa invested rehta hai, aur fixed payout bank mein aata hai.
          </div>
        </div>
      </div>
    </div>
  );
};
