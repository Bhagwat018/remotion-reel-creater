import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE, TYPE_CEILING } from "../theme";
import { SfxCue, useCountUp, useWordTrigger } from "../motion";

export const TwentyThreeThreeHundredHero: React.FC<{
  shotStart: number;
  triggerFrame: number;
  shotEndFrame: number;
}> = ({ shotStart, triggerFrame, shotEndFrame }) => {
  const { visible, elapsed, spr, settleScale, exitOpacity } = useWordTrigger(
    shotStart,
    triggerFrame,
    false,
    shotEndFrame
  );
  if (!visible) return null;

  const val = useCountUp(elapsed, 100000, 23300, 24, 0).toLocaleString("en-IN");

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 720,
        padding: "44px 48px",
        borderRadius: 38,
        backgroundColor: PALETTE.surfaceElevated,
        border: `3px solid ${PALETTE.coral}`,
        boxShadow: "0 20px 44px rgba(216, 67, 21, 0.14)",
        transform: `scale(${settleScale})`,
        opacity: spr * exitOpacity,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <SfxCue file="ding.wav" triggerLocalFrame={triggerFrame - shotStart} volume={0.14} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 28, color: PALETTE.coral }}>
          TODAY'S PURCHASING POWER
        </span>
        <span
          style={{
            padding: "8px 20px",
            borderRadius: 999,
            backgroundColor: PALETTE.coralSoft,
            color: PALETTE.coral,
            fontFamily: FONT_HEADING,
            fontWeight: 800,
            fontSize: 26,
          }}
        >
          -76.7% REAL VALUE
        </span>
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 28 }}>
        <div
          style={{
            flex: 1,
            padding: "28px 30px",
            borderRadius: 28,
            backgroundColor: PALETTE.surfaceSubtle,
            border: `2px solid ${PALETTE.border}`,
          }}
        >
          <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 25, color: PALETTE.inkMuted }}>
            25 SAAL BAAD
          </div>
          <div style={{ marginTop: 8, fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 54, color: PALETTE.inkMuted, textDecoration: "line-through" }}>
            ₹1,00,000
          </div>
        </div>

        <div style={{ fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 56, color: PALETTE.coral }}>
          ➔
        </div>

        <div
          style={{
            flex: 1.2,
            padding: "28px 34px",
            borderRadius: 28,
            backgroundColor: PALETTE.coral,
            color: "#FFFFFF",
          }}
        >
          <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 25, color: PALETTE.coralSoft }}>
            AAJ KE BARABAR
          </div>
          <div
            style={{
              marginTop: 8,
              fontFamily: FONT_HEADING,
              fontWeight: 800,
              fontSize: Math.min(TYPE_CEILING.heroNumMax, 80),
              lineHeight: 1.0,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            ₹{val}
          </div>
        </div>
      </div>

      <div
        style={{
          padding: "20px 28px",
          borderRadius: 22,
          backgroundColor: PALETTE.coralSoft,
          fontFamily: FONT_BODY,
          fontWeight: 700,
          fontSize: 28,
          color: PALETTE.ink,
        }}
      >
        Isliye sirf nominal number dekhna kaafi nahi hota!
      </div>
    </div>
  );
};
