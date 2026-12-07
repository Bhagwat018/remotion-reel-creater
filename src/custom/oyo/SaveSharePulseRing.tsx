import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const SaveSharePulseRing: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  return (<div style={{ border: "3px solid #D97706", borderRadius: 999, padding: "10px 28px", fontFamily: "Plus Jakarta Sans, sans-serif", fontWeight: 800, fontSize: 24, color: "#92400E" }}>Save & Share This Reel</div>);
};
