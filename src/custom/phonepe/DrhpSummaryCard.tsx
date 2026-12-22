import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const DrhpSummaryCard: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  return (<div style={{ background: "#FFFFFF", border: "2px solid #E2E8F0", borderRadius: 16, padding: "12px 24px", fontFamily: "Plus Jakarta Sans, sans-serif", fontWeight: 700, fontSize: 22, color: "#334155" }}>Billion-Dollar Giants Wait Too</div>);
};
