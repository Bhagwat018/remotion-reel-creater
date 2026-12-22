import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useTickerNumber, useWordCue } from "../motion";

export const Durability3XBarTower: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const mult = useTickerNumber(elapsed, 1, 3, 18);
  const hPct = interpolate(elapsed, [0, 22], [32, 98], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div
      data-el="Durability3XBarTower"
      style={{
        position: "absolute",
        top: 250,
        left: 494,
        width: 490,
        height: 542,
        backgroundColor: PALETTE.jadeSoft,
        borderRadius: 30,
        border: `4px solid ${PALETTE.jade}`,
        boxShadow: `10px 10px 0px ${PALETTE.darkBorder}`,
        padding: 40,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxTrigger file="ding.mp3" volume={0.16} />
      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.jade }}>
          NAYA PLASTIC (BOPP)
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 88, fontWeight: 800, color: PALETTE.jade, fontVariantNumeric: "tabular-nums", lineHeight: 1.0, marginTop: 6 }}>
          {mult}X
        </div>
      </div>
      <div style={{ height: 220, display: "flex", alignItems: "flex-end" }}>
        <div
          style={{
            width: "100%",
            height: `${hPct}%`,
            background: `linear-gradient(180deg, ${PALETTE.sapphire}, ${PALETTE.jade})`,
            borderRadius: 20,
            border: `3.5px solid ${PALETTE.darkBorder}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: PALETTE.card,
            fontFamily: FONT_HEADING,
            fontSize: 34,
            fontWeight: 800,
          }}
        >
          3 GUNA ZYADA
        </div>
      </div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.ink }}>
        Kam replacement kharch
      </div>
    </div>
  );
};
