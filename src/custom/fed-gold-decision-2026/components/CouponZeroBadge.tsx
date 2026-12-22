import React from "react";
import { FED_PALETTE, FONT_BODY, FONT_DISPLAY } from "../theme";
import { FedSfx, useWordPop } from "../motion";

export const CouponZeroBadge: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordPop(shotStart, triggerFrame, false, 2);
  if (!visible) return null;

  const pulse = 1 + Math.sin(elapsed * 0.22) * 0.04;

  return (
    <div
      data-el="CouponZeroBadge"
      style={{
        position: "absolute",
        top: 396,
        left: 638,
        width: 346,
        height: 594,
        backgroundColor: FED_PALETTE.rubySoft,
        borderRadius: 34,
        border: `4px solid ${FED_PALETTE.ruby}`,
        padding: 40,
        transform: `scale(${spr * pulse})`,
        opacity: spr,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        textAlign: "center",
      }}
    >
      <FedSfx file="click.mp3" volume={0.12} />

      <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: FED_PALETTE.ruby }}>
        INVERSE LINK
      </div>

      <div style={{ fontFamily: FONT_DISPLAY, fontSize: 64, fontWeight: 800, color: FED_PALETTE.inkDeep, lineHeight: 1.05 }}>
        USD ↑ GOLD ↓
      </div>

      <div style={{ fontFamily: FONT_BODY, fontSize: 27, fontWeight: 600, color: FED_PALETTE.inkSlate }}>
        High rates pull capital out of bullion
      </div>
    </div>
  );
};
