import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE, TYPE_CEILING } from "../theme";
import { SfxCue, useCountUp, useWordTrigger } from "../motion";

export const TwentyYearPayoutClock: React.FC<{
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

  const yrs = useCountUp(elapsed, 0, 20, 26, 0);
  const handDeg = localFrame * 8;

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 410,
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
      <SfxCue file="whoosh.wav" triggerLocalFrame={triggerFrame - shotStart} volume={0.14} />
      <svg width="310" height="310" viewBox="0 0 310 310">
        <circle cx="155" cy="155" r="132" fill={PALETTE.jadeSoft} stroke={PALETTE.jade} strokeWidth="10" />
        {[0, 90, 180, 270].map((a) => (
          <line
            key={a}
            x1="155"
            y1="38"
            x2="155"
            y2="54"
            stroke={PALETTE.ink}
            strokeWidth="6"
            transform={`rotate(${a} 155 155)`}
          />
        ))}
        <line
          x1="155"
          y1="155"
          x2="155"
          y2="65"
          stroke={PALETTE.ink}
          strokeWidth="8"
          strokeLinecap="round"
          transform={`rotate(${handDeg} 155 155)`}
        />
        <circle cx="155" cy="155" r="14" fill={PALETTE.jade} />
      </svg>

      <div style={{ width: 550 }}>
        <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 26, color: PALETTE.jade }}>
          SWP PAYOUT DURATION
        </div>
        <div
          style={{
            marginTop: 8,
            fontFamily: FONT_HEADING,
            fontWeight: 800,
            fontSize: Math.min(TYPE_CEILING.heroNumMax, 88),
            lineHeight: 1.0,
            color: PALETTE.ink,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {yrs} SAAL TAK
        </div>
        <div style={{ marginTop: 14, fontFamily: FONT_BODY, fontWeight: 600, fontSize: 28, color: PALETTE.inkMuted }}>
          240 lagatar mahine (₹1 Lakh/mahina)
        </div>
      </div>
    </div>
  );
};
