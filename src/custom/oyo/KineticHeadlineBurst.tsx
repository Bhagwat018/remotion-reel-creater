import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const KineticHeadlineBurst: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  return (<div style={{ transform: `scale(${s})`, fontFamily: "Space Grotesk, sans-serif", fontWeight: 900, fontSize: 72, color: "#0F172A", textAlign: "center", lineHeight: 1.05 }}>OYO KA<br /><span style={{ color: "#059669" }}>PROFIT TURNAROUND</span></div>);
};
