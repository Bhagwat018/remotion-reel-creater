import React from "react";
import { interpolate, spring, useVideoConfig } from "remotion";
import { SfxHit, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

const ITEMS = [
  { name: "Matangi Rubber", tag: "218x", color: PALETTE.indigo, soft: PALETTE.indigoSoft },
  { name: "Foodlink F&B", tag: "3.1x", color: PALETTE.saffron, soft: PALETTE.saffronSoft },
  { name: "Monomark Eng.", tag: "140x", color: PALETTE.jade, soft: PALETTE.jadeSoft },
  { name: "Swara Baby", tag: "0.7x", color: PALETTE.vermilion, soft: PALETTE.vermilionSoft },
  { name: "AJ Packaging", tag: "SME", color: PALETTE.plum, soft: PALETTE.plumSoft },
  { name: "Integris Medtech", tag: "1.97x", color: PALETTE.indigo, soft: PALETTE.indigoSoft },
  { name: "Vishwas Refoils", tag: "SME", color: PALETTE.saffron, soft: PALETTE.saffronSoft },
];

export const SevenIpoMosaicDeck: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { fps } = useVideoConfig();
  const { visible, elapsed, spr } = useWordTrigger(shotStart, 121);
  if (!visible) return null;

  return (
    <div
      data-el="SevenIpoMosaicDeck"
      style={{
        position: "absolute",
        top: 584,
        left: SAFE.left,
        right: SAFE.right,
        padding: "40px 40px",
        borderRadius: 30,
        backgroundColor: PALETTE.surface,
        border: `3px solid ${PALETTE.borderDark}`,
        boxShadow: "0 12px 32px rgba(18, 23, 42, 0.08)",
        opacity: spr,
      }}
    >
      <SfxHit file="pop.mp3" volume={0.14} />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {ITEMS.map((it, idx) => {
          const itemSpr = spring({ frame: Math.max(0, elapsed - idx * 3), fps, config: { damping: 13, stiffness: 175 } });
          const bob = Math.sin((elapsed + idx * 8) * 0.14) * 3;
          return (
            <div
              key={it.name}
              style={{
                gridColumn: idx === 6 ? "1 / span 2" : undefined,
                padding: "16px 22px",
                borderRadius: 18,
                backgroundColor: it.soft,
                border: `2.5px solid ${it.color}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                transform: `scale(${itemSpr}) translateY(${bob}px)`,
                opacity: itemSpr,
              }}
            >
              <span style={{ fontFamily: FONT_HEADING, fontSize: 28, fontWeight: 800, color: PALETTE.ink }}>
                {idx + 1}. {it.name}
              </span>
              <span
                style={{
                  padding: "4px 12px",
                  borderRadius: 999,
                  backgroundColor: PALETTE.surface,
                  border: `2px solid ${it.color}`,
                  fontFamily: FONT_BODY,
                  fontSize: 24,
                  fontWeight: 700,
                  color: it.color,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {it.tag}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
