import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const BouncingPausePill: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  return (<div style={{ transform: `translateY(${Math.sin(frame * 0.25) * 5}px)`, background: "#FFE4E6", color: "#9F1239", border: "2px solid #E11D48", borderRadius: 999, padding: "8px 22px", fontFamily: "Space Grotesk, sans-serif", fontWeight: 800, fontSize: 24 }}>LAUNCH ON HOLD</div>);
};
