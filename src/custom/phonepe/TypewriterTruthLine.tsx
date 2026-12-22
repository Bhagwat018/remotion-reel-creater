import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const TypewriterTruthLine: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  return (<div style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontWeight: 700, fontSize: 28, color: "#334155", textAlign: "center" }}>{"Sachai suno — 100% OFS!".slice(0, Math.floor(interpolate(frame, [0, 30], [0, 24], { extrapolateRight: "clamp" })))}</div>);
};
