import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const IssueHalvedSlider: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  return (<div style={{ width: 680, background: "#FFFFFF", border: "2px solid #E2E8F0", borderRadius: 20, padding: 20, fontFamily: "Space Grotesk, sans-serif", fontWeight: 800, fontSize: 26, color: "#0F172A", textAlign: "center" }}>Smart Move: Issue Size Aadha!</div>);
};
