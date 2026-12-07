import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const ApprovalProgressRing: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  return (<div style={{ display: "flex", alignItems: "center", gap: 18, background: "#FFFFFF", border: "2px solid #E2E8F0", borderRadius: 20, padding: "16px 28px" }}>
    <svg width="70" height="70" viewBox="0 0 70 70"><circle cx="35" cy="35" r="28" fill="none" stroke="#E2E8F0" strokeWidth="8" /><circle cx="35" cy="35" r="28" fill="none" stroke="#059669" strokeWidth="8" strokeDasharray="176" strokeDashoffset={interpolate(frame, [0, 25], [176, 0], { extrapolateRight: "clamp" })} /></svg>
    <div style={{ fontFamily: "Space Grotesk, sans-serif", fontWeight: 800, fontSize: 28, color: "#0F172A" }}>SEBI Approved</div>
  </div>);
};
