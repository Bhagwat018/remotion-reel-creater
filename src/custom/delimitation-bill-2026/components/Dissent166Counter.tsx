import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxHit, useCountUpValue, useWordTrigger } from "../motion";

export const Dissent166Counter: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const num = useCountUpValue(elapsed, 0, 166, 22);
  const shakeX = Math.sin(elapsed * 0.25) * 3;

  return (
    <div
      data-el="Dissent166Counter"
      style={{
        position: "absolute",
        top: 500,
        left: 0,
        width: 984,
        height: 315,
        backgroundColor: PALETTE.surface,
        borderRadius: 30,
        border: `4px solid ${PALETTE.terracotta}`,
        boxShadow: `8px 8px 0px ${PALETTE.terracotta}`,
        padding: 40,
        transform: `scale(${spr})`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 28,
      }}
    >
      <SfxHit file="pop.mp3" volume={0.14} />

      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.terracotta }}>
          VOTES AGAINST
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 92, fontWeight: 700, color: PALETTE.terracotta, fontVariantNumeric: "tabular-nums", lineHeight: 0.95 }}>
          {num}
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 600, color: PALETTE.muted }}>
          Sansadon ne bill ka virodh kiya
        </div>
      </div>

      <svg width="100" height="100" viewBox="0 0 100 100" style={{ flexShrink: 0, transform: `translateX(${shakeX}px)` }}>
        <rect x="6" y="6" width="88" height="88" rx="22" fill={PALETTE.terracottaSoft} stroke={PALETTE.terracotta} strokeWidth="4" />
        <line x1="30" y1="30" x2="70" y2="70" stroke={PALETTE.terracotta} strokeWidth="10" strokeLinecap="round" />
        <line x1="70" y1="30" x2="30" y2="70" stroke={PALETTE.terracotta} strokeWidth="10" strokeLinecap="round" />
      </svg>
    </div>
  );
};
