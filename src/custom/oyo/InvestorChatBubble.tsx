import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const InvestorChatBubble: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  return (<div style={{ background: "#FFFFFF", border: "2px solid #E2E8F0", borderRadius: "20px 20px 20px 4px", padding: "14px 24px", fontFamily: "Plus Jakarta Sans, sans-serif", fontWeight: 700, fontSize: 24, color: "#0F172A" }}>"OYO kabhi profit mein nahi aayega!"</div>);
};
