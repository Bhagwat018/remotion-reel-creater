import React from "react";
import { interpolate } from "remotion";
import { SfxHit, useCountUp, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

export const Demand218XSurgeMeter: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, 247);
  if (!visible) return null;

  const val = useCountUp(elapsed, 0, 218, 24, 0);
  const fill = interpolate(elapsed, [0, 24], [0, 1], { extrapolateRight: "clamp" });

  const cats = [
    { name: "NII / HNI", val: "527x", pct: 100, color: PALETTE.indigo },
    { name: "QIB", val: "166x", pct: 62, color: PALETTE.plum },
    { name: "RETAIL", val: "115x", pct: 46, color: PALETTE.jade },
  ];

  return (
    <div
      data-el="Demand218XSurgeMeter"
      style={{
        position: "absolute",
        top: 660,
        left: SAFE.left,
        right: SAFE.right,
        padding: "40px 42px",
        borderRadius: 30,
        backgroundColor: PALETTE.indigoSoft,
        border: `3px solid ${PALETTE.indigo}`,
        boxShadow: "0 12px 30px rgba(43, 52, 184, 0.14)",
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxHit file="ding.mp3" volume={0.14} />
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 24 }}>
        <span style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 700, color: PALETTE.ink }}>
          TOTAL SUBSCRIPTION
        </span>
        <span
          style={{
            fontFamily: FONT_HEADING,
            fontSize: 88,
            fontWeight: 800,
            color: PALETTE.indigo,
            lineHeight: 1,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {val}x
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        {cats.map((c) => (
          <div key={c.name} style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div style={{ width: 170, fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.ink }}>
              {c.name}
            </div>
            <div style={{ flex: 1, height: 22, borderRadius: 999, backgroundColor: PALETTE.surface, overflow: "hidden" }}>
              <div style={{ width: `${c.pct * fill}%`, height: "100%", borderRadius: 999, backgroundColor: c.color }} />
            </div>
            <div style={{ width: 96, textAlign: "right", fontFamily: FONT_HEADING, fontSize: 28, fontWeight: 800, color: c.color, fontVariantNumeric: "tabular-nums" }}>
              {c.val}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
