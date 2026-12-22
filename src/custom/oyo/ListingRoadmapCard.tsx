import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const ListingRoadmapCard: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  return (<div style={{ background: "#FEF3C7", borderRadius: 16, padding: "12px 24px", fontFamily: "Space Grotesk, sans-serif", fontWeight: 800, fontSize: 24, color: "#92400E" }}>Next: Listing Day Test</div>);
};
