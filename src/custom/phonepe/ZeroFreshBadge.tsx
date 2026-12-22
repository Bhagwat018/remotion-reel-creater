import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const ZeroFreshBadge: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  return (<div style={{ transform: `scale(${s})`, background: "#FFE4E6", border: "2px solid #E11D48", borderRadius: 999, padding: "10px 26px", fontFamily: "Space Grotesk, sans-serif", fontWeight: 900, fontSize: 26, color: "#9F1239" }}>PURE INVESTOR EXIT</div>);
};
