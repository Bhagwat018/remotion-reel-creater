import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const VolatilityWaveLine: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  return (<svg width="340" height="80" viewBox="0 0 340 80"><polyline fill="none" stroke="#E11D48" strokeWidth="6" strokeLinecap="round" points="10,50 70,20 130,65 190,15 250,55 330,30" strokeDasharray="400" strokeDashoffset={interpolate(frame, [0, 30], [400, 0], { extrapolateRight: "clamp" })} /></svg>);
};
