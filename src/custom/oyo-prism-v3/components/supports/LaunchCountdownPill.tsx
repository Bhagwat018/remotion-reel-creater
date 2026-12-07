import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY_FONT, PALETTE } from "../../tokens";

export const LaunchCountdownPill: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: Math.max(0, frame - 7), fps, config: { damping: 14, stiffness: 160 } });
  const floatY = Math.sin((frame + 35) * 0.14) * 7;

  return (
    <div
      data-el="LaunchCountdownPill"
      data-role="support"
      style={{
        position: "absolute",
        left: 524,
        top: 820,
        width: 416,
        height: 220,
        backgroundColor: "#FFD25A",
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
          color: "#11131A",
          textAlign: "center",
        }}
      >
        IPO SOON
      </div>
    </div>
  );
};
