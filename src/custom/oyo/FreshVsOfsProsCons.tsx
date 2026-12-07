import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const FreshVsOfsProsCons: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  return (<div style={{ display: "flex", gap: 18 }}><div style={{ background: "#DCFCE7", padding: "12px 22px", borderRadius: 14, fontWeight: 800, fontSize: 22, color: "#166534" }}>✓ 100% Growth</div><div style={{ background: "#F1F5F9", padding: "12px 22px", borderRadius: 14, fontWeight: 800, fontSize: 22, color: "#475569" }}>✗ 0% Exit</div></div>);
};
