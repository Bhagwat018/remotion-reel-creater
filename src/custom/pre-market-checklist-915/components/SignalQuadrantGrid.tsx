import React from "react";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("SignalQuadrantGrid");

const ITEMS = [
  { num: "01", title: "US CUES", sub: "Nasdaq + Dow", bg: PALETTE.ceruleanSoft, accent: PALETTE.cerulean },
  { num: "02", title: "GIFT NIFTY", sub: "Gujarat 6:30 AM", bg: PALETTE.jadeSoft, accent: PALETTE.jade },
  { num: "03", title: "INDIA VIX", sub: "Fear & Swings", bg: PALETTE.berrySoft, accent: PALETTE.berry },
  { num: "04", title: "NSE BREADTH", sub: "9:10 AM Shares", bg: PALETTE.tangerineSoft, accent: PALETTE.tangerine },
];

export const SignalQuadrantGrid: React.FC = () => {
  const { visible, elapsed, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  return (
    <div
      data-el="SignalQuadrantGrid"
      style={{
        position: "absolute",
        top: 520,
        left: SAFE.left,
        right: SAFE.right,
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 28,
        transform: `scale(${spr})`,
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      {ITEMS.map((item, idx) => (
        <div
          key={item.num}
          style={{
            backgroundColor: PALETTE.surface,
            border: `3px solid ${PALETTE.borderStrong}`,
            borderRadius: 26,
            padding: "40px 32px",
            transform: `translateY(${Math.sin(elapsed * 0.1 + idx) * 5}px)`,
            boxShadow: "0 10px 24px rgba(20,27,45,0.08)",
          }}
        >
          <div style={{ display: "inline-block", backgroundColor: item.bg, color: item.accent, fontFamily: FONT_HEADING, fontSize: 32, fontWeight: 800, padding: "8px 18px", borderRadius: 14 }}>
            {item.num}
          </div>
          <div style={{ marginTop: 18, fontFamily: FONT_HEADING, fontSize: 40, fontWeight: 800, color: PALETTE.ink }}>
            {item.title}
          </div>
          <div style={{ marginTop: 8, fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.muted }}>
            {item.sub}
          </div>
        </div>
      ))}
    </div>
  );
};
