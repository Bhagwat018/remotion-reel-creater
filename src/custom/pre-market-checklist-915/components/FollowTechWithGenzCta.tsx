import React from "react";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("FollowTechWithGenzCta");

export const FollowTechWithGenzCta: React.FC = () => {
  const { visible, elapsed, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  const pulse = 1 + Math.sin(elapsed * 0.25) * 0.03;
  return (
    <div
      data-el="FollowTechWithGenzCta"
      style={{
        position: "absolute",
        top: 380,
        left: SAFE.left,
        right: SAFE.right,
        backgroundColor: PALETTE.tangerine,
        border: `4px solid ${PALETTE.borderStrong}`,
        borderRadius: 30,
        padding: "44px 40px",
        boxShadow: "0 16px 36px rgba(234, 88, 12, 0.28)",
        transform: `scale(${spr * pulse})`,
        textAlign: "center",
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.tangerineSoft }}>
        DAILY MARKET LITERACY
      </div>
      <div style={{ marginTop: 8, fontFamily: FONT_HEADING, fontSize: 58, fontWeight: 800, color: PALETTE.surface }}>
        Follow Tech With GenZ
      </div>
    </div>
  );
};
