import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const OfsZeroDonutChart: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  return (<div style={{ display: "flex", alignItems: "center", gap: 24, background: "#FFFFFF", border: "2px solid #A7F3D0", borderRadius: 24, padding: "22px 32px" }}>
    <svg width="110" height="110" viewBox="0 0 110 110"><circle cx="55" cy="55" r="42" fill="none" stroke="#059669" strokeWidth="16" /></svg>
    <div><div style={{ fontFamily: "Space Grotesk, sans-serif", fontWeight: 900, fontSize: 40, color: "#059669" }}>100% FRESH</div><div style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontWeight: 700, fontSize: 22, color: "#475569" }}>0% Promoter OFS</div></div>
  </div>);
};
