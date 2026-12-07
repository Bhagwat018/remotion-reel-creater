import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const OfsDonutSplit: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  return (<div style={{ display: "flex", alignItems: "center", gap: 22, background: "#FFFFFF", border: "2px solid #FECDD3", borderRadius: 24, padding: "20px 30px" }}>
    <svg width="96" height="96" viewBox="0 0 110 110"><circle cx="55" cy="55" r="42" fill="none" stroke="#E11D48" strokeWidth="16" /></svg>
    <div><div style={{ fontFamily: "Space Grotesk, sans-serif", fontWeight: 900, fontSize: 36, color: "#E11D48" }}>100% EXIT</div><div style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontWeight: 700, fontSize: 22, color: "#475569" }}>0% Fresh Capital</div></div>
  </div>);
};
