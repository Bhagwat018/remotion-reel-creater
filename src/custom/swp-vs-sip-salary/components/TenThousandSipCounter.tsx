import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE, TYPE_CEILING } from "../theme";
import { SfxCue, useCountUp, useWordTrigger } from "../motion";

export const TenThousandSipCounter: React.FC<{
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

  const amount = useCountUp(elapsed, 0, 10000, 28, 0);
  const formatted = amount.toLocaleString("en-IN");
  const sweep = (Math.min(1, elapsed / 28) * 360) % 361;

  return (
    <div
      style={{
        position: "absolute",
        top: 204,
        left: 0,
        width: 984,
        height: 554,
        padding: "40px 44px",
        borderRadius: 36,
        backgroundColor: PALETTE.surfaceElevated,
        border: `3px solid ${PALETTE.borderStrong}`,
        boxShadow: "0 18px 40px rgba(43, 58, 224, 0.12)",
        transform: `scale(${settleScale})`,
        opacity: spr * exitOpacity,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <SfxCue file="ding.wav" triggerLocalFrame={triggerFrame - shotStart} volume={0.14} />
      <svg width="390" height="390" viewBox="0 0 390 390">
        <circle cx="195" cy="195" r="164" fill={PALETTE.ultramarineSoft} stroke={PALETTE.border} strokeWidth="14" />
        <circle
          cx="195"
          cy="195"
          r="164"
          fill="none"
          stroke={PALETTE.ultramarine}
          strokeWidth="18"
          strokeDasharray={`${(sweep / 360) * 1030} 1030`}
          strokeLinecap="round"
          transform="rotate(-90 195 195)"
        />
        <text x="195" y="160" textAnchor="middle" fill={PALETTE.inkMuted} fontFamily={FONT_BODY} fontWeight="700" fontSize="26">
          MONTHLY SIP
        </text>
        <text x="195" y="232" textAnchor="middle" fill={PALETTE.ultramarine} fontFamily={FONT_HEADING} fontWeight="800" fontSize="64">
          ₹{formatted}
        </text>
        <text x="195" y="280" textAnchor="middle" fill={PALETTE.ink} fontFamily={FONT_BODY} fontWeight="700" fontSize="26">
          PER MONTH
        </text>
      </svg>

      <div style={{ width: 460, display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 28, color: PALETTE.ultramarine }}>
          ACCUMULATION START
        </div>
        <div
          style={{
            fontFamily: FONT_HEADING,
            fontWeight: 800,
            fontSize: Math.min(TYPE_CEILING.heroNumMax, 88),
            lineHeight: 1.0,
            color: PALETTE.ink,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          ₹{formatted}
        </div>
        <div
          style={{
            padding: "20px 26px",
            borderRadius: 22,
            backgroundColor: PALETTE.surfaceSubtle,
            border: `2px solid ${PALETTE.border}`,
            fontFamily: FONT_BODY,
            fontWeight: 600,
            fontSize: 28,
            color: PALETTE.inkMuted,
            transform: `translateX(${Math.sin(localFrame * 0.1) * 3}px)`,
          }}
        >
          Har mahine auto-invested
        </div>
      </div>
    </div>
  );
};
