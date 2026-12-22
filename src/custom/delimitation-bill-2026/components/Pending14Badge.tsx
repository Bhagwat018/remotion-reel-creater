import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxHit, useCountUpValue, useWordTrigger } from "../motion";

export const Pending14Badge: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const num = useCountUpValue(elapsed, 1, 14, 18);
  const pulse = 1 + Math.sin(elapsed * 0.2) * 0.025;

  return (
    <div
      data-el="Pending14Badge"
      style={{
        position: "absolute",
        top: 550,
        left: 0,
        width: 984,
        height: 255,
        backgroundColor: PALETTE.terracotta,
        color: PALETTE.surface,
        borderRadius: 28,
        border: `4px solid ${PALETTE.borderDark}`,
        padding: 40,
        transform: `scale(${spr * pulse})`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <SfxHit file="pop.mp3" volume={0.14} />
      <div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 52, fontWeight: 700 }}>
          {num} Rajyon Ki Haan Baki
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, marginTop: 8, color: PALETTE.terracottaSoft }}>
          Uske baad President sign karke kanoon banega
        </div>
      </div>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 76, fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>
        0/{num}
      </div>
    </div>
  );
};
