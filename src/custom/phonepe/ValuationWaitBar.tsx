import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const ValuationWaitBar: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  return (<div style={{ width: 660, background: "#E2E8F0", height: 18, borderRadius: 999, overflow: "hidden" }}><div style={{ width: `${interpolate(frame, [0, 40], [20, 82], { extrapolateRight: "clamp" })}%`, height: "100%", background: "#0284C7", borderRadius: 999 }} /></div>);
};
