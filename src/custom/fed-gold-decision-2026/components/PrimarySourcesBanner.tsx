import React from "react";
import { FED_PALETTE, FONT_BODY } from "../theme";
import { FedSfx, useWordPop } from "../motion";

export const PrimarySourcesBanner: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, spr } = useWordPop(shotStart, triggerFrame, false, 2);
  if (!visible) return null;

  return (
    <div
      data-el="PrimarySourcesBanner"
      style={{
        position: "absolute",
        top: 776,
        left: 0,
        width: 984,
        height: 214,
        backgroundColor: FED_PALETTE.cobalt,
        color: FED_PALETTE.cardWhite,
        borderRadius: 30,
        border: `4px solid ${FED_PALETTE.lineBold}`,
        padding: "28px 40px",
        transform: `translateY(${(1 - spr) * 28}px) scale(${spr})`,
        opacity: spr,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 10,
      }}
    >
      <FedSfx file="click.mp3" volume={0.12} />
      <div style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 700, color: FED_PALETTE.bullionBright }}>
        VERIFIED SOURCES (9 DEC 2026)
      </div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600 }}>
        FederalReserve.gov • Reuters • Bloomberg • CME FedWatch
      </div>
    </div>
  );
};
