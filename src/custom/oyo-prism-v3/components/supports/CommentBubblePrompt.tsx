import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY_FONT, PALETTE } from "../../tokens";

export const CommentBubblePrompt: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: Math.max(0, frame - 3), fps, config: { damping: 14, stiffness: 160 } });
  const floatY = Math.sin((frame + 15) * 0.14) * 7;

  return (
    <div
      data-el="CommentBubblePrompt"
      data-role="support"
      style={{
        position: "absolute",
        left: 72,
        top: 820,
        width: 416,
        height: 220,
        backgroundColor: "#7C3AED",
        border: `5px solid ${PALETTE.ink}`,
        borderRadius: 24,
        boxShadow: `8px 8px 0px ${PALETTE.ink}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px 20px",
        boxSizing: "border-box",
        transform: `scale(${0.82 + s * 0.18}) translateY(${floatY}px)`,
        opacity: s,
      }}
    >
      <div
        style={{
          fontFamily: BODY_FONT,
          fontWeight: 800,
          fontSize: 56,
          lineHeight: 1.05,
          color: "#FFFDF7",
          textAlign: "center",
        }}
      >
        COMMENT!
      </div>
    </div>
  );
};
