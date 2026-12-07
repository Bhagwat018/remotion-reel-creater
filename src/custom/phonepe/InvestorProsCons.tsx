import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const InvestorProsCons: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  return (<div style={{ display: "flex", gap: 18 }}><div style={{ background: "#E0F2FE", padding: "12px 22px", borderRadius: 14, fontWeight: 800, fontSize: 22, color: "#075985" }}>✓ Patience</div><div style={{ background: "#FFE4E6", padding: "12px 22px", borderRadius: 14, fontWeight: 800, fontSize: 22, color: "#9F1239" }}>✗ FOMO</div></div>);
};
