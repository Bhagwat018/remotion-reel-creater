import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const RevenueTrendLine: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  return (<svg width="340" height="90" viewBox="0 0 340 90"><polyline fill="none" stroke="#059669" strokeWidth="6" strokeLinecap="round" points="10,75 95,60 180,45 260,25 330,10" strokeDasharray="400" strokeDashoffset={interpolate(frame, [0, 30], [400, 0], { extrapolateRight: "clamp" })} /></svg>);
};
