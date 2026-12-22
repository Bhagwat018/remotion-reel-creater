import React from "react";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("DostAhaPingCard");

export const DostAhaPingCard: React.FC = () => {
  const { visible, elapsed, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  const bob = Math.sin(elapsed * 0.2) * 6;
  return (
    <div
      data-el="DostAhaPingCard"
      style={{
        position: "absolute",
        top: 760,
        left: SAFE.left,
        right: SAFE.right,
        backgroundColor: PALETTE.ceruleanSoft,
        border: `3px solid ${PALETTE.cerulean}`,
        borderRadius: 28,
        padding: "44px 40px",
        transform: `scale(${spr}) translateY(${bob}px)`,
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 46, fontWeight: 800, color: PALETTE.ink }}>
        “Jo roz 9:15 se pehle market dekhta hai!”
      </div>
      <div style={{ marginTop: 16, fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.cerulean }}>
        Send on WhatsApp / DM → Save 15 mins daily
      </div>
    </div>
  );
};
