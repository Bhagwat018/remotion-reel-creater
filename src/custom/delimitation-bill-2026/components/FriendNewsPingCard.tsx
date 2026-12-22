import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxHit, useWordTrigger } from "../motion";

export const FriendNewsPingCard: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const dotBounce = Math.sin(elapsed * 0.25) * 4;

  return (
    <div
      data-el="FriendNewsPingCard"
      style={{
        position: "absolute",
        top: 525,
        left: 0,
        width: 984,
        height: 285,
        backgroundColor: PALETTE.civicBlue,
        color: PALETTE.surface,
        borderRadius: 30,
        border: `4px solid ${PALETTE.borderDark}`,
        padding: 40,
        transform: `translateX(${(1 - spr) * -48}px) scale(${spr})`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 28,
      }}
    >
      <SfxHit file="pop.mp3" volume={0.14} />

      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.marigoldSoft }}>
          SEND TO YOUR FRIEND
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 48, fontWeight: 700, marginTop: 8 }}>
          Jo News Dekhta Hai!
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, marginTop: 8, opacity: 0.92 }}>
          816 seats aur 2051 rule ek minute mein samjhao
        </div>
      </div>

      <div style={{ display: "flex", gap: 10, padding: "20px 26px", backgroundColor: PALETTE.surface, borderRadius: 24 }}>
        {[0, 1, 2].map((d) => (
          <div
            key={d}
            style={{
              width: 16,
              height: 16,
              borderRadius: "50%",
              backgroundColor: PALETTE.civicBlue,
              transform: `translateY(${d === 1 ? -dotBounce : dotBounce}px)`,
            }}
          />
        ))}
      </div>
    </div>
  );
};
