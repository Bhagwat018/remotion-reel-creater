import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const MetricsGridBuild: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  return (<div style={{ display: "flex", gap: 16 }}><div style={{ background: "#FFFFFF", border: "2px solid #E2E8F0", borderRadius: 14, padding: "12px 20px", fontWeight: 800, fontSize: 22 }}>₹3,350 Cr</div><div style={{ background: "#FFFFFF", border: "2px solid #E2E8F0", borderRadius: 14, padding: "12px 20px", fontWeight: 800, fontSize: 22 }}>0% OFS</div></div>);
};
