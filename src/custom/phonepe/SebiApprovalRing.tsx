import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const SebiApprovalRing: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  return (<div style={{ display: "flex", alignItems: "center", gap: 18, background: "#FFFFFF", border: "2px solid #DDD6FE", borderRadius: 20, padding: "14px 26px" }}>
    <svg width="64" height="64" viewBox="0 0 70 70"><circle cx="35" cy="35" r="28" fill="none" stroke="#EDE9FE" strokeWidth="8" /><circle cx="35" cy="35" r="28" fill="none" stroke="#6D28D9" strokeWidth="8" strokeDasharray="176" strokeDashoffset={interpolate(frame, [0, 25], [176, 0], { extrapolateRight: "clamp" })} /></svg>
    <div style={{ fontFamily: "Space Grotesk, sans-serif", fontWeight: 800, fontSize: 26, color: "#0F172A" }}>SEBI Approved ✓</div>
  </div>);
};
