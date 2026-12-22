import React from "react";
import { FED_PALETTE, FONT_BODY, FONT_DISPLAY } from "../theme";
import { FedSfx, useWordPop } from "../motion";

export const ForwardPathPill: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, spr } = useWordPop(shotStart, triggerFrame, false, 3);
  if (!visible) return null;

  return (
    <div
      data-el="ForwardPathPill"
      style={{
        position: "absolute",
        top: 692,
        left: 0,
        width: 984,
        height: 298,
        backgroundColor: FED_PALETTE.bullionSoft,
        borderRadius: 34,
        border: `4px solid ${FED_PALETTE.lineBold}`,
        padding: 40,
        transform: `translateY(${(1 - spr) * 32}px) scale(${spr})`,
        opacity: spr,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 14,
      }}
    >
      <FedSfx file="click.mp3" volume={0.12} />
      <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: FED_PALETTE.bullion }}>
        WHY IT MATTERS MOST
      </div>
      <div style={{ fontFamily: FONT_DISPLAY, fontSize: 48, fontWeight: 800, color: FED_PALETTE.inkDeep, lineHeight: 1.12 }}>
        0.25% TOH BAKED IN HAI — ASLI SURPRISE 2027 GUIDANCE HAI
      </div>
    </div>
  );
};
