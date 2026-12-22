import React from "react";
import { SfxHit, useWordTrigger } from "../motion";
import { FONT_BODY, PALETTE, SAFE } from "../theme";

export const CommentPromptPill: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, 1186);
  if (!visible) return null;

  const bob = Math.sin(elapsed * 0.25) * 4;

  return (
    <div
      data-el="CommentPromptPill"
      style={{
        position: "absolute",
        top: 966,
        left: SAFE.left + 64,
        right: SAFE.right + 64,
        padding: "24px 36px",
        borderRadius: 999,
        backgroundColor: PALETTE.indigo,
        border: `3px solid ${PALETTE.borderDark}`,
        textAlign: "center",
        transform: `scale(${spr}) translateY(${bob}px)`,
        opacity: spr,
      }}
    >
      <SfxHit file="ding.mp3" volume={0.14} />
      <span style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 700, color: "#FFFFFF" }}>
        COMMENT MEIN APNA PICK LIKHO
      </span>
    </div>
  );
};
