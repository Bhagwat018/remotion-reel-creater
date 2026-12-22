import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxCue, useCountUp, useWordTrigger } from "../motion";

export const CoinStackJarVisual: React.FC<{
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
  if (!visible) return null;

  const units = useCountUp(elapsed, 0, 12, 30, 0);
  const fillPct = interpolate(elapsed, [0, 32], [20, 82], { extrapolateClamp: true });
  const fallingY = (localFrame * 6) % 90;

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 512,
        width: 472,
        height: 760,
        padding: "40px 36px",
        borderRadius: 34,
        backgroundColor: PALETTE.surfaceElevated,
        border: `3px solid ${PALETTE.borderStrong}`,
        boxShadow: "0 16px 36px rgba(27, 28, 48, 0.08)",
        transform: `scale(${settleScale})`,
        opacity: spr * exitOpacity,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <SfxCue file="ding.wav" triggerLocalFrame={triggerFrame - shotStart} volume={0.14} />
      <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 28, color: PALETTE.ink }}>
        UNITS ACCUMULATED
      </div>

      <svg width="340" height="440" viewBox="0 0 340 440">
        {/* Falling coins into jar */}
        <circle cx="170" cy={24 + fallingY} r="22" fill={PALETTE.copper} stroke={PALETTE.ink} strokeWidth="3" />
        <text x="170" y={32 + fallingY} textAnchor="middle" fill="#FFFFFF" fontFamily={FONT_HEADING} fontWeight="800" fontSize="24">₹</text>

        {/* Glass jar */}
        <rect x="75" y="75" width="190" height="32" rx="12" fill={PALETTE.ultramarineSoft} stroke={PALETTE.ink} strokeWidth="4" />
        <rect x="52" y="108" width="236" height="304" rx="40" fill={PALETTE.surfaceSubtle} stroke={PALETTE.ink} strokeWidth="5" />

        {/* Dynamic filled level */}
        <clipPath id="jarClip">
          <rect x="58" y="114" width="224" height="292" rx="34" />
        </clipPath>
        <g clipPath="url(#jarClip)">
          <rect
            x="58"
            y={406 - (fillPct / 100) * 280}
            width="224"
            height={(fillPct / 100) * 280}
            fill={PALETTE.ultramarineSoft}
          />
          {Array.from({ length: 7 }).map((_, i) => {
            const cy = 382 - i * 36;
            const show = (i / 7) * 100 <= fillPct;
            if (!show) return null;
            return (
              <g key={i}>
                <ellipse cx="170" cy={cy} rx="84" ry="15" fill={PALETTE.ultramarine} stroke={PALETTE.ink} strokeWidth="2.5" />
                <text x="170" y={cy + 6} textAnchor="middle" fill="#FFFFFF" fontFamily={FONT_BODY} fontWeight="700" fontSize="18">
                  SIP +
                </text>
              </g>
            );
          })}
        </g>
      </svg>

      <div
        style={{
          width: "100%",
          padding: "16px 24px",
          borderRadius: 20,
          backgroundColor: PALETTE.ultramarineSoft,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 26, color: PALETTE.ink }}>
          Monthly Units
        </span>
        <span style={{ fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 34, color: PALETTE.ultramarine, fontVariantNumeric: "tabular-nums" }}>
          +{units}x
        </span>
      </div>
    </div>
  );
};
