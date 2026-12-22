import React from "react";
import { interpolate } from "remotion";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("AdvancesDeclinesCounter");

export const AdvancesDeclinesCounter: React.FC = () => {
  const { visible, elapsed, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  const advW = interpolate(elapsed, [0, 24], [15, 78], { extrapolateRight: "clamp" });
  const decW = interpolate(elapsed, [0, 24], [15, 28], { extrapolateRight: "clamp" });

  return (
    <div
      data-el="AdvancesDeclinesCounter"
      style={{
        position: "absolute",
        top: 900,
        left: SAFE.left,
        right: SAFE.right,
        backgroundColor: PALETTE.surface,
        border: `4px solid ${PALETTE.jade}`,
        borderRadius: 28,
        padding: "40px 40px",
        transform: `scale(${spr})`,
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 800, color: PALETTE.ink }}>
        Badhte vs Girte Shares
      </div>
      <div style={{ marginTop: 26 }}>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.jade }}>ADVANCES ▲</div>
        <div style={{ marginTop: 8, height: 32, borderRadius: 999, backgroundColor: PALETTE.jadeSoft, overflow: "hidden" }}>
          <div style={{ width: `${advW}%`, height: "100%", backgroundColor: PALETTE.jade, borderRadius: 999 }} />
        </div>
      </div>
      <div style={{ marginTop: 22 }}>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.berry }}>DECLINES ▼</div>
        <div style={{ marginTop: 8, height: 32, borderRadius: 999, backgroundColor: PALETTE.berrySoft, overflow: "hidden" }}>
          <div style={{ width: `${decW}%`, height: "100%", backgroundColor: PALETTE.berry, borderRadius: 999 }} />
        </div>
      </div>
    </div>
  );
};
