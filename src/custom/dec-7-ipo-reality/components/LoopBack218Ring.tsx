import React from "react";
import { SfxHit, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

export const LoopBack218Ring: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, 1274);
  if (!visible) return null;

  const spin = elapsed * 3;

  return (
    <div
      data-el="LoopBack218Ring"
      style={{
        position: "absolute",
        top: 812,
        left: SAFE.left + 84,
        right: SAFE.right + 84,
        padding: "28px 36px",
        borderRadius: 26,
        backgroundColor: PALETTE.vermilionSoft,
        border: `3px solid ${PALETTE.vermilion}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxHit file="ding.mp3" volume={0.14} />
      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 700, color: PALETTE.vermilion }}>
          WAIT... SOCHO PHIR SE
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 34, fontWeight: 800, color: PALETTE.ink }}>
          218x BHI 0% KYUN KHULA?
        </div>
      </div>

      <svg width="64" height="64" viewBox="0 0 64 64" style={{ transform: `rotate(${spin}deg)` }}>
        <path d="M 32 10 A 22 22 0 1 1 12 40" fill="none" stroke={PALETTE.vermilion} strokeWidth="6" strokeLinecap="round" />
        <polygon points="32,2 42,14 26,18" fill={PALETTE.vermilion} />
      </svg>
    </div>
  );
};
