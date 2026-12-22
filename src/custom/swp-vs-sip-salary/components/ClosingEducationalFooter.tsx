import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE, TYPE_CEILING } from "../theme";
import { useWordTrigger } from "../motion";

export const ClosingEducationalFooter: React.FC<{
  shotStart: number;
  triggerFrame: number;
  shotEndFrame: number;
}> = ({ shotStart, triggerFrame, shotEndFrame }) => {
  const { visible, spr } = useWordTrigger(shotStart, triggerFrame, false, shotEndFrame);
  if (!visible) return null;

  const slideY = interpolate(spr, [0, 1], [24, 0]);

  return (
    <div
      style={{
        position: "absolute",
        top: 760,
        left: 0,
        width: 984,
        height: 294,
        padding: "28px 40px",
        borderRadius: 32,
        backgroundColor: PALETTE.surfaceElevated,
        border: `3px solid ${PALETTE.border}`,
        transform: `translateY(${slideY}px)`,
        opacity: spr,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: TYPE_CEILING.disclaimerMin, color: PALETTE.ink }}>
        Sirf educational. SEBI-registered adviser nahi. Investment advice nahi.
      </div>
      <div style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: TYPE_CEILING.disclaimerMin, color: PALETTE.inkMuted }}>
        Source: AMFI, Income-tax Act Sec 112A (Budget 2026), RBI CPI Band (2026).
      </div>
      <div
        style={{
          alignSelf: "flex-start",
          padding: "8px 20px",
          borderRadius: 999,
          backgroundColor: PALETTE.ultramarineSoft,
          color: PALETTE.ultramarine,
          fontFamily: FONT_HEADING,
          fontWeight: 800,
          fontSize: 24,
        }}
      >
        ↻ LOOPS SEAMLESSLY TO HOOK
      </div>
    </div>
  );
};
