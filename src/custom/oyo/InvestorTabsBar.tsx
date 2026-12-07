import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const InvestorTabsBar: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  return (<div style={{ display: "flex", gap: 12 }}><span style={{ background: "#059669", color: "#FFF", padding: "8px 18px", borderRadius: 999, fontWeight: 800, fontSize: 20 }}>Promoters: Hold</span><span style={{ background: "#E2E8F0", color: "#0F172A", padding: "8px 18px", borderRadius: 999, fontWeight: 800, fontSize: 20 }}>Retail: Watch</span></div>);
};
