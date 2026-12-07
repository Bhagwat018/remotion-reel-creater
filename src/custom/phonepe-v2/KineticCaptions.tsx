import React from "react";
import { useCurrentFrame } from "remotion";
import { FONTS, PALETTE } from "./theme";
import timeline from "../../../reel-work/phonepe-ipo-pause/timeline.json";

export const KineticCaptions: React.FC = () => {
  const frame = useCurrentFrame();

  // Group words into chunks of 3-4 words for crisp readability
  const chunkSize = 3;
  let activeIndex = timeline.findIndex((w) => frame >= w.startFrame && frame <= w.endFrame);
  if (activeIndex === -1) {
    // Find closest previous word if in a pause
    for (let i = timeline.length - 1; i >= 0; i--) {
      if (frame >= timeline[i].startFrame) {
        activeIndex = i;
        break;
      }
    }
  }
  if (activeIndex === -1 || frame > timeline[timeline.length - 1].endFrame + 15) {
    return null;
  }

  const chunkStart = Math.floor(activeIndex / chunkSize) * chunkSize;
  const chunk = timeline.slice(chunkStart, chunkStart + chunkSize);

  return (
    <div
      style={{
        position: "absolute",
        left: 40,
        right: 40,
        top: 1450,
        height: 150,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: 18,
        flexWrap: "wrap",
        pointerEvents: "none",
        zIndex: 50,
      }}
    >
      {chunk.map((w) => {
        const isActive = frame >= w.startFrame && frame <= w.endFrame;
        return (
          <span
            key={w.index}
            style={{
              fontFamily: FONTS.heading,
              fontSize: 74,
              fontWeight: 900,
              lineHeight: 1.05,
              padding: "8px 20px",
              borderRadius: 18,
              color: isActive ? "#FFFFFF" : PALETTE.ink,
              backgroundColor: isActive ? PALETTE.indigo : "rgba(255,255,255,0.88)",
              border: `3px solid ${isActive ? PALETTE.indigo : PALETTE.ink}`,
              boxShadow: isActive
                ? "0 10px 28px rgba(55, 48, 163, 0.35)"
                : "0 6px 16px rgba(15, 23, 42, 0.12)",
              transform: `scale(${isActive ? 1.08 : 0.96})`,
              transition: "transform 0.08s ease",
            }}
          >
            {w.word}
          </span>
        );
      })}
    </div>
  );
};
