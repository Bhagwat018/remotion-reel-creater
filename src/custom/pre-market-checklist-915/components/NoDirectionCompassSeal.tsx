import React from "react";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("NoDirectionCompassSeal");

export const NoDirectionCompassSeal: React.FC = () => {
  const { visible, elapsed, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  const wobble = Math.sin(elapsed * 0.2) * 3;
  return (
    <div
      data-el="NoDirectionCompassSeal"
      style={{
        position: "absolute",
        top: 1020,
        left: SAFE.left,
        right: SAFE.right,
        backgroundColor: PALETTE.berry,
        border: `3px solid ${PALETTE.borderStrong}`,
        borderRadius: 26,
        padding: "32px 40px",
        transform: `scale(${spr}) rotate(${wobble}deg)`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      <div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 800, color: PALETTE.surface }}>
          PAR DISHA NAHI!
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.berrySoft }}>
          VIX never predicts UP or DOWN
        </div>
      </div>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 56, fontWeight: 800, color: PALETTE.surface }}>
        ✕
      </div>
    </div>
  );
};
