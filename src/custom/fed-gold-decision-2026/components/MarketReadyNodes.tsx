import React from "react";
import { FED_PALETTE, FONT_BODY, FONT_DISPLAY } from "../theme";
import { FedSfx, useWordPop } from "../motion";

export const MarketReadyNodes: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordPop(shotStart, triggerFrame, false, 2);
  if (!visible) return null;

  return (
    <div
      data-el="MarketReadyNodes"
      style={{
        position: "absolute",
        top: 172,
        left: 534,
        width: 450,
        height: 818,
        backgroundColor: FED_PALETTE.cobaltSoft,
        borderRadius: 34,
        border: `4px solid ${FED_PALETTE.cobalt}`,
        padding: 40,
        transform: `translateX(${(1 - spr) * 36}px) scale(${spr})`,
        opacity: spr,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <FedSfx file="click.mp3" volume={0.12} />

      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: FED_PALETTE.cobalt }}>
        LOG TAYAR HAIN
      </div>

      {/* 10 Trader Avatar Nodes (9.5 lit) */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
        {Array.from({ length: 10 }).map((_, idx) => {
          const lit = idx < 9;
          const pulse = lit ? 1 + Math.sin(elapsed * 0.2 + idx) * 0.04 : 0.7;
          return (
            <div
              key={idx}
              style={{
                height: 76,
                borderRadius: 18,
                backgroundColor: lit ? FED_PALETTE.cardWhite : FED_PALETTE.bgMist,
                border: `3px solid ${lit ? FED_PALETTE.mint : FED_PALETTE.lineSoft}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: FONT_DISPLAY,
                fontSize: 26,
                fontWeight: 800,
                color: lit ? FED_PALETTE.mint : FED_PALETTE.inkSlate,
                transform: `scale(${pulse})`,
              }}
            >
              {lit ? "✓ READY" : "5%"}
            </div>
          );
        })}
      </div>

      <div style={{ fontFamily: FONT_DISPLAY, fontSize: 38, fontWeight: 800, color: FED_PALETTE.inkDeep, lineHeight: 1.15 }}>
        ISLIYE 0.25% SE SURPRISE KAM
      </div>
    </div>
  );
};
