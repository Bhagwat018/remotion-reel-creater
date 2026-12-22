import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxCue, useVoiceWaveform, useWordTrigger } from "../motion";

export const MutualFundVaultHero: React.FC<{
  shotStart: number;
  triggerFrame: number;
  shotEndFrame: number;
}> = ({ shotStart, triggerFrame, shotEndFrame }) => {
  const { visible, spr, settleScale, exitOpacity, localFrame } = useWordTrigger(
    shotStart,
    triggerFrame,
    true,
    shotEndFrame
  );
  const wave = useVoiceWaveform(8);
  if (!visible) return null;

  const avgEnergy = wave.reduce((a, b) => a + b, 0) / Math.max(1, wave.length);
  const ringPulse = 1 + avgEnergy * 0.04;
  const spin = localFrame * 1.1;
  const coinDrop = (localFrame * 3.8) % 120;
  const dashOffset = -localFrame * 4;

  return (
    <div
      style={{
        position: "absolute",
        top: 256,
        left: 0,
        width: 984,
        height: 492,
        padding: "36px 44px",
        borderRadius: 38,
        background: `linear-gradient(135deg, ${PALETTE.ultramarineSoft} 0%, ${PALETTE.surfaceElevated} 52%, ${PALETTE.jadeSoft} 100%)`,
        border: `3px solid ${PALETTE.borderStrong}`,
        boxShadow: "0 20px 44px rgba(43, 58, 224, 0.12)",
        transform: `scale(${settleScale})`,
        opacity: exitOpacity,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        overflow: "hidden",
      }}
    >
      <SfxCue file="pop.mp3" triggerLocalFrame={triggerFrame - shotStart} volume={0.14} />
      {/* Left: Custom SVG Concentric Mutual Fund Vault */}
      <div style={{ width: 420, height: 420, position: "relative" }}>
        <svg width="420" height="420" viewBox="0 0 420 420">
          <g transform={`translate(210,210) scale(${ringPulse})`}>
            <circle
              cx="0"
              cy="0"
              r="182"
              fill={PALETTE.surfaceElevated}
              stroke={PALETTE.ultramarine}
              strokeWidth="8"
            />
            <circle
              cx="0"
              cy="0"
              r="146"
              fill="none"
              stroke={PALETTE.jade}
              strokeWidth="6"
              strokeDasharray="24 14"
              transform={`rotate(${spin})`}
            />
            <circle cx="0" cy="0" r="106" fill={PALETTE.ultramarine} />
            <text
              x="0"
              y="18"
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily={FONT_HEADING}
              fontWeight="800"
              fontSize="82"
            >
              ₹
            </text>
            <text
              x="0"
              y="72"
              textAnchor="middle"
              fill="#E6E8FC"
              fontFamily={FONT_BODY}
              fontWeight="700"
              fontSize="24"
            >
              FUND CORPUS
            </text>
          </g>
        </svg>
      </div>

      {/* Center Flow Conduit */}
      <svg width="110" height="160" viewBox="0 0 110 160">
        <path
          d="M 8 80 H 96"
          stroke={PALETTE.jade}
          strokeWidth="8"
          strokeDasharray="16 12"
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
        />
        <polygon points="88,62 110,80 88,98" fill={PALETTE.jade} />
        <circle cx={12 + (coinDrop % 72)} cy="80" r="11" fill={PALETTE.copper} stroke="#FFFFFF" strokeWidth="3" />
      </svg>

      {/* Right: Monthly Salary Paycheck Node */}
      <div
        style={{
          width: 344,
          height: 360,
          borderRadius: 30,
          backgroundColor: PALETTE.jade,
          padding: "36px 32px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          color: "#FFFFFF",
          border: `3px solid ${PALETTE.borderStrong}`,
          transform: `translateY(${Math.sin(localFrame * 0.1) * 6}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONT_BODY,
            fontWeight: 700,
            fontSize: 26,
            color: PALETTE.jadeSoft,
          }}
        >
          MONTHLY PAYOUT
        </div>
        <div
          style={{
            fontFamily: FONT_HEADING,
            fontWeight: 800,
            fontSize: 64,
            lineHeight: 1.05,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          SALARY
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            backgroundColor: "rgba(255,255,255,0.16)",
            borderRadius: 18,
            padding: "14px 18px",
          }}
        >
          <span style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 25 }}>
            Auto Credit
          </span>
          <span style={{ fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 28 }}>
            1st/Mo
          </span>
        </div>
      </div>
    </div>
  );
};
