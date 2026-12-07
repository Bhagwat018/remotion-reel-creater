import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const VolatilitySliderBox: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  return (<div style={{ width: 660, background: "#FFFFFF", border: "2px solid #E2E8F0", borderRadius: 20, padding: 18, fontFamily: "Space Grotesk, sans-serif", fontWeight: 800, fontSize: 24, color: "#0F172A", textAlign: "center" }}>Market Volatility: HIGH</div>);
};
