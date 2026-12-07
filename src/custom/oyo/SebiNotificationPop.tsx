import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const SebiNotificationPop: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  return (<div style={{ transform: `scale(${s})`, background: "#FFFFFF", border: "2px solid #059669", borderRadius: 18, padding: "14px 26px", fontFamily: "Plus Jakarta Sans, sans-serif", fontWeight: 800, fontSize: 24, color: "#0F172A" }}>🔔 SEBI Approval Received!</div>);
};
