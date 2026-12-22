import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const LaunchFlipCard: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  return (<div style={{ transform: `scale(${s})`, background: "#FFFFFF", border: "2px solid #6D28D9", borderRadius: 20, padding: "16px 28px", fontFamily: "Space Grotesk, sans-serif", fontWeight: 800, fontSize: 24, color: "#6D28D9" }}>Aggressive Launch ➔ Paused</div>);
};
