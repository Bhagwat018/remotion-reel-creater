import React from "react";
import { interpolate } from "remotion";
import { SfxHit, useCountUp, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

export const ZeroReturnCliffCard: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, 29);
  if (!visible) return null;

  const yOffset = interpolate(spr, [0, 1], [40, 0]);
  const dropPct = useCountUp(elapsed, 218, 0, 28, 0);
  const arrowBob = Math.sin(elapsed * 0.25) * 6;

  return (
    <div
      data-el="ZeroReturnCliffCard"
      style={{
        position: "absolute",
        top: 724,
        left: SAFE.left,
        right: SAFE.right,
        padding: "40px 44px",
        borderRadius: 30,
        backgroundColor: PALETTE.surfaceWarm,
        border: `3px solid ${PALETTE.borderDark}`,
        boxShadow: "0 12px 32px rgba(18, 23, 42, 0.08)",
        transform: `translateY(${yOffset}px) scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxHit file="whoosh.mp3" volume={0.14} />
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24 }}>
        {/* Left: Demand Tower */}
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.inkMuted }}>
            SUBSCRIPTION DEMAND
          </div>
          <div
            style={{
              fontFamily: FONT_HEADING,
              fontSize: 84,
              fontWeight: 800,
              color: PALETTE.indigo,
              lineHeight: 1.05,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            218x
          </div>
          <div style={{ marginTop: 12, height: 18, borderRadius: 999, backgroundColor: PALETTE.indigoSoft, overflow: "hidden" }}>
            <div style={{ width: "96%", height: "100%", backgroundColor: PALETTE.indigo, borderRadius: 999 }} />
          </div>
        </div>

        {/* Center Drop Arrow */}
        <div style={{ transform: `translateY(${arrowBob}px)`, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <svg width="78" height="78" viewBox="0 0 78 78">
            <circle cx="39" cy="39" r="35" fill={PALETTE.vermilionSoft} stroke={PALETTE.vermilion} strokeWidth="3" />
            <path d="M 24 34 L 39 50 L 54 34" fill="none" stroke={PALETTE.vermilion} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="39" y1="22" x2="39" y2="48" stroke={PALETTE.vermilion} strokeWidth="6" strokeLinecap="round" />
          </svg>
        </div>

        {/* Right: Listing Return */}
        <div style={{ flex: 1, textAlign: "right" }}>
          <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.inkMuted }}>
            NSE LISTING GAIN
          </div>
          <div
            style={{
              fontFamily: FONT_HEADING,
              fontSize: 84,
              fontWeight: 800,
              color: PALETTE.vermilion,
              lineHeight: 1.05,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {dropPct}%
          </div>
          <div style={{ marginTop: 12, height: 18, borderRadius: 999, backgroundColor: PALETTE.vermilionSoft, overflow: "hidden" }}>
            <div style={{ width: "6%", height: "100%", backgroundColor: PALETTE.vermilion, borderRadius: 999 }} />
          </div>
        </div>
      </div>

      {/* Bottom Waterfall Mini-Chart */}
      <div style={{ marginTop: 26, display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 20, borderTop: `2px dashed ${PALETTE.border}` }}>
        <span style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.ink }}>
          Matangi Rubber • Issue ₹172
        </span>
        <span style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.vermilion }}>
          Open: ₹172 Flat
        </span>
      </div>
    </div>
  );
};
