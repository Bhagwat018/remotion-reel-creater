import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";

export interface WordTimestamp {
  word: string;
  startSec: number;
  endSec: number;
}

export const ForgeWordCaptions: React.FC<{ words: WordTimestamp[] }> = ({ words }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  // Group words into chunks of 4
  const chunkSize = 4;
  const activeIdx = words.findIndex((w) => currentSec >= w.startSec && currentSec <= w.endSec + 0.15);
  const effectiveIdx = activeIdx >= 0 ? activeIdx : words.findIndex((w) => w.startSec > currentSec) - 1;
  const safeIdx = Math.max(0, effectiveIdx);
  const chunkStart = Math.floor(safeIdx / chunkSize) * chunkSize;
  const visibleWords = words.slice(chunkStart, chunkStart + chunkSize);

  if (visibleWords.length === 0) return null;

  return (
    <div
      style={{
        position: "absolute",
        bottom: 270,
        left: 64,
        right: 64,
        display: "flex",
        justifyContent: "center",
        flexWrap: "wrap",
        gap: "10px 14px",
        pointerEvents: "none",
      }}
    >
      {visibleWords.map((w, i) => {
        const globalIdx = chunkStart + i;
        const isActive = globalIdx === safeIdx;
        return (
          <span
            key={`${globalIdx}-${w.word}`}
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 900,
              fontSize: 44,
              lineHeight: 1.2,
              color: isActive ? "#FF6B2B" : "#F8FAFC",
              background: isActive ? "rgba(14, 17, 23, 0.9)" : "rgba(14, 17, 23, 0.65)",
              padding: "6px 14px",
              borderRadius: 12,
              textShadow: "0 4px 16px rgba(0,0,0,0.8)",
              transform: isActive ? "scale(1.06)" : "scale(1)",
            }}
          >
            {w.word}
          </span>
        );
      })}
    </div>
  );
};
