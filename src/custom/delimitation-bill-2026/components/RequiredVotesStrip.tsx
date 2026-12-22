import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxHit, useWordTrigger } from "../motion";

export const RequiredVotesStrip: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const pct = interpolate(elapsed, [0, 22], [10, 66.7], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div
      data-el="RequiredVotesStrip"
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        width: 984,
        height: 266,
        backgroundColor: PALETTE.marigoldSoft,
        borderRadius: 28,
        border: `3.5px solid ${PALETTE.marigold}`,
        padding: 40,
        transform: `translateY(${(1 - spr) * 30}px)`,
        opacity: spr,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <SfxHit file="pop.mp3" volume={0.14} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: FONT_HEADING, fontSize: 38, fontWeight: 700, color: PALETTE.ink }}>
          Simple Majority (50%) vs 2/3 Mark (353)
        </span>
        <span style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.terracotta }}>
          HARD RULE
        </span>
      </div>

      <div style={{ position: "relative", height: 42, borderRadius: 999, backgroundColor: PALETTE.surface, border: `3px solid ${PALETTE.borderDark}`, overflow: "hidden" }}>
        <div style={{ width: `${pct}%`, height: "100%", background: `linear-gradient(90deg, ${PALETTE.civicBlue}, ${PALETTE.marigold})` }} />
        <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: 4, backgroundColor: PALETTE.ink }} />
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.muted }}>
        <span>0 Votes</span>
        <span>50% Halfway</span>
        <span style={{ color: PALETTE.terracotta }}>66.7% (353 Target)</span>
      </div>
    </div>
  );
};
