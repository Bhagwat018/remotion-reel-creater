import React from "react";
import { interpolate } from "remotion";
import { SfxHit, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

export const ThreeWaySplitChart: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, 182);
  if (!visible) return null;

  const drawPct = interpolate(elapsed, [0, 22], [0, 1], { extrapolateRight: "clamp" });

  const branches = [
    { label: "MONOMARK", val: "+24%", sub: "100% Fresh", color: PALETTE.jade, bg: PALETTE.jadeSoft, barW: 92 },
    { label: "MATANGI", val: "0%", sub: "218x Hype", color: PALETTE.vermilion, bg: PALETTE.vermilionSoft, barW: 12 },
    { label: "SWARA BABY", val: "-21%", sub: "Size Cut", color: PALETTE.saffron, bg: PALETTE.saffronSoft, barW: 48 },
  ];

  return (
    <div
      data-el="ThreeWaySplitChart"
      style={{
        position: "absolute",
        top: 586,
        left: SAFE.left,
        right: SAFE.right,
        padding: "42px 42px",
        borderRadius: 30,
        backgroundColor: PALETTE.surface,
        border: `3px solid ${PALETTE.borderDark}`,
        boxShadow: "0 12px 30px rgba(18, 23, 42, 0.08)",
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxHit file="whoosh.mp3" volume={0.14} />
      <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
        {branches.map((b, i) => (
          <div
            key={b.label}
            style={{
              padding: "22px 26px",
              borderRadius: 20,
              backgroundColor: b.bg,
              border: `2.5px solid ${b.color}`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
              <span style={{ fontFamily: FONT_HEADING, fontSize: 32, fontWeight: 800, color: PALETTE.ink }}>
                {b.label} <span style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.inkMuted }}>({b.sub})</span>
              </span>
              <span style={{ fontFamily: FONT_HEADING, fontSize: 42, fontWeight: 800, color: b.color, fontVariantNumeric: "tabular-nums" }}>
                {b.val}
              </span>
            </div>
            <div style={{ height: 14, borderRadius: 999, backgroundColor: PALETTE.surface, overflow: "hidden" }}>
              <div
                style={{
                  width: `${b.barW * drawPct}%`,
                  height: "100%",
                  borderRadius: 999,
                  backgroundColor: b.color,
                  transition: "none",
                  opacity: 0.9 + Math.sin(elapsed * 0.2 + i) * 0.1,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
