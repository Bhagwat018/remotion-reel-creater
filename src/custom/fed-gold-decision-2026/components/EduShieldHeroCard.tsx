import React from "react";
import { FED_PALETTE, FONT_BODY, FONT_DISPLAY } from "../theme";
import { FedSfx, useWordPop } from "../motion";

export const EduShieldHeroCard: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, spr, floatY } = useWordPop(shotStart, triggerFrame, false, 0);
  if (!visible) return null;

  return (
    <div
      data-el="EduShieldHeroCard"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 470,
        backgroundColor: FED_PALETTE.cardWhite,
        borderRadius: 34,
        border: `4px solid ${FED_PALETTE.lineBold}`,
        boxShadow: `10px 10px 0px ${FED_PALETTE.cobalt}`,
        padding: 42,
        transform: `translateY(${floatY}px) scale(${spr})`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 32,
      }}
    >
      <FedSfx file="pop.mp3" volume={0.13} />

      <svg width="170" height="190" viewBox="0 0 170 190" style={{ flexShrink: 0 }}>
        <path
          d="M 85 12 L 154 40 L 154 96 C 154 140 120 168 85 180 C 50 168 16 140 16 96 L 16 40 Z"
          fill={FED_PALETTE.cobaltSoft}
          stroke={FED_PALETTE.cobalt}
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <path d="M 56 96 L 76 116 L 118 72" fill="none" stroke={FED_PALETTE.mint} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      </svg>

      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: FED_PALETTE.cobalt }}>
          TRANSPARENCY FIRST
        </div>
        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 58, fontWeight: 800, color: FED_PALETTE.inkDeep, lineHeight: 1.08, marginTop: 8 }}>
          YE SIRF JANKARI HAI
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: FED_PALETTE.inkSlate, marginTop: 10 }}>
          Koi buy, sell ya trade salah nahi
        </div>
      </div>
    </div>
  );
};
