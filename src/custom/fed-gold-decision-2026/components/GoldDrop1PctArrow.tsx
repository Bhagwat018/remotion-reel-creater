import React from "react";
import { FED_PALETTE, FONT_BODY, FONT_DISPLAY } from "../theme";
import { FedSfx, useSmoothCount, useWordPop } from "../motion";

export const GoldDrop1PctArrow: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordPop(shotStart, triggerFrame, false, 2);
  if (!visible) return null;

  const pct = useSmoothCount(elapsed, 0, 1, 18);
  const bob = Math.sin(elapsed * 0.25) * 8;

  return (
    <div
      data-el="GoldDrop1PctArrow"
      style={{
        position: "absolute",
        top: 186,
        left: 506,
        width: 478,
        height: 510,
        backgroundColor: FED_PALETTE.rubySoft,
        borderRadius: 34,
        border: `4px solid ${FED_PALETTE.ruby}`,
        boxShadow: `10px 10px 0px ${FED_PALETTE.lineBold}`,
        padding: 40,
        transform: `translateX(${(1 - spr) * 36}px) scale(${spr})`,
        opacity: spr,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        textAlign: "center",
      }}
    >
      <FedSfx file="whoosh.mp3" volume={0.14} />

      <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: FED_PALETTE.ruby }}>
        PHIR BHI GOLD GIRA
      </div>

      <svg width="150" height="150" viewBox="0 0 150 150" style={{ transform: `translateY(${bob}px)` }}>
        <circle cx="75" cy="75" r="64" fill={FED_PALETTE.ruby} />
        <path d="M 75 36 L 75 106 M 48 82 L 75 110 L 102 82" fill="none" stroke={FED_PALETTE.cardWhite} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
      </svg>

      <div>
        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 88, fontWeight: 800, color: FED_PALETTE.ruby, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
          -{pct}%
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: FED_PALETTE.inkDeep, marginTop: 8 }}>
          Hawkish Tone Impact
        </div>
      </div>
    </div>
  );
};
