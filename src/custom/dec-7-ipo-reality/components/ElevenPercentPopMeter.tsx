import React from "react";
import { SfxHit, useCountUp, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

export const ElevenPercentPopMeter: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, 735);
  if (!visible) return null;

  const pct = useCountUp(elapsed, 0, 11, 20, 0);

  return (
    <div
      data-el="ElevenPercentPopMeter"
      style={{
        position: "absolute",
        top: 900,
        left: SAFE.left,
        right: SAFE.right,
        padding: "40px 42px",
        borderRadius: 30,
        backgroundColor: PALETTE.jadeSoft,
        border: `3px solid ${PALETTE.jade}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxHit file="ding.mp3" volume={0.14} />
      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.jade }}>
          LISTED DEC 8 (NSE SME)
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 46, fontWeight: 800, color: PALETTE.ink }}>
          ₹180 ➔ ₹200
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.inkMuted }}>
          +11.11% listing gain
        </div>
      </div>

      <div style={{ fontFamily: FONT_HEADING, fontSize: 84, fontWeight: 800, color: PALETTE.jade, lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>
        +{pct}%
      </div>
    </div>
  );
};
