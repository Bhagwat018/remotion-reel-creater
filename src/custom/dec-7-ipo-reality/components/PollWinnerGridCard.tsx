import React from "react";
import { interpolate } from "remotion";
import { SfxHit, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

export const PollWinnerGridCard: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, 1182);
  if (!visible) return null;

  const grow = interpolate(elapsed, [0, 22], [0, 1], { extrapolateRight: "clamp" });

  const opts = [
    { name: "1. MONOMARK (+24%)", pct: 58, color: PALETTE.jade, bg: PALETTE.jadeSoft },
    { name: "2. AJ PACKAGING (+11%)", pct: 26, color: PALETTE.plum, bg: PALETTE.plumSoft },
    { name: "3. INTEGRIS (DEC 11)", pct: 16, color: PALETTE.indigo, bg: PALETTE.indigoSoft },
  ];

  return (
    <div
      data-el="PollWinnerGridCard"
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
      <SfxHit file="pop.mp3" volume={0.14} />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 40, fontWeight: 800, color: PALETTE.ink, marginBottom: 22 }}>
        AAP KISKO AAGE MAANTE HO?
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        {opts.map((o) => (
          <div key={o.name} style={{ padding: "18px 22px", borderRadius: 18, backgroundColor: o.bg, border: `2.5px solid ${o.color}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
              <span style={{ fontFamily: FONT_HEADING, fontSize: 28, fontWeight: 800, color: PALETTE.ink }}>{o.name}</span>
              <span style={{ fontFamily: FONT_HEADING, fontSize: 28, fontWeight: 800, color: o.color, fontVariantNumeric: "tabular-nums" }}>{o.pct}%</span>
            </div>
            <div style={{ height: 14, borderRadius: 999, backgroundColor: PALETTE.surface, overflow: "hidden" }}>
              <div style={{ width: `${o.pct * grow}%`, height: "100%", borderRadius: 999, backgroundColor: o.color }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
