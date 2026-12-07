import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const PauseMarqueeStrip: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  return (<div style={{ width: "100%", background: "#EDE9FE", borderTop: "2px solid #C4B5FD", borderBottom: "2px solid #C4B5FD", padding: "10px 0", fontFamily: "Plus Jakarta Sans, sans-serif", fontWeight: 800, fontSize: 22, color: "#5B21B6", textAlign: "center" }}>SEBI APPROVED • 100% OFS • LAUNCH PAUSED</div>);
};
