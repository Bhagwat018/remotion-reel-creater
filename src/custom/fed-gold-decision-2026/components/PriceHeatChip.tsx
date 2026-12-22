import React from "react";
import { FED_PALETTE, FONT_BODY, FONT_DISPLAY } from "../theme";
import { FedSfx, useWordPop } from "../motion";

export const PriceHeatChip: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordPop(shotStart, triggerFrame, false, 3);
  if (!visible) return null;

  const barWave = (idx: number) => 28 + Math.abs(Math.sin(elapsed * 0.25 + idx)) * 34;

  return (
    <div
      data-el="PriceHeatChip"
      style={{
        position: "absolute",
        top: 652,
        left: 492,
        width: 492,
        height: 338,
        backgroundColor: FED_PALETTE.bullionSoft,
        borderRadius: 34,
        border: `4px solid ${FED_PALETTE.lineBold}`,
        padding: 40,
        transform: `translateY(${(1 - spr) * 32}px) scale(${spr})`,
        opacity: spr,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <FedSfx file="click.mp3" volume={0.12} />

      <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: FED_PALETTE.bullion }}>
        WHY FED IS STRICT
      </div>

      <div style={{ display: "flex", alignItems: "flex-end", gap: 14, height: 70 }}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            style={{
              flex: 1,
              height: barWave(i),
              borderRadius: 8,
              backgroundColor: i >= 4 ? FED_PALETTE.ruby : FED_PALETTE.bullionBright,
              border: `2px solid ${FED_PALETTE.lineBold}`,
            }}
          />
        ))}
      </div>

      <div style={{ fontFamily: FONT_DISPLAY, fontSize: 40, fontWeight: 800, color: FED_PALETTE.inkDeep, lineHeight: 1.12 }}>
        STICKY CPI • NO RATE CUT
      </div>
    </div>
  );
};
