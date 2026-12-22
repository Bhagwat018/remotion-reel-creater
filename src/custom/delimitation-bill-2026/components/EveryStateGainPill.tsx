import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxHit, useWordTrigger } from "../motion";

export const EveryStateGainPill: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const lift = Math.sin(elapsed * 0.16) * 5;

  return (
    <div
      data-el="EveryStateGainPill"
      style={{
        position: "absolute",
        bottom: 0,
        left: 40,
        width: 904,
        height: 215,
        backgroundColor: PALETTE.forest,
        color: PALETTE.surface,
        borderRadius: 28,
        border: `4px solid ${PALETTE.borderDark}`,
        padding: 40,
        transform: `translateY(${(1 - spr) * 30}px) scale(${spr})`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <SfxHit file="pop.mp3" volume={0.14} />
      <div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 700 }}>
          Har Rajya Mein Barabar Hike
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, marginTop: 6, color: PALETTE.forestSoft }}>
          Kisi bhi rajya ki seats ghatengi nahi
        </div>
      </div>
      <svg width="80" height="80" viewBox="0 0 80 80" style={{ transform: `translateY(${lift}px)`, flexShrink: 0 }}>
        <circle cx="40" cy="40" r="36" fill={PALETTE.marigoldSoft} />
        <path d="M 40 58 V 22 M 24 36 L 40 20 L 56 36" fill="none" stroke={PALETTE.forest} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
};
