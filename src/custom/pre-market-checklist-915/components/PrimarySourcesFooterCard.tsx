import React from "react";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_BODY, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("PrimarySourcesFooterCard");

export const PrimarySourcesFooterCard: React.FC = () => {
  const { visible, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  return (
    <div
      data-el="PrimarySourcesFooterCard"
      style={{
        position: "absolute",
        top: 1060,
        left: SAFE.left,
        right: SAFE.right,
        backgroundColor: PALETTE.ink,
        border: `3px solid ${PALETTE.borderStrong}`,
        borderRadius: 24,
        padding: "32px 40px",
        transform: `scale(${spr})`,
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.amberSoft }}>
        PRIMARY SOURCES VERIFIED
      </div>
      <div style={{ marginTop: 6, fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.surface }}>
        NSE India (NSE/CMTR/74969) • NSE IX GIFT City • Zerodha
      </div>
    </div>
  );
};
