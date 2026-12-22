import React from "react";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("NoAdviceStampPill");

export const NoAdviceStampPill: React.FC = () => {
  const { visible, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  return (
    <div
      data-el="NoAdviceStampPill"
      style={{
        position: "absolute",
        top: 740,
        left: SAFE.left,
        right: SAFE.right,
        backgroundColor: PALETTE.amberSoft,
        border: `3px solid ${PALETTE.amber}`,
        borderRadius: 26,
        padding: "36px 40px",
        transform: `scale(${spr})`,
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 42, fontWeight: 800, color: PALETTE.ink }}>
        Koi Investment Advice Nahi
      </div>
      <div style={{ marginTop: 10, fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.muted }}>
        SEBI-registered adviser nahi • Apni research zaroor karein
      </div>
    </div>
  );
};
