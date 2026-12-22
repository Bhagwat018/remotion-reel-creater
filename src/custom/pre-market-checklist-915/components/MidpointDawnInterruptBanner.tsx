import React from "react";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_HEADING, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("MidpointDawnInterruptBanner");

export const MidpointDawnInterruptBanner: React.FC = () => {
  const { visible, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  return (
    <div
      data-el="MidpointDawnInterruptBanner"
      style={{
        position: "absolute",
        top: 358,
        left: SAFE.left,
        right: SAFE.right,
        backgroundColor: PALETTE.amber,
        border: `3px solid ${PALETTE.borderStrong}`,
        borderRadius: 24,
        padding: "24px 40px",
        transform: `scale(${spr})`,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 40, fontWeight: 800, color: PALETTE.ink }}>
        EARLY MORNING EDGE
      </div>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 30, fontWeight: 800, color: PALETTE.surface }}>
        SESSION 1
      </div>
    </div>
  );
};
