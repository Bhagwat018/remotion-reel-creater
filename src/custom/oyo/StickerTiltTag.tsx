import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const StickerTiltTag: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  return (<div style={{ transform: `scale(${s}) rotate(-3deg)`, background: "#FEF3C7", border: "2px solid #D97706", borderRadius: 14, padding: "10px 24px", fontFamily: "Space Grotesk, sans-serif", fontWeight: 800, fontSize: 26, color: "#92400E" }}>PRISM (OYO) IPO 2026</div>);
};
