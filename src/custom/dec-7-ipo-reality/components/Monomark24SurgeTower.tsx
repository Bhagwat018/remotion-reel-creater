import React from "react";
import { interpolate } from "remotion";
import { SfxHit, useCountUp, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

export const Monomark24SurgeTower: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, 514);
  if (!visible) return null;

  const pct = useCountUp(elapsed, 0, 24, 22, 0);
  const barH = interpolate(elapsed, [0, 22], [12, 100], { extrapolateRight: "clamp" });

  return (
    <div
      data-el="Monomark24SurgeTower"
      style={{
        position: "absolute",
        top: 660,
        left: SAFE.left,
        right: SAFE.right,
        padding: "40px 42px",
        borderRadius: 30,
        backgroundColor: PALETTE.surface,
        border: `3px solid ${PALETTE.borderDark}`,
        boxShadow: "0 12px 32px rgba(18, 23, 42, 0.08)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 28,
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxHit file="ding.mp3" volume={0.14} />
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.inkMuted }}>
          BSE LISTING GAIN (DEC 9)
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 88, fontWeight: 800, color: PALETTE.jade, lineHeight: 1.02, fontVariantNumeric: "tabular-nums" }}>
          +{pct}%
        </div>
        <div style={{ marginTop: 14, fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.ink }}>
          ₹65 ➔ ₹80.60 BSE (₹77 NSE)
        </div>
      </div>

      <div style={{ width: 160, height: 220, borderRadius: 22, backgroundColor: PALETTE.jadeSoft, padding: 14, display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 12 }}>
        <div style={{ width: 44, height: "42%", borderRadius: 10, backgroundColor: PALETTE.borderDark }} />
        <div style={{ width: 52, height: `${barH}%`, borderRadius: 10, backgroundColor: PALETTE.jade }} />
      </div>
    </div>
  );
};
