import React from "react";
import { useCurrentFrame } from "remotion";
import { FONT_BODY, LAYOUT, PALETTE } from "../theme";

export interface WordItem {
  index: number;
  word: string;
  start: number;
  end: number;
  startFrame: number;
  endFrame: number;
}

export const WordSyncedCaptions: React.FC<{ words: WordItem[] }> = ({ words }) => {
  const frame = useCurrentFrame();
  const currentTime = frame / LAYOUT.fps;

  // Group words into chunks of 4-5 for clean 1-2 line captions
  const chunkSize = 4;
  let activeChunkIndex = 0;
  for (let i = 0; i < words.length; i++) {
    if (currentTime >= words[i].start) {
      activeChunkIndex = Math.floor(i / chunkSize);
    }
  }

  const startIdx = activeChunkIndex * chunkSize;
  const chunk = words.slice(startIdx, startIdx + chunkSize);

  return (
    <div
      style={{
        position: "absolute",
        top: LAYOUT.captionTop,
        left: LAYOUT.sidePad,
        right: LAYOUT.sidePad,
        height: 180,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 50,
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "10px 14px",
          backgroundColor: "rgba(255, 255, 255, 0.92)",
          padding: "16px 28px",
          borderRadius: 24,
          border: `2px solid ${PALETTE.border}`,
          boxShadow: "0 10px 30px rgba(17, 24, 39, 0.08)",
        }}
      >
        {chunk.map((w) => {
          const isActive = currentTime >= w.start && currentTime <= w.end + 0.12;
          return (
            <span
              key={w.index}
              style={{
                fontFamily: FONT_BODY,
                fontSize: 46,
                fontWeight: 700,
                lineHeight: 1.2,
                color: isActive ? PALETTE.indigo : PALETTE.ink,
                transform: isActive ? "scale(1.08)" : "scale(1)",
                transition: "transform 80ms ease",
                display: "inline-block",
              }}
            >
              {w.word}
            </span>
          );
        })}
      </div>
    </div>
  );
};
