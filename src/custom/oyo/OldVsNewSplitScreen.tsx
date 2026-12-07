import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const OldVsNewSplitScreen: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  return (<div style={{ display: "flex", gap: 20, width: 760 }}>
    <div style={{ flex: 1, background: "#FEE2E2", borderRadius: 20, padding: 22, textAlign: "center", fontFamily: "Space Grotesk, sans-serif", fontWeight: 800, fontSize: 28, color: "#991B1B" }}>Pehle: ₹6,650 Cr</div>
    <div style={{ flex: 1, background: "#DCFCE7", borderRadius: 20, padding: 22, textAlign: "center", fontFamily: "Space Grotesk, sans-serif", fontWeight: 800, fontSize: 28, color: "#166534" }}>Ab: ₹3,350 Cr</div>
  </div>);
};
