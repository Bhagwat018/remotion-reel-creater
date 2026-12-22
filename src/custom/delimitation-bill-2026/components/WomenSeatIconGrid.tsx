import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxHit, useWordTrigger } from "../motion";

export const WomenSeatIconGrid: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const litCount = Math.min(3, Math.floor(elapsed / 5) + 1);

  return (
    <div
      data-el="WomenSeatIconGrid"
      style={{
        position: "absolute",
        top: 0,
        right: 0,
        width: 480,
        height: 530,
        backgroundColor: PALETTE.surface,
        borderRadius: 30,
        border: `4px solid ${PALETTE.borderDark}`,
        boxShadow: `8px 8px 0px ${PALETTE.marigold}`,
        padding: 36,
        transform: `scale(${spr})`,
        opacity: spr,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <SfxHit file="ding.mp3" volume={0.14} />

      <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.marigold }}>
        HAR 3 MEIN 1 SEAT
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
        {Array.from({ length: 9 }).map((_, idx) => {
          const isReserved = idx < 3 && idx < litCount;
          return (
            <div
              key={idx}
              style={{
                height: 92,
                borderRadius: 18,
                backgroundColor: isReserved ? PALETTE.forest : PALETTE.bgAlt,
                border: `3px solid ${isReserved ? PALETTE.borderDark : PALETTE.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="46" height="46" viewBox="0 0 46 46">
                <circle cx="23" cy="14" r="7" fill={isReserved ? PALETTE.surface : PALETTE.muted} />
                <path
                  d="M 11 38 C 11 28 35 28 35 38"
                  fill="none"
                  stroke={isReserved ? PALETTE.surface : PALETTE.muted}
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          );
        })}
      </div>

      <div style={{ fontFamily: FONT_HEADING, fontSize: 34, fontWeight: 700, color: PALETTE.ink }}>
        33% Guaranteed Quota
      </div>
    </div>
  );
};
