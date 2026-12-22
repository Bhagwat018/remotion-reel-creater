import React from "react";
import { interpolate } from "remotion";
import { SfxHit, getTrigger, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

const SPEC = getTrigger("SgxLegacyStrikeCard");

export const SgxLegacyStrikeCard: React.FC = () => {
  const { visible, elapsed, spr } = useWordTrigger(SPEC.shotStart, SPEC.triggerFrame);
  if (!visible) return null;

  const strikeW = interpolate(elapsed, [4, 18], [0, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div
      data-el="SgxLegacyStrikeCard"
      style={{
        position: "absolute",
        top: 500,
        left: SAFE.left,
        right: SAFE.right,
        backgroundColor: PALETTE.berrySoft,
        border: `3px solid ${PALETTE.berry}`,
        borderRadius: 28,
        padding: "40px 40px",
        transform: `scale(${spr}) rotate(-1deg)`,
        position2: "relative",
      } as React.CSSProperties}
    >
      <SfxHit file={SPEC.sfx} shotStart={SPEC.shotStart} triggerFrame={SPEC.triggerFrame} />
      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.berry }}>
        OLD / OUTDATED NAME
      </div>
      <div style={{ position: "relative", display: "inline-block", marginTop: 8 }}>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 64, fontWeight: 800, color: PALETTE.ink, opacity: 0.72 }}>
          SGX NIFTY (Singapore)
        </div>
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: 0,
            width: `${strikeW}%`,
            height: 10,
            backgroundColor: PALETTE.berry,
            borderRadius: 6,
            transform: "translateY(-50%)",
          }}
        />
      </div>
    </div>
  );
};
