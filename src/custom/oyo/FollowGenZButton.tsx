import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const FollowGenZButton: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  return (<div style={{ transform: `scale(${1 + Math.sin(frame * 0.2) * 0.04})`, background: "#059669", color: "#FFFFFF", borderRadius: 999, padding: "18px 46px", fontFamily: "Space Grotesk, sans-serif", fontWeight: 900, fontSize: 34, boxShadow: "0 14px 32px rgba(5,150,105,0.3)" }}>Follow Tech With GenZ</div>);
};
