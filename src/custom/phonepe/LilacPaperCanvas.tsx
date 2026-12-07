import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const LilacPaperCanvas: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  return (<div style={{ position: "absolute", inset: 0, background: "linear-gradient(160deg, #F8F7FF 0%, #EEF2FF 55%, #FFF1F2 100%)" }}>{children}</div>);
};
