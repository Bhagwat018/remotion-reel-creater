import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import timelineData from "../../../../reel-work/pre-market-checklist-915/timeline.json";
import { FONT_BODY, PALETTE, SAFE } from "../theme";

interface WordItem {
  word: string;
  start: number;
  end: number;
  startFrame: number;
  endFrame: number;
}

const RAW_WORDS = timelineData as WordItem[];

// Build sentence-clean chunks (max 4 words, flushed on sentence-ending punctuation)
const CHUNKS: { startFrame: number; endFrame: number; items: (WordItem & { idx: number })[] }[] = [];
(() => {
  let buf: (WordItem & { idx: number })[] = [];
  for (let i = 0; i < RAW_WORDS.length; i++) {
    const item = { ...RAW_WORDS[i], idx: i };
    buf.push(item);
    const isSentenceEnd = /[.?!]$/.test(item.word);
    if (buf.length >= 4 || isSentenceEnd || i === RAW_WORDS.length - 1) {
      CHUNKS.push({
        startFrame: buf[0].startFrame,
        endFrame: buf[buf.length - 1].endFrame,
        items: buf,
      });
      buf = [];
    }
  }
})();

export const MorningWordCaptions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lastWordEnd = RAW_WORDS[RAW_WORDS.length - 1]?.endFrame ?? 1284;
  if (frame > lastWordEnd + 2) return null;

  let activeChunkIdx = CHUNKS.findIndex((c) => frame >= c.startFrame && frame <= c.endFrame);
  if (activeChunkIdx < 0) {
    const nextIdx = CHUNKS.findIndex((c) => c.startFrame > frame);
    activeChunkIdx = nextIdx === -1 ? CHUNKS.length - 1 : Math.max(0, nextIdx - 1);
  }
  const chunk = CHUNKS[activeChunkIdx] || CHUNKS[0];

  const pop = spring({
    frame: Math.max(0, frame - chunk.startFrame),
    fps,
    config: { damping: 14, stiffness: 210 },
  });

  return (
    <div
      data-el="MorningWordCaptions"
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
          border: `3px solid ${PALETTE.borderStrong}`,
          boxShadow: "0 12px 28px rgba(20, 27, 45, 0.14)",
          borderRadius: 24,
          padding: "16px 28px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "center",
          gap: "8px 14px",
          maxWidth: 960,
          transform: `scale(${0.95 + pop * 0.05})`,
        }}
      >
        {chunk.items.map((w) => {
          const isCurrent = frame >= w.startFrame && frame <= w.endFrame;
          return (
            <span
              key={w.idx}
              style={{
                fontFamily: FONT_BODY,
                fontSize: 46,
                fontWeight: 700,
                lineHeight: 1.15,
                color: isCurrent ? PALETTE.surface : PALETTE.ink,
                backgroundColor: isCurrent ? PALETTE.tangerine : "transparent",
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
