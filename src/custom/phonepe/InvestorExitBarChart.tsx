import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const InvestorExitBarChart: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  return (<div style={{ display: "flex", alignItems: "flex-end", gap: 36, height: 180, background: "#FFFFFF", border: "2px solid #E2E8F0", borderRadius: 24, padding: "20px 40px" }}>
    <div style={{ textAlign: "center" }}><div style={{ width: 80, height: interpolate(s, [0, 1], [0, 120]), background: "#FB7185", borderRadius: 12 }} /><div style={{ fontWeight: 800, fontSize: 20, color: "#9F1239", marginTop: 8 }}>Exit</div></div>
    <div style={{ textAlign: "center" }}><div style={{ width: 80, height: 10, background: "#CBD5E1", borderRadius: 12 }} /><div style={{ fontWeight: 800, fontSize: 20, color: "#475569", marginTop: 8 }}>Fresh ₹0</div></div>
  </div>);
};
