import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const IssueSizeBarChart: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  return (<div style={{ display: "flex", alignItems: "flex-end", gap: 36, height: 220, background: "#FFFFFF", border: "2px solid #E2E8F0", borderRadius: 24, padding: "24px 40px" }}>
    <div style={{ textAlign: "center" }}><div style={{ width: 90, height: interpolate(s, [0, 1], [0, 150]), background: "#FCA5A5", borderRadius: 12 }} /><div style={{ fontFamily: "Space Grotesk, sans-serif", fontWeight: 800, fontSize: 22, color: "#991B1B", marginTop: 8 }}>₹6,650 Cr</div></div>
    <div style={{ textAlign: "center" }}><div style={{ width: 90, height: interpolate(s, [0, 1], [0, 76]), background: "#34D399", borderRadius: 12 }} /><div style={{ fontFamily: "Space Grotesk, sans-serif", fontWeight: 800, fontSize: 22, color: "#065F46", marginTop: 8 }}>₹3,350 Cr</div></div>
  </div>);
};
