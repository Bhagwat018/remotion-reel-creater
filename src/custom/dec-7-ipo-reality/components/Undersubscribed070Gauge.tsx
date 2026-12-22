import React from "react";
import { interpolate } from "remotion";
import { SfxHit, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

export const Undersubscribed070Gauge: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, 636);
  if (!visible) return null;

  const fillW = interpolate(elapsed, [0, 22], [10, 70], { extrapolateRight: "clamp" });

  return (
    <div
      data-el="Undersubscribed070Gauge"
      style={{
        position: "absolute",
        top: SAFE.contentTop,
        left: SAFE.left,
        right: SAFE.right,
        padding: "40px 42px",
        borderRadius: 30,
        backgroundColor: PALETTE.surface,
        border: `3px solid ${PALETTE.borderDark}`,
        boxShadow: "0 12px 30px rgba(18, 23, 42, 0.08)",
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxHit file="switch.wav" volume={0.14} />
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 20 }}>
        <div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.vermilion }}>
            UNDERSUBSCRIBED
          </div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 42, fontWeight: 800, color: PALETTE.ink }}>
            SWARA BABY DEMAND
          </div>
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 78, fontWeight: 800, color: PALETTE.vermilion, lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>
          0.70x
        </div>
      </div>

      <div style={{ height: 32, borderRadius: 999, backgroundColor: PALETTE.bgSand, border: `2px solid ${PALETTE.border}`, overflow: "hidden" }}>
        <div style={{ width: `${fillW}%`, height: "100%", borderRadius: 999, backgroundColor: PALETTE.vermilion }} />
      </div>
      <div style={{ marginTop: 14, display: "flex", justifyContent: "space-between", fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.inkMuted }}>
        <span>Retail: 0.29x</span>
        <span>NII: 0.33x</span>
        <span>QIB: 1.69x</span>
      </div>
    </div>
  );
};
