import React from "react";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("NseBrowserPortalCard");

export const NseBrowserPortalCard: React.FC = () => {
  const { visible, elapsed, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  const scanY = (elapsed * 4) % 90;
  return (
    <div
      data-el="NseBrowserPortalCard"
      style={{
        position: "absolute",
        top: 760,
        left: SAFE.left,
        right: SAFE.right,
        backgroundColor: PALETTE.surfaceWarm,
        border: `3px solid ${PALETTE.borderStrong}`,
        borderRadius: 28,
        padding: "36px 40px",
        transform: `scale(${spr})`,
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      <div style={{ display: "flex", alignItems: "center", gap: 14, backgroundColor: PALETTE.ceruleanSoft, borderRadius: 16, padding: "14px 24px", border: `2px solid ${PALETTE.cerulean}` }}>
        <div style={{ width: 18, height: 18, borderRadius: "50%", backgroundColor: PALETTE.jade }} />
        <div style={{ fontFamily: FONT_HEADING, fontSize: 32, fontWeight: 800, color: PALETTE.ink }}>
          nseindia.com → Pre-Open Market
        </div>
      </div>
      <div style={{ marginTop: 28, display: "flex", gap: 24, position: "relative" }}>
        <div style={{ flex: 1, backgroundColor: PALETTE.jadeSoft, border: `3px solid ${PALETTE.jade}`, borderRadius: 20, padding: "28px 24px" }}>
          <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.jade }}>ADVANCES</div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 800, color: PALETTE.ink, marginTop: 6 }}>GREEN ▲</div>
        </div>
        <div style={{ flex: 1, backgroundColor: PALETTE.berrySoft, border: `3px solid ${PALETTE.berry}`, borderRadius: 20, padding: "28px 24px" }}>
          <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.berry }}>DECLINES</div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 800, color: PALETTE.ink, marginTop: 6 }}>RED ▼</div>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: scanY, height: 4, backgroundColor: PALETTE.cerulean, opacity: 0.35 }} />
      </div>
    </div>
  );
};
