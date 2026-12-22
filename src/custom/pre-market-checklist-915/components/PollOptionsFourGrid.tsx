import React from "react";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("PollOptionsFourGrid");

const OPTS = [
  { key: "A", label: "Nasdaq + Dow", color: PALETTE.cerulean, bg: PALETTE.ceruleanSoft },
  { key: "B", label: "GIFT Nifty", color: PALETTE.jade, bg: PALETTE.jadeSoft },
  { key: "C", label: "India VIX", color: PALETTE.berry, bg: PALETTE.berrySoft },
  { key: "D", label: "NSE Breadth", color: PALETTE.tangerine, bg: PALETTE.tangerineSoft },
];

export const PollOptionsFourGrid: React.FC = () => {
  const { visible, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  return (
    <div
      data-el="PollOptionsFourGrid"
      style={{
        position: "absolute",
        top: 560,
        left: SAFE.left,
        right: SAFE.right,
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 24,
        transform: `scale(${spr})`,
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      {OPTS.map((o) => (
        <div
          key={o.key}
          style={{
            backgroundColor: PALETTE.surface,
            border: `3px solid ${PALETTE.borderStrong}`,
            borderRadius: 24,
            padding: "36px 28px",
          }}
        >
          <div style={{ display: "inline-block", backgroundColor: o.bg, color: o.color, fontFamily: FONT_HEADING, fontSize: 32, fontWeight: 800, padding: "6px 18px", borderRadius: 12 }}>
            {o.key}
          </div>
          <div style={{ marginTop: 14, fontFamily: FONT_BODY, fontSize: 32, fontWeight: 700, color: PALETTE.ink }}>
            {o.label}
          </div>
        </div>
      ))}
    </div>
  );
};
