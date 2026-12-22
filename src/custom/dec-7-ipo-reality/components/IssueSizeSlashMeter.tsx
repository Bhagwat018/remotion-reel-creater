import React from "react";
import { SfxHit, useCountUp, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

export const IssueSizeSlashMeter: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, 586);
  if (!visible) return null;

  const cutVal = useCountUp(elapsed, 800, 632, 22, 0);

  return (
    <div
      data-el="IssueSizeSlashMeter"
      style={{
        position: "absolute",
        top: 842,
        left: SAFE.left,
        right: SAFE.right,
        padding: "40px 42px",
        borderRadius: 30,
        backgroundColor: PALETTE.vermilionSoft,
        border: `3px solid ${PALETTE.vermilion}`,
        boxShadow: "0 12px 28px rgba(229, 62, 48, 0.14)",
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxHit file="whoosh.mp3" volume={0.14} />
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
        <div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.inkMuted }}>PLANNED RHP</div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 54, fontWeight: 800, color: PALETTE.inkMuted, textDecoration: "line-through", fontVariantNumeric: "tabular-nums" }}>
            ₹800 Cr
          </div>
        </div>
        <svg width="72" height="44" viewBox="0 0 72 44">
          <path d="M 8 22 H 60 M 46 10 L 62 22 L 46 34" fill="none" stroke={PALETTE.vermilion} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.vermilion }}>DOWNSIZED (-21%)</div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 64, fontWeight: 800, color: PALETTE.vermilion, fontVariantNumeric: "tabular-nums" }}>
            ₹{cutVal} Cr
          </div>
        </div>
      </div>

      <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.ink }}>
        Final issue revised to ₹631.71 Cr after tepid demand
      </div>
    </div>
  );
};
