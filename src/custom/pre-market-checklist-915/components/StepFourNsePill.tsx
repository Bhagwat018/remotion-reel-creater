import React from "react";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_HEADING, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("StepFourNsePill");

export const StepFourNsePill: React.FC = () => {
  const { visible, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  return (
    <div
      data-el="StepFourNsePill"
      style={{
        position: "absolute",
        top: 360,
        left: SAFE.left,
        right: SAFE.right,
        backgroundColor: PALETTE.tangerine,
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
      <div style={{ fontFamily: FONT_HEADING, fontSize: 42, fontWeight: 800, color: PALETTE.surface }}>
        CUE #4 • NSE BREADTH
      </div>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 30, fontWeight: 800, color: PALETTE.tangerineSoft }}>
        MOST IMPORTANT
      </div>
    </div>
  );
};
