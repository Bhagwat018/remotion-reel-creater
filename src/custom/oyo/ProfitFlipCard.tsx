import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const ProfitFlipCard: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  return (<div style={{ transform: `scale(${s})`, background: "#FFFFFF", border: "2px solid #059669", borderRadius: 20, padding: "18px 30px", fontFamily: "Space Grotesk, sans-serif", fontWeight: 800, fontSize: 26, color: "#059669" }}>Loss ➔ Profitable</div>);
};
