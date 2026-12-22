import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const HypeVsTimingSplit: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  return (<div style={{ display: "flex", gap: 20, width: 760 }}>
    <div style={{ flex: 1, background: "#FFE4E6", borderRadius: 20, padding: 20, textAlign: "center", fontFamily: "Space Grotesk, sans-serif", fontWeight: 800, fontSize: 26, color: "#9F1239" }}>Rushing In</div>
    <div style={{ flex: 1, background: "#E0F2FE", borderRadius: 20, padding: 20, textAlign: "center", fontFamily: "Space Grotesk, sans-serif", fontWeight: 800, fontSize: 26, color: "#075985" }}>Smart Timing</div>
  </div>);
};
