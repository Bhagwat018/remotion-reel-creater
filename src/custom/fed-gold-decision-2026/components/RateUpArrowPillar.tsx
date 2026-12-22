import React from "react";
import { FED_PALETTE, FONT_BODY, FONT_DISPLAY } from "../theme";
import { FedSfx, useWordPop } from "../motion";

export const RateUpArrowPillar: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr, floatY } = useWordPop(shotStart, triggerFrame, false, 1);
  if (!visible) return null;

  const arrowUp = Math.sin(elapsed * 0.22) * 8;

  return (
    <div
      data-el="RateUpArrowPillar"
      style={{
        position: "absolute",
        top: 172,
        left: 0,
        width: 460,
        height: 818,
        backgroundColor: FED_PALETTE.cardWhite,
        borderRadius: 34,
        border: `4px solid ${FED_PALETTE.lineBold}`,
        boxShadow: `10px 10px 0px ${FED_PALETTE.cobalt}`,
        padding: 40,
        transform: `translateY(${floatY}px) scale(${spr})`,
        opacity: spr,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        textAlign: "center",
      }}
    >
      <FedSfx file="whoosh.mp3" volume={0.14} />

      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: FED_PALETTE.cobalt }}>
        STEP 1: RATES
      </div>

      <svg width="200" height="320" viewBox="0 0 200 320" style={{ transform: `translateY(${arrowUp}px)` }}>
        <rect x="44" y="180" width="112" height="120" rx="18" fill={FED_PALETTE.cobaltSoft} stroke={FED_PALETTE.cobalt} strokeWidth="5" />
        <path d="M 100 24 L 154 94 L 122 94 L 122 196 L 78 196 L 78 94 L 46 94 Z" fill={FED_PALETTE.cobalt} stroke={FED_PALETTE.lineBold} strokeWidth="4.5" strokeLinejoin="round" />
      </svg>

      <div>
        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 54, fontWeight: 800, color: FED_PALETTE.inkDeep }}>
          BYAJ BADHE
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: FED_PALETTE.inkSlate }}>
          US Bond Yields Up
        </div>
      </div>
    </div>
  );
};
