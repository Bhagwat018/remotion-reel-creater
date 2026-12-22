import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { useWordCue } from "../motion";

export const LoopReturnRibbon: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const rot = elapsed * 4;

  return (
    <div
      data-el="LoopReturnRibbon"
      style={{
        position: "absolute",
        top: 816,
        left: 0,
        width: 984,
        height: 188,
        backgroundColor: PALETTE.ochreSoft,
        borderRadius: 28,
        border: `4px solid ${PALETTE.ochre}`,
        padding: "24px 40px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 700, color: PALETTE.ochre }}>
          BACK TO START
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 38, fontWeight: 800, color: PALETTE.ink }}>
          India Mein Plastic Note! Par Abhi Kahan Hain?
        </div>
      </div>
      <svg width="76" height="76" viewBox="0 0 76 76" style={{ transform: `rotate(${rot}deg)`, flexShrink: 0 }}>
        <path d="M 38 12 A 26 26 0 1 1 16 24" fill="none" stroke={PALETTE.ochre} strokeWidth="7" strokeLinecap="round" />
        <polygon points="10,14 26,18 16,32" fill={PALETTE.ochre} />
      </svg>
    </div>
  );
};
