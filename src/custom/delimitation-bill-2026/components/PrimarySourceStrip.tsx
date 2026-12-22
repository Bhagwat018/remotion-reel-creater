import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxHit, useWordTrigger } from "../motion";

export const PrimarySourceStrip: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const pulse = 1 + Math.sin(elapsed * 0.14) * 0.015;

  return (
    <div
      data-el="PrimarySourceStrip"
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        width: 984,
        height: 440,
        backgroundColor: PALETTE.surface,
        borderRadius: 30,
        border: `4px solid ${PALETTE.forest}`,
        boxShadow: `8px 8px 0px ${PALETTE.forest}`,
        padding: 40,
        transform: `translateY(${(1 - spr) * 30}px) scale(${pulse})`,
        opacity: spr,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <SfxHit file="click.mp3" volume={0.14} />

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.forest, backgroundColor: PALETTE.forestSoft, padding: "8px 20px", borderRadius: 999 }}>
          VERIFIED PRIMARY SOURCES
        </span>
        <span style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.muted }}>
          DEC 2026
        </span>
      </div>

      <div style={{ fontFamily: FONT_HEADING, fontSize: 40, fontWeight: 700, color: PALETTE.ink }}>
        100% Fact-Checked Data
      </div>

      <div style={{ display: "flex", gap: 14 }}>
        {["Sansad.in", "PRS India", "PIB Gov"].map((s) => (
          <div
            key={s}
            style={{
              flex: 1,
              backgroundColor: PALETTE.bgAlt,
              borderRadius: 18,
              border: `2.5px solid ${PALETTE.border}`,
              padding: "18px 14px",
              fontFamily: FONT_BODY,
              fontSize: 28,
              fontWeight: 700,
              color: PALETTE.ink,
              textAlign: "center",
            }}
          >
            {s}
          </div>
        ))}
      </div>
    </div>
  );
};
