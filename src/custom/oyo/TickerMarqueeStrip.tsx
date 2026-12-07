import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const TickerMarqueeStrip: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  return (<div style={{ width: "100%", overflow: "hidden", background: "#ECFDF5", borderTop: "2px solid #A7F3D0", borderBottom: "2px solid #A7F3D0", padding: "10px 0", fontFamily: "Plus Jakarta Sans, sans-serif", fontWeight: 800, fontSize: 22, color: "#065F46", textAlign: "center" }}>SEBI APPROVED • ₹3,350 CR FRESH ISSUE • 0% OFS</div>);
};
