import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const FloatingRoomKeyMotif: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  return (<div style={{ position: "absolute", top: 170, right: 64, transform: `translateY(${Math.sin(frame * 0.08) * 8}px) rotate(-8deg)`, background: "#FFFFFF", border: "2px solid #E2E8F0", borderRadius: 16, padding: "10px 18px", fontFamily: "Plus Jakarta Sans, sans-serif", fontWeight: 800, fontSize: 20, color: "#059669", boxShadow: "0 8px 20px rgba(15,23,42,0.06)" }}>🔑 PRISM / OYO</div>);
};
