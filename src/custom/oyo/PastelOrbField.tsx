import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const PastelOrbField: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  return (<div style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: 0.45 }}>
    <div style={{ position: "absolute", top: 120, left: -80, width: 360, height: 360, borderRadius: "50%", background: "#D1FAE5", filter: "blur(60px)", transform: `scale(${0.95 + Math.sin(frame * 0.05) * 0.08})` }} />
    <div style={{ position: "absolute", bottom: 260, right: -60, width: 320, height: 320, borderRadius: "50%", background: "#FEF3C7", filter: "blur(60px)", transform: `scale(${0.95 + Math.cos(frame * 0.05) * 0.08})` }} />
  </div>);
};
