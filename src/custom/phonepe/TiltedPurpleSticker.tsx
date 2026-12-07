import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const TiltedPurpleSticker: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  return (<div style={{ transform: `scale(${s}) rotate(-3deg)`, background: "#EDE9FE", border: "2px solid #6D28D9", borderRadius: 14, padding: "10px 24px", fontFamily: "Space Grotesk, sans-serif", fontWeight: 800, fontSize: 26, color: "#5B21B6" }}>UPI GIANT ALERT</div>);
};
