import React from "react";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("RiskOnOffSplitBar");

export const RiskOnOffSplitBar: React.FC = () => {
  const { visible, elapsed, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  const sway = Math.sin(elapsed * 0.18) * 14;
  return (
    <div
      data-el="RiskOnOffSplitBar"
      style={{
        position: "absolute",
        top: 660,
        left: SAFE.left,
        right: SAFE.right,
        backgroundColor: PALETTE.surfaceWarm,
        border: `3px solid ${PALETTE.borderStrong}`,
        borderRadius: 28,
        padding: "44px 40px",
        transform: `scale(${spr})`,
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_HEADING, fontSize: 38, fontWeight: 800 }}>
        <span style={{ color: PALETTE.berry }}>RISK-OFF (RED)</span>
        <span style={{ color: PALETTE.jade }}>RISK-ON (GREEN)</span>
      </div>
      <div style={{ marginTop: 28, height: 40, borderRadius: 999, background: `linear-gradient(90deg, ${PALETTE.berry}, ${PALETTE.amber}, ${PALETTE.jade})`, position: "relative", border: `3px solid ${PALETTE.borderStrong}` }}>
        <div
          style={{
            position: "absolute",
            top: -10,
            left: `calc(50% + ${sway}px)`,
            width: 24,
            height: 54,
            borderRadius: 12,
            backgroundColor: PALETTE.surface,
            border: `4px solid ${PALETTE.ink}`,
            transform: "translateX(-50%)",
          }}
        />
      </div>
      <div style={{ marginTop: 24, fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.muted }}>
        Overnight global cues set morning FPI risk appetite
      </div>
    </div>
  );
};
