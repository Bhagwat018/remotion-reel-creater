import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const NumberedReasonStack: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  return (<div style={{ background: "#FFFFFF", border: "2px solid #E2E8F0", borderRadius: 18, padding: "14px 26px", fontFamily: "Plus Jakarta Sans, sans-serif", fontWeight: 700, fontSize: 24, color: "#0F172A" }}>1. 100% OFS • 2. Volatility • 3. Valuation</div>);
};
