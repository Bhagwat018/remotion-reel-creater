import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import timelineData from "../../../../reel-work/delimitation-bill-2026/timeline.json";
import { FONT_BODY, PALETTE, SAFE } from "../theme";

interface WordItem {
  index: number;
  word: string;
  startFrame: number;
  endFrame: number;
}

const WORDS = timelineData as WordItem[];

export const HinglishWordCaptions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Keep final tail frames (> 1271) free of captions so DisclaimerSourceFooter sits in its own clean window
  const lastWordEnd = WORDS[WORDS.length - 1]?.endFrame ?? 1269;
  if (frame > lastWordEnd + 2) return null;

  const activeIdx = WORDS.findIndex((w) => frame >= w.startFrame && frame <= w.endFrame);
  let currentIdx = activeIdx;
  if (currentIdx < 0) {
    const nextIdx = WORDS.findIndex((w) => w.startFrame > frame);
    currentIdx = nextIdx === -1 ? WORDS.length - 1 : Math.max(0, nextIdx - 1);
  }

  const chunkStart = Math.floor(currentIdx / 4) * 4;
  const chunk = WORDS.slice(chunkStart, chunkStart + 4);
  const chunkFirstFrame = chunk[0]?.startFrame ?? 0;

  const pop = spring({
    frame: Math.max(0, frame - chunkFirstFrame),
    fps,
    config: { damping: 14, stiffness: 200 },
  });

  return (
    <div
      data-el="HinglishWordCaptions"
      data-role="caption"
      style={{
        position: "absolute",
        top: SAFE.captionTop,
        left: SAFE.left,
        right: SAFE.right,
        height: SAFE.captionBottom - SAFE.captionTop,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: PALETTE.surface,
          border: `3px solid ${PALETTE.borderDark}`,
          boxShadow: `0 10px 28px rgba(17, 34, 27, 0.12)`,
          borderRadius: 24,
          padding: "18px 28px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "center",
          gap: "8px 14px",
          maxWidth: 960,
          transform: `scale(${0.95 + pop * 0.05})`,
        }}
      >
        {chunk.map((w) => {
          const isCurrent = frame >= w.startFrame && frame <= w.endFrame;
          return (
            <span
              key={w.index}
              style={{
                fontFamily: FONT_BODY,
                fontSize: 46,
                fontWeight: 700,
                lineHeight: 1.15,
                color: isCurrent ? PALETTE.surface : PALETTE.ink,
                backgroundColor: isCurrent ? PALETTE.terracotta : "transparent",
                padding: isCurrent ? "4px 14px" : "4px 6px",
                borderRadius: 12,
                transform: isCurrent ? "scale(1.08)" : "scale(1)",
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
