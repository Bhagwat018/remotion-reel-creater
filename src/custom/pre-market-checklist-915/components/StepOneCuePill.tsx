import React from "react";
import { interpolate } from "remotion";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_HEADING, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("StepOneCuePill");

export const StepOneCuePill: React.FC = () => {
  const { visible, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  const x = interpolate(spr, [0, 1], [-80, 0]);
  return (
    <div
      data-el="StepOneCuePill"
      style={{
        position: "absolute",
        top: 360,
        left: SAFE.left,
        right: SAFE.right,
        backgroundColor: PALETTE.cerulean,
        border: `3px solid ${PALETTE.borderStrong}`,
        borderRadius: 24,
        padding: "24px 40px",
        transform: `translateX(${x}px) scale(${spr})`,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 42, fontWeight: 800, color: PALETTE.surface }}>
        CUE #1 • OVERNIGHT US
      </div>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 30, fontWeight: 800, color: PALETTE.ceruleanSoft }}>
        WALL STREET
      </div>
    </div>
  );
};
