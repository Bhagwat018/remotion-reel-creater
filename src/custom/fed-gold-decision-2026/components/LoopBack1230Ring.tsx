import React from "react";
import { FED_PALETTE, FONT_BODY, FONT_DISPLAY } from "../theme";
import { FedSfx, useWordPop } from "../motion";

export const LoopBack1230Ring: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordPop(shotStart, triggerFrame, false, 2);
  if (!visible) return null;

  const spin = (elapsed * 3.8) % 360;

  return (
    <div
      data-el="LoopBack1230Ring"
      style={{
        position: "absolute",
        top: 742,
        left: 0,
        width: 984,
        height: 248,
        backgroundColor: FED_PALETTE.cardWhite,
        borderRadius: 30,
        border: `4px solid ${FED_PALETTE.lineBold}`,
        padding: "32px 42px",
        transform: `translateY(${(1 - spr) * 28}px) scale(${spr})`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        gap: 28,
      }}
    >
      <FedSfx file="whoosh.mp3" volume={0.13} />

      <svg width="86" height="86" viewBox="0 0 86 86" style={{ transform: `rotate(${spin}deg)`, flexShrink: 0 }}>
        <path d="M 43 12 A 31 31 0 1 1 16 60" fill="none" stroke={FED_PALETTE.cobalt} strokeWidth="7" strokeLinecap="round" />
        <polygon points="10,44 26,56 6,62" fill={FED_PALETTE.bullion} />
      </svg>

      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 700, color: FED_PALETTE.ruby }}>
          WATCH AGAIN • LOOP
        </div>
        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 40, fontWeight: 800, color: FED_PALETTE.inkDeep }}>
          12:30 AM Gold Kyun Hil Sakta Hai?
        </div>
      </div>
    </div>
  );
};
