import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";

export interface WordTimestamp {
  word: string;
  startSec: number;
  endSec: number;
}

export const ZeptoBoatWordCaptions: React.FC<{ words: WordTimestamp[] }> = ({ words }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  const chunkSize = 3;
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
        bottom: 210,
        left: 40,
        right: 40,
        display: "flex",
        justifyContent: "center",
        flexWrap: "wrap",
        gap: "12px 16px",
        pointerEvents: "none",
        zIndex: 50,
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
              fontSize: 72,
              lineHeight: 1.1,
              color: isActive ? "#FFFFFF" : "#0F172A",
              background: isActive ? "#DB2777" : "rgba(255, 255, 255, 0.96)",
              border: isActive ? "4px solid #9D174D" : "4px solid #FBCFE8",
              padding: "10px 22px",
              borderRadius: 18,
              boxShadow: "0 10px 24px rgba(15, 23, 42, 0.12)",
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
