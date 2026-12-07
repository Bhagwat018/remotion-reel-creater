import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const TimingStatCard: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  return (<div style={{ background: "#FFFFFF", border: "2px solid #BAE6FD", borderRadius: 20, padding: "16px 28px", fontFamily: "Space Grotesk, sans-serif", fontWeight: 800, fontSize: 26, color: "#0284C7" }}>Wait For Right Valuation</div>);
};
