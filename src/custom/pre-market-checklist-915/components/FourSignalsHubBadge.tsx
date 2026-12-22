import React from "react";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("FourSignalsHubBadge");

export const FourSignalsHubBadge: React.FC = () => {
  const { visible, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  return (
    <div
      data-el="FourSignalsHubBadge"
      style={{
        position: "absolute",
        top: 360,
        left: SAFE.left,
        right: SAFE.right,
        backgroundColor: PALETTE.ink,
        border: `3px solid ${PALETTE.borderStrong}`,
        borderRadius: 24,
        padding: "26px 40px",
        transform: `scale(${spr})`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 52, fontWeight: 800, color: PALETTE.surface }}>
        4 MORNING SIGNALS
      </div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.tangerineSoft }}>
        9:15 CHECKLIST
      </div>
    </div>
  );
};
