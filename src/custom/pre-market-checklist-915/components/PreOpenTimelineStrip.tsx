import React from "react";
import { interpolate } from "remotion";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("PreOpenTimelineStrip");

export const PreOpenTimelineStrip: React.FC = () => {
  const { visible, elapsed, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  const fillPct = interpolate(elapsed, [0, 36], [10, 100], { extrapolateRight: "clamp" });

  return (
    <div
      data-el="PreOpenTimelineStrip"
      style={{
        position: "absolute",
        top: 520,
        left: SAFE.left,
        right: SAFE.right,
        backgroundColor: PALETTE.surface,
        border: `3px solid ${PALETTE.borderStrong}`,
        borderRadius: 28,
        padding: "40px 40px",
        transform: `scale(${spr})`,
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_HEADING, fontSize: 36, fontWeight: 800, color: PALETTE.ink }}>
        <span>9:00 AM</span>
        <span style={{ color: PALETTE.tangerine }}>9:10 MATCH</span>
        <span>9:15 AM</span>
      </div>
      <div style={{ marginTop: 24, height: 34, borderRadius: 999, backgroundColor: PALETTE.tangerineSoft, border: `3px solid ${PALETTE.borderStrong}`, overflow: "hidden" }}>
        <div style={{ width: `${fillPct}%`, height: "100%", background: `linear-gradient(90deg, ${PALETTE.tangerine}, ${PALETTE.jade})` }} />
      </div>
      <div style={{ marginTop: 22, fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.muted }}>
        Order entry → equilibrium match → continuous market open
      </div>
    </div>
  );
};
