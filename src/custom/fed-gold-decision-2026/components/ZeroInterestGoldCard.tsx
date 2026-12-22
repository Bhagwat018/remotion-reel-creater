import React from "react";
import { FED_PALETTE, FONT_BODY, FONT_DISPLAY } from "../theme";
import { FedSfx, useWordPop } from "../motion";

export const ZeroInterestGoldCard: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, spr, floatY } = useWordPop(shotStart, triggerFrame, false, 0);
  if (!visible) return null;

  return (
    <div
      data-el="ZeroInterestGoldCard"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 360,
        backgroundColor: FED_PALETTE.bullionSoft,
        borderRadius: 34,
        border: `4px solid ${FED_PALETTE.lineBold}`,
        boxShadow: `10px 10px 0px ${FED_PALETTE.bullion}`,
        padding: 40,
        transform: `translateY(${floatY}px) scale(${spr})`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 32,
      }}
    >
      <FedSfx file="pop.mp3" volume={0.14} />

      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: FED_PALETTE.bullion }}>
          NON-YIELDING ASSET
        </div>
        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 58, fontWeight: 800, color: FED_PALETTE.inkDeep, lineHeight: 1.08, marginTop: 8 }}>
          GOLD PAR BYAJ NAHI MILTA
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: FED_PALETTE.inkSlate, marginTop: 10 }}>
          0% Coupon vs 4%+ US Yields
        </div>
      </div>

      <div
        style={{
          width: 210,
          height: 210,
          borderRadius: "50%",
          backgroundColor: FED_PALETTE.cardWhite,
          border: `5px solid ${FED_PALETTE.bullion}`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 78, fontWeight: 800, color: FED_PALETTE.ruby, lineHeight: 0.9 }}>
          0%
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 700, color: FED_PALETTE.inkSlate }}>
          YIELD
        </div>
      </div>
    </div>
  );
};
