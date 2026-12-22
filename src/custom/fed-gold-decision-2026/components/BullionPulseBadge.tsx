import React from "react";
import { FED_PALETTE, FONT_BODY, FONT_DISPLAY } from "../theme";
import { FedSfx, useWordPop } from "../motion";

export const BullionPulseBadge: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordPop(shotStart, triggerFrame, false, 2);
  if (!visible) return null;

  const coinFloat = Math.sin(elapsed * 0.2) * 5;

  return (
    <div
      data-el="BullionPulseBadge"
      style={{
        position: "absolute",
        top: 742,
        left: 0,
        width: 474,
        height: 248,
        backgroundColor: FED_PALETTE.bullionSoft,
        borderRadius: 32,
        border: `4px solid ${FED_PALETTE.lineBold}`,
        padding: 40,
        transform: `translateX(${(1 - spr) * -36}px) scale(${spr})`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        gap: 24,
      }}
    >
      <FedSfx file="pop.mp3" volume={0.12} />

      <svg width="104" height="120" viewBox="0 0 104 120" style={{ transform: `translateY(${coinFloat}px)`, flexShrink: 0 }}>
        <ellipse cx="52" cy="94" rx="40" ry="14" fill={FED_PALETTE.bullion} stroke={FED_PALETTE.lineBold} strokeWidth="3.5" />
        <ellipse cx="52" cy="70" rx="40" ry="14" fill={FED_PALETTE.bullionBright} stroke={FED_PALETTE.lineBold} strokeWidth="3.5" />
        <ellipse cx="52" cy="46" rx="40" ry="14" fill="#FCD34D" stroke={FED_PALETTE.lineBold} strokeWidth="3.5" />
        <text x="52" y="53" textAnchor="middle" fill={FED_PALETTE.inkDeep} fontFamily={FONT_DISPLAY} fontSize="24" fontWeight="800">
          $
        </text>
      </svg>

      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: FED_PALETTE.bullion }}>
          BULLION PRICE
        </div>
        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 52, fontWeight: 800, color: FED_PALETTE.inkDeep }}>
          WAIT MODE
        </div>
      </div>
    </div>
  );
};
