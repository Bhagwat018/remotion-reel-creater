import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxCue, useWordTrigger } from "../motion";

export const CorpusTowerComparison: React.FC<{
  shotStart: number;
  triggerFrame: number;
  shotEndFrame: number;
}> = ({ shotStart, triggerFrame, shotEndFrame }) => {
  const { visible, elapsed, spr, exitOpacity } = useWordTrigger(
    shotStart,
    triggerFrame,
    false,
    shotEndFrame
  );
  if (!visible) return null;

  const t1H = interpolate(elapsed, [0, 20], [20, 105], { extrapolateClamp: true });
  const t2H = interpolate(elapsed, [4, 28], [30, 390], { extrapolateClamp: true });

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 560,
        padding: "36px 48px",
        borderRadius: 36,
        backgroundColor: PALETTE.surfaceElevated,
        border: `3px solid ${PALETTE.borderStrong}`,
        opacity: spr * exitOpacity,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <SfxCue file="whoosh.wav" triggerLocalFrame={triggerFrame - shotStart} volume={0.14} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 36, color: PALETTE.ink }}>
          INVESTED VS ILLUSTRATIVE CORPUS
        </span>
        <span
          style={{
            padding: "8px 18px",
            borderRadius: 999,
            backgroundColor: PALETTE.jadeSoft,
            color: PALETTE.jade,
            fontFamily: FONT_BODY,
            fontWeight: 700,
            fontSize: 25,
          }}
        >
          6.3x GROWTH
        </span>
      </div>

      <div style={{ height: 420, display: "flex", alignItems: "flex-end", justifyContent: "space-around", paddingBottom: 8 }}>
        {/* Invested bar */}
        <div style={{ width: 320, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
          <div style={{ fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 40, color: PALETTE.inkMuted }}>
            ₹30 Lakh
          </div>
          <div
            style={{
              width: 240,
              height: t1H,
              borderRadius: "24px 24px 10px 10px",
              backgroundColor: PALETTE.ultramarineSoft,
              border: `3px solid ${PALETTE.ultramarine}`,
            }}
          />
          <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 26, color: PALETTE.inkMuted }}>
            Aapne Lagaye
          </div>
        </div>

        {/* Result bar */}
        <div style={{ width: 340, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
          <div style={{ fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 44, color: PALETTE.jade }}>
            ~₹1.9 Crore
          </div>
          <div
            style={{
              width: 260,
              height: t2H,
              borderRadius: "24px 24px 10px 10px",
              background: `linear-gradient(180deg, ${PALETTE.jade} 0%, ${PALETTE.ultramarine} 100%)`,
              border: `3px solid ${PALETTE.borderStrong}`,
              boxShadow: "0 14px 32px rgba(0, 135, 90, 0.25)",
            }}
          />
          <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 26, color: PALETTE.ink }}>
            25 Saal Baad (Est.)
          </div>
        </div>
      </div>
    </div>
  );
};
