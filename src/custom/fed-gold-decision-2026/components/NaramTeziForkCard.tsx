import React from "react";
import { FED_PALETTE, FONT_BODY, FONT_DISPLAY } from "../theme";
import { FedSfx, useWordPop } from "../motion";

export const NaramTeziForkCard: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordPop(shotStart, triggerFrame, false, 2);
  if (!visible) return null;

  const upBob = -Math.abs(Math.sin(elapsed * 0.24) * 10);

  return (
    <div
      data-el="NaramTeziForkCard"
      style={{
        position: "absolute",
        top: 180,
        left: 510,
        width: 474,
        height: 810,
        backgroundColor: FED_PALETTE.mintSoft,
        borderRadius: 34,
        border: `4px solid ${FED_PALETTE.mint}`,
        boxShadow: `10px 10px 0px ${FED_PALETTE.lineBold}`,
        padding: 40,
        transform: `translateX(${(1 - spr) * 40}px) scale(${spr})`,
        opacity: spr,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        textAlign: "center",
      }}
    >
      <FedSfx file="ding.mp3" volume={0.14} />

      <div
        style={{
          backgroundColor: FED_PALETTE.mint,
          color: FED_PALETTE.cardWhite,
          fontFamily: FONT_BODY,
          fontSize: 26,
          fontWeight: 700,
          padding: "10px 24px",
          borderRadius: 999,
        }}
      >
        IF NARAM (DOVISH)
      </div>

      <svg width="160" height="160" viewBox="0 0 160 160" style={{ transform: `translateY(${upBob}px)` }}>
        <circle cx="80" cy="80" r="68" fill={FED_PALETTE.mint} />
        <path d="M 80 122 L 80 48 M 50 74 L 80 44 L 110 74" fill="none" stroke={FED_PALETTE.cardWhite} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      </svg>

      <div>
        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 54, fontWeight: 800, color: FED_PALETTE.mint, lineHeight: 1.05 }}>
          TEZI AA SAKTI
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: FED_PALETTE.inkDeep, marginTop: 12 }}>
          Rukne ka ishara = $3,800 test
        </div>
      </div>
    </div>
  );
};
