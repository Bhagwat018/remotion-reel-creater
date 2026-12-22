import React from "react";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_BODY, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("ForwardChecklistChip");

export const ForwardChecklistChip: React.FC = () => {
  const { visible, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  return (
    <div
      data-el="ForwardChecklistChip"
      style={{
        position: "absolute",
        top: 1150,
        left: SAFE.left,
        right: SAFE.right,
        backgroundColor: PALETTE.tangerine,
        border: `3px solid ${PALETTE.borderStrong}`,
        borderRadius: 24,
        padding: "28px 40px",
        transform: `scale(${spr})`,
        textAlign: "center",
        fontFamily: FONT_BODY,
        fontSize: 32,
        fontWeight: 700,
        color: PALETTE.surface,
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      SAVE & SHARE NOW ↗
    </div>
  );
};
