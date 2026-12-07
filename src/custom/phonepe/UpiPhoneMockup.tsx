import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const UpiPhoneMockup: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  return (<div style={{ background: "#FFFFFF", border: "3px solid #6D28D9", borderRadius: 28, padding: "20px 32px", boxShadow: "0 16px 36px rgba(109,40,217,0.12)" }}><div style={{ fontFamily: "Space Grotesk, sans-serif", fontWeight: 900, fontSize: 28, color: "#6D28D9" }}>PhonePe UPI</div><div style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 22, color: "#E11D48", fontWeight: 700 }}>IPO Status: Paused ⏸️</div></div>);
};
