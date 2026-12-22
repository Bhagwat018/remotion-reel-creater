import React from "react";
import { FED_PALETTE, FONT_BODY, FONT_DISPLAY } from "../theme";
import { FedSfx, useWordPop } from "../motion";

export const FriendChatPingBubble: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordPop(shotStart, triggerFrame, false, 1);
  if (!visible) return null;

  const dot = (idx: number) => 0.4 + Math.abs(Math.sin(elapsed * 0.25 + idx)) * 0.6;

  return (
    <div
      data-el="FriendChatPingBubble"
      style={{
        position: "absolute",
        top: 516,
        left: 0,
        width: 580,
        height: 474,
        backgroundColor: FED_PALETTE.cardWhite,
        borderRadius: 34,
        border: `4px solid ${FED_PALETTE.lineBold}`,
        padding: 40,
        transform: `translateX(${(1 - spr) * -36}px) scale(${spr})`,
        opacity: spr,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <FedSfx file="pop.mp3" volume={0.13} />

      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <span style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: FED_PALETTE.cobalt }}>
          GOLD WATCHER PING
        </span>
        <div style={{ display: "flex", gap: 6 }}>
          {[0, 1, 2].map((i) => (
            <span key={i} style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: FED_PALETTE.bullion, opacity: dot(i) }} />
          ))}
        </div>
      </div>

      <div style={{ fontFamily: FONT_DISPLAY, fontSize: 48, fontWeight: 800, color: FED_PALETTE.inkDeep, lineHeight: 1.1 }}>
        “12:30 AM & 1:00 AM DONO DEKHNA!”
      </div>

      <div style={{ fontFamily: FONT_BODY, fontSize: 27, fontWeight: 600, color: FED_PALETTE.inkSlate }}>
        Save for tonight’s Fed event
      </div>
    </div>
  );
};
