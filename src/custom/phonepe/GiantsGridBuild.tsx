import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const GiantsGridBuild: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  return (<div style={{ display: "flex", gap: 14 }}><div style={{ background: "#FFFFFF", border: "2px solid #E2E8F0", borderRadius: 14, padding: "10px 18px", fontWeight: 800, fontSize: 20 }}>Walmart</div><div style={{ background: "#FFFFFF", border: "2px solid #E2E8F0", borderRadius: 14, padding: "10px 18px", fontWeight: 800, fontSize: 20 }}>Microsoft</div><div style={{ background: "#FFFFFF", border: "2px solid #E2E8F0", borderRadius: 14, padding: "10px 18px", fontWeight: 800, fontSize: 20 }}>Tiger</div></div>);
};
