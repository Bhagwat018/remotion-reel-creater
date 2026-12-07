import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const OfsHundredCounter: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  return (<div style={{ transform: `scale(${s})`, background: "#FFFFFF", border: "2px solid #FECDD3", borderRadius: 24, padding: "22px 36px", textAlign: "center", boxShadow: "0 14px 32px rgba(15,23,42,0.07)" }}>
    <div style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 22, fontWeight: 700, color: "#64748B" }}>OFFER FOR SALE</div>
    <div style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 56, fontWeight: 900, color: "#E11D48" }}>{Math.round(interpolate(frame, [0, 30], [0, 100], { extrapolateRight: "clamp" }))}% OFS</div>
  </div>);
};
