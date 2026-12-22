import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxAt, useWordTrigger } from "../motion";

export const RhpLensMagnifierCard: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const sweepX = Math.sin(elapsed * 0.14) * 24;

  return (
    <div
      data-el="RhpLensMagnifierCard"
      style={{
        position: "absolute",
        top: 152,
        left: 0,
        width: 984,
        height: 545,
        transform: `scale(${settleScale})`,
      }}
    >
      <SfxAt shotStart={shotStart} triggerFrame={triggerFrame} file="page-turn.wav" volume={0.14} />
      <div
        style={{
          backgroundColor: PALETTE.surface,
          border: `4px solid ${PALETTE.borderDark}`,
          borderRadius: 32,
          padding: 40,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          boxShadow: `10px 10px 0px ${PALETTE.violet}`,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontFamily: FONT_HEADING, fontSize: 48, fontWeight: 800, color: PALETTE.ink }}>
              Company Ke Asli Kagaz
            </div>
            <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.muted, marginTop: 8 }}>
              Objects of the Issue • SEBI Filing
            </div>
          </div>
          <svg
            width="100"
            height="100"
            viewBox="0 0 100 100"
            style={{ transform: `translateX(${sweepX}px)` }}
          >
            <circle cx="42" cy="42" r="28" fill={PALETTE.violetSoft} stroke={PALETTE.violet} strokeWidth="7" />
            <line x1="63" y1="63" x2="88" y2="88" stroke={PALETTE.ink} strokeWidth="9" strokeLinecap="round" />
          </svg>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {["1. Purane Malik Exit (OFS)", "2. Purana Karz Chukana", "3. Naya Business Kaam"].map((line, i) => (
            <div
              key={i}
              style={{
                backgroundColor: i < 2 ? PALETTE.vermilionSoft : PALETTE.cobaltSoft,
                border: `2.5px solid ${PALETTE.borderDark}`,
                borderRadius: 18,
                padding: "18px 26px",
                fontFamily: FONT_BODY,
                fontSize: 30,
                fontWeight: 700,
                color: PALETTE.ink,
              }}
            >
              {line}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
