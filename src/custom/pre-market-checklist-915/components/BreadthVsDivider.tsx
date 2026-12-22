import React from "react";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_HEADING, PALETTE } from "../theme";

const SPEC = getTrigger("BreadthVsDivider");

export const BreadthVsDivider: React.FC = () => {
  const { visible, elapsed, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  const rot = Math.sin(elapsed * 0.2) * 4;
  return (
    <div
      data-el="BreadthVsDivider"
      style={{
        position: "absolute",
        top: 790,
        left: 440,
        width: 200,
        height: 84,
        borderRadius: 999,
        backgroundColor: PALETTE.ink,
        border: `3px solid ${PALETTE.surface}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: FONT_HEADING,
        fontSize: 38,
        fontWeight: 800,
        color: PALETTE.amberSoft,
        transform: `scale(${spr}) rotate(${rot}deg)`,
        zIndex: 5,
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      VS
    </div>
  );
};
