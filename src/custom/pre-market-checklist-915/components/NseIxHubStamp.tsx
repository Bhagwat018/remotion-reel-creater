import React from "react";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("NseIxHubStamp");

export const NseIxHubStamp: React.FC = () => {
  const { visible, elapsed, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  const rot = Math.sin(elapsed * 0.14) * 1.5;
  return (
    <div
      data-el="NseIxHubStamp"
      style={{
        position: "absolute",
        top: 1110,
        left: SAFE.left,
        right: SAFE.right,
        backgroundColor: PALETTE.jade,
        border: `3px solid ${PALETTE.borderStrong}`,
        borderRadius: 24,
        padding: "30px 40px",
        transform: `scale(${spr}) rotate(${rot}deg)`,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 38, fontWeight: 800, color: PALETTE.surface }}>
        NSE IX • GIFT CITY
      </div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.jadeSoft }}>
        IFSCA REGULATED
      </div>
    </div>
  );
};
