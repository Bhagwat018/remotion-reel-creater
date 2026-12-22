import React from "react";
import { interpolate } from "remotion";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("SmartDeskQuestionCard");

export const SmartDeskQuestionCard: React.FC = () => {
  const { visible, elapsed, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  const y = interpolate(spr, [0, 1], [100, 0]);
  const scanW = interpolate((elapsed % 36), [0, 36], [25, 100]);

  return (
    <div
      data-el="SmartDeskQuestionCard"
      style={{
        position: "absolute",
        top: 760,
        left: SAFE.left,
        width: 720,
        backgroundColor: PALETTE.surfaceWarm,
        border: `3px solid ${PALETTE.borderStrong}`,
        borderRadius: 28,
        padding: "40px 40px",
        boxShadow: "0 14px 36px rgba(20, 27, 45, 0.10)",
        transform: `translateY(${y}px) scale(${spr})`,
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.cerulean }}>
        SMART MORNING ROUTINE
      </div>
      <div style={{ marginTop: 10, fontFamily: FONT_HEADING, fontSize: 56, fontWeight: 800, color: PALETTE.ink, lineHeight: 1.12 }}>
        Smart log kya dekhte hain?
      </div>
      <div style={{ marginTop: 24, height: 18, borderRadius: 999, backgroundColor: PALETTE.ceruleanSoft, overflow: "hidden", border: `2px solid ${PALETTE.cerulean}` }}>
        <div style={{ width: `${scanW}%`, height: "100%", backgroundColor: PALETTE.cerulean, borderRadius: 999 }} />
      </div>
      <div style={{ marginTop: 14, fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.muted }}>
        4 factual signals • 15-min window
      </div>
    </div>
  );
};
