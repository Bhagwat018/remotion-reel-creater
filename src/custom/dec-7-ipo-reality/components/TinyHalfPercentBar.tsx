import React from "react";
import { interpolate } from "remotion";
import { SfxHit, useCountUp, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

export const TinyHalfPercentBar: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, 358);
  if (!visible) return null;

  const pctVal = useCountUp(elapsed, 0, 0.5, 18, 1);
  const sliverW = interpolate(elapsed, [0, 20], [1, 8], { extrapolateRight: "clamp" });

  return (
    <div
      data-el="TinyHalfPercentBar"
      style={{
        position: "absolute",
        top: 682,
        left: SAFE.left,
        right: SAFE.right,
        padding: "42px 42px",
        borderRadius: 30,
        backgroundColor: PALETTE.surfaceWarm,
        border: `3px solid ${PALETTE.borderDark}`,
        boxShadow: "0 12px 30px rgba(18, 23, 42, 0.08)",
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxHit file="whoosh.mp3" volume={0.14} />
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 20 }}>
        <div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.inkMuted }}>
            LISTING GAIN SLIVER
          </div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.ink }}>
            Issue Size: ₹360.76 Cr
          </div>
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 84, fontWeight: 800, color: PALETTE.saffron, lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>
          +{pctVal.toFixed(1)}%
        </div>
      </div>

      {/* Micro sliver bar showing how small 0.5% really is */}
      <div style={{ height: 42, borderRadius: 16, backgroundColor: PALETTE.bgSand, border: `2px solid ${PALETTE.border}`, padding: 5, position: "relative" }}>
        <div
          style={{
            width: `${sliverW}%`,
            height: "100%",
            borderRadius: 10,
            backgroundColor: PALETTE.saffron,
          }}
        />
        <span
          style={{
            position: "absolute",
            right: 18,
            top: 8,
            fontFamily: FONT_BODY,
            fontSize: 24,
            fontWeight: 700,
            color: PALETTE.inkMuted,
          }}
        >
          Sirf ₹1 / share upar
        </span>
      </div>
    </div>
  );
};
