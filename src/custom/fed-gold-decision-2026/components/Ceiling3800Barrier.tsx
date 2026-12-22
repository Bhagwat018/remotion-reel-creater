import React from "react";
import { FED_PALETTE, FONT_BODY, FONT_DISPLAY } from "../theme";
import { FedSfx, useSmoothCount, useWordPop } from "../motion";

export const Ceiling3800Barrier: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordPop(shotStart, triggerFrame, false, 0);
  if (!visible) return null;

  const numStr = useSmoothCount(elapsed, 3400, 3800, 22);
  const dashShift = (elapsed * 4) % 40;

  return (
    <div
      data-el="Ceiling3800Barrier"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 280,
        backgroundColor: FED_PALETTE.rubySoft,
        borderRadius: 34,
        border: `4px solid ${FED_PALETTE.ruby}`,
        boxShadow: `10px 10px 0px ${FED_PALETTE.lineBold}`,
        padding: 40,
        transform: `translateY(${(1 - spr) * -36}px) scale(${spr})`,
        opacity: spr,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <FedSfx file="whoosh.mp3" volume={0.14} />

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: FED_PALETTE.ruby }}>
          KEY RESISTANCE WALL
        </span>
        <span style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: FED_PALETTE.inkDeep }}>
          XAU / USD CEILING
        </span>
      </div>

      {/* Animated Dashed Laser Ceiling Line */}
      <svg width="900" height="28" viewBox="0 0 900 28">
        <line
          x1="0"
          y1="14"
          x2="900"
          y2="14"
          stroke={FED_PALETTE.ruby}
          strokeWidth="8"
          strokeDasharray="24 16"
          strokeDashoffset={-dashShift}
          strokeLinecap="round"
        />
      </svg>

      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 88, fontWeight: 800, color: FED_PALETTE.inkDeep, fontVariantNumeric: "tabular-nums" }}>
          ${numStr}
        </div>
        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 46, fontWeight: 800, color: FED_PALETTE.ruby }}>
          KE NEECHE ATKA
        </div>
      </div>
    </div>
  );
};
