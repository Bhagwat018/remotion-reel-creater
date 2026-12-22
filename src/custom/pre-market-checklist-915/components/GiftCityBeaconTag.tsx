import React from "react";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_BODY, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("GiftCityBeaconTag");

export const GiftCityBeaconTag: React.FC = () => {
  const { visible, elapsed, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  const scalePulse = 1 + Math.sin(elapsed * 0.25) * 0.04;
  return (
    <div
      data-el="GiftCityBeaconTag"
      style={{
        position: "absolute",
        top: 1205,
        left: SAFE.left,
        right: SAFE.right,
        backgroundColor: PALETTE.jadeSoft,
        border: `3px solid ${PALETTE.borderStrong}`,
        borderRadius: 24,
        padding: "28px 40px",
        transform: `scale(${spr * scalePulse})`,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 700, color: PALETTE.ink }}>
        Official NSE IX • GIFT City, Gujarat
      </div>
      <div style={{ width: 22, height: 22, borderRadius: "50%", backgroundColor: PALETTE.jade }} />
    </div>
  );
};
