import React from "react";
import { FED_PALETTE, FONT_BODY, FONT_DISPLAY } from "../theme";
import { FedSfx, useWordPop } from "../motion";

export const SakhtPressureForkCard: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordPop(shotStart, triggerFrame, false, 1);
  if (!visible) return null;

  const downBob = Math.sin(elapsed * 0.24) * 8;

  return (
    <div
      data-el="SakhtPressureForkCard"
      style={{
        position: "absolute",
        top: 180,
        left: 0,
        width: 474,
        height: 810,
        backgroundColor: FED_PALETTE.rubySoft,
        borderRadius: 34,
        border: `4px solid ${FED_PALETTE.ruby}`,
        boxShadow: `10px 10px 0px ${FED_PALETTE.lineBold}`,
        padding: 40,
        transform: `translateX(${(1 - spr) * -40}px) scale(${spr})`,
        opacity: spr,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        textAlign: "center",
      }}
    >
      <FedSfx file="whoosh.mp3" volume={0.14} />

      <div
        style={{
          backgroundColor: FED_PALETTE.ruby,
          color: FED_PALETTE.cardWhite,
          fontFamily: FONT_BODY,
          fontSize: 26,
          fontWeight: 700,
          padding: "10px 24px",
          borderRadius: 999,
        }}
      >
        IF SAKHT (HAWKISH)
      </div>

      <svg width="160" height="160" viewBox="0 0 160 160" style={{ transform: `translateY(${downBob}px)` }}>
        <circle cx="80" cy="80" r="68" fill={FED_PALETTE.ruby} />
        <path d="M 80 38 L 80 112 M 50 86 L 80 116 L 110 86" fill="none" stroke={FED_PALETTE.cardWhite} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      </svg>

      <div>
        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 54, fontWeight: 800, color: FED_PALETTE.ruby, lineHeight: 1.05 }}>
          GOLD PAR DABAV
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: FED_PALETTE.inkDeep, marginTop: 12 }}>
          Aur hikes ka signal = girawat ka risk
        </div>
      </div>
    </div>
  );
};
