import React from "react";
import { SfxHit, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

export const FriendAlertChatBubble: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, 1066);
  if (!visible) return null;

  const dotPulse = (i: number) => 0.5 + 0.5 * Math.sin(elapsed * 0.35 + i * 1.1);

  return (
    <div
      data-el="FriendAlertChatBubble"
      style={{
        position: "absolute",
        top: 724,
        left: SAFE.left,
        right: SAFE.right,
        padding: "40px 42px",
        borderRadius: 30,
        backgroundColor: PALETTE.surface,
        border: `3px solid ${PALETTE.borderDark}`,
        boxShadow: "0 12px 30px rgba(18, 23, 42, 0.08)",
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxHit file="ding.mp3" volume={0.14} />
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
        <span style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 700, color: PALETTE.indigo }}>
          IPO BUDDY DM
        </span>
        <div style={{ display: "flex", gap: 6 }}>
          {[0, 1, 2].map((i) => (
            <span key={i} style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: PALETTE.jade, opacity: dotPulse(i) }} />
          ))}
        </div>
      </div>

      <div style={{ padding: "24px 28px", borderRadius: 22, backgroundColor: PALETTE.bgSand, border: `2px solid ${PALETTE.border}` }}>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 36, fontWeight: 800, color: PALETTE.ink }}>
          "Bro, 218x wala IPO bhi 0% khula!"
        </div>
        <div style={{ marginTop: 8, fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.inkMuted }}>
          Monomark +24% gaya, Swara flat raha
        </div>
      </div>
    </div>
  );
};
