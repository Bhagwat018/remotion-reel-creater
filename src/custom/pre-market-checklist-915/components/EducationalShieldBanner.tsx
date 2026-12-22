import React from "react";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("EducationalShieldBanner");

export const EducationalShieldBanner: React.FC = () => {
  const { visible, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  return (
    <div
      data-el="EducationalShieldBanner"
      style={{
        position: "absolute",
        top: 370,
        left: SAFE.left,
        right: SAFE.right,
        backgroundColor: PALETTE.surface,
        border: `3px solid ${PALETTE.borderStrong}`,
        borderRadius: 28,
        padding: "44px 40px",
        transform: `scale(${spr})`,
        display: "flex",
        alignItems: "center",
        gap: 28,
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      <svg width="96" height="96" viewBox="0 0 96 96" style={{ flexShrink: 0 }}>
        <path d="M48 8 L82 22 V48 C82 70 66 84 48 90 C30 84 14 70 14 48 V22 Z" fill={PALETTE.jadeSoft} stroke={PALETTE.jade} strokeWidth="5" />
        <path d="M32 50 L44 62 L66 38" fill="none" stroke={PALETTE.jade} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.jade }}>
          100% EDUCATIONAL
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 52, fontWeight: 800, color: PALETTE.ink }}>
          Sirf Jankari Hai
        </div>
      </div>
    </div>
  );
};
