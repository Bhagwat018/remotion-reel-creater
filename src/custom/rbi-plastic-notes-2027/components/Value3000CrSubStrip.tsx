import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useTickerNumber, useWordCue } from "../motion";

export const Value3000CrSubStrip: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const crVal = useTickerNumber(elapsed, 0, 3000, 22);

  return (
    <div
      data-el="Value3000CrSubStrip"
      style={{
        position: "absolute",
        top: 816,
        left: 0,
        width: 556,
        height: 188,
        backgroundColor: PALETTE.ochreSoft,
        borderRadius: 28,
        border: `4px solid ${PALETTE.ochre}`,
        padding: "24px 36px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 6,
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxTrigger file="click.mp3" volume={0.14} />
      <div style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 700, color: PALETTE.ochre }}>
        TOTAL FACE VALUE
      </div>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 52, fontWeight: 800, color: PALETTE.ink, fontVariantNumeric: "tabular-nums" }}>
        ₹{crVal.toLocaleString("en-IN")} Crore
      </div>
    </div>
  );
};
