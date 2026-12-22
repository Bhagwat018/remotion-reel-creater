import React from "react";
import { SfxHit, useCountUp, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

export const WeekTotalSevenPill: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, 133);
  if (!visible) return null;

  const num = useCountUp(elapsed, 1, 7, 16, 0);

  return (
    <div
      data-el="WeekTotalSevenPill"
      style={{
        position: "absolute",
        top: 1172,
        left: SAFE.left + 64,
        right: SAFE.right + 64,
        padding: "24px 36px",
        borderRadius: 999,
        backgroundColor: PALETTE.indigo,
        border: `3px solid ${PALETTE.borderDark}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 18,
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxHit file="ding.mp3" volume={0.14} />
      <span
        style={{
          fontFamily: FONT_HEADING,
          fontSize: 46,
          fontWeight: 800,
          color: "#FFFFFF",
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {num} IPOs
      </span>
      <span style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.indigoSoft }}>
        5 Mainboard + 2 SME
      </span>
    </div>
  );
};
