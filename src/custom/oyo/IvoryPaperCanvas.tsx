import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const IvoryPaperCanvas: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  return (<div style={{ position: "absolute", inset: 0, background: "linear-gradient(160deg, #FAF8F2 0%, #F1F5F2 55%, #FDF6EC 100%)" }}>{children}</div>);
};
