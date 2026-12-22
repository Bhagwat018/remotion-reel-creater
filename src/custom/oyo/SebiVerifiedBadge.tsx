import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const SebiVerifiedBadge: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  return (<div style={{ background: "#DCFCE7", color: "#166534", borderRadius: 999, padding: "8px 20px", fontFamily: "Plus Jakarta Sans, sans-serif", fontWeight: 800, fontSize: 22 }}>✓ SEBI / DRHP Verified</div>);
};
