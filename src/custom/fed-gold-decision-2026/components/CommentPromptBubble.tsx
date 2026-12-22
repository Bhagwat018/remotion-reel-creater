import React from "react";
import { FED_PALETTE, FONT_BODY, FONT_DISPLAY } from "../theme";
import { FedSfx, useWordPop } from "../motion";

export const CommentPromptBubble: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, spr } = useWordPop(shotStart, triggerFrame, false, 1);
  if (!visible) return null;

  return (
    <div
      data-el="CommentPromptBubble"
      style={{
        position: "absolute",
        top: 686,
        left: 0,
        width: 984,
        height: 304,
        backgroundColor: FED_PALETTE.bullionSoft,
        borderRadius: 34,
        border: `4px solid ${FED_PALETTE.lineBold}`,
        padding: 40,
        transform: `translateY(${(1 - spr) * 32}px) scale(${spr})`,
        opacity: spr,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 12,
      }}
    >
      <FedSfx file="ding.mp3" volume={0.14} />

      <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: FED_PALETTE.bullion }}>
        AAPKI RAAY
      </div>
      <div style={{ fontFamily: FONT_DISPLAY, fontSize: 50, fontWeight: 800, color: FED_PALETTE.inkDeep }}>
        COMMENT MEIN APNA VOTE BATAO 👇
      </div>
    </div>
  );
};
