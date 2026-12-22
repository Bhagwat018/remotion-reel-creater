import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const FintechShareCard: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  return (<div style={{ background: "#FFFFFF", border: "2px solid #6D28D9", borderRadius: 22, padding: "22px 32px", textAlign: "center" }}><div style={{ fontFamily: "Space Grotesk, sans-serif", fontWeight: 900, fontSize: 32, color: "#0F172A" }}>Apne FinTech dost ko share karo!</div><div style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontWeight: 700, fontSize: 24, color: "#6D28D9", marginTop: 8 }}>Har IPO mein jaldi nahi karni chahiye 👇</div></div>);
};
