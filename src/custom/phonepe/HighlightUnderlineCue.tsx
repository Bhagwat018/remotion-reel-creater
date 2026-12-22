import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const HighlightUnderlineCue: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  return (<div style={{ display: "inline-block", fontFamily: "Space Grotesk, sans-serif", fontWeight: 800, fontSize: 32, color: "#0F172A", borderBottom: "6px solid #E11D48", paddingBottom: 4 }}>SEBI Approval Ke Baad Bhi!</div>);
};
