import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const TimingTagPill: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  return (<div style={{ background: "#E0F2FE", border: "2px solid #0284C7", borderRadius: 14, padding: "8px 20px", fontFamily: "Space Grotesk, sans-serif", fontWeight: 800, fontSize: 24, color: "#075985" }}>Timing &gt; Hype</div>);
};
