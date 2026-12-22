import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import timelineData from "../../../../reel-work/dec-7-ipo-reality/timeline.json";
import { FONT_BODY, PALETTE, SAFE } from "../theme";

interface TimelineWord {
  idx: number;
  word: string;
  start: number;
  end: number;
  startFrame: number;
  endFrame: number;
}

const WORDS = timelineData as TimelineWord[];

// Group words into 3-4 word phrase chunks stopping at sentence endings
const PHRASES: { words: TimelineWord[]; startFrame: number; endFrame: number }[] = [];
{
  let cur: TimelineWord[] = [];
  for (let i = 0; i < WORDS.length; i++) {
    cur.push(WORDS[i]);
    const isEnd = /[.!?]$/.test(WORDS[i].word);
    if (cur.length >= 4 || isEnd || i === WORDS.length - 1) {
      PHRASES.push({
        words: cur,
        startFrame: cur[0].startFrame,
        endFrame: i < WORDS.length - 1 ? WORDS[i + 1].startFrame : cur[cur.length - 1].endFrame + 2,
      });
      cur = [];
    }
  }
}

export const MarketWordCaptions: React.FC = () => {
  const frame = useCurrentFrame();
  const lastEnd = PHRASES[PHRASES.length - 1]?.endFrame ?? 1304;
  if (frame > lastEnd) return null;

  const activePhrase = PHRASES.find((p) => frame >= p.startFrame && frame < p.endFrame);
  if (!activePhrase) return null;

  const enterOpacity = interpolate(frame - activePhrase.startFrame, [0, 3], [0.7, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      data-el="MarketWordCaptions"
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
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "center",
          gap: "10px 14px",
          padding: "16px 28px",
          borderRadius: 24,
          backgroundColor: "rgba(255, 255, 255, 0.94)",
          border: `2.5px solid ${PALETTE.borderDark}`,
          boxShadow: "0 10px 28px rgba(18, 23, 42, 0.10)",
          maxWidth: 960,
          opacity: enterOpacity,
        }}
      >
        {activePhrase.words.map((w) => {
          const isActive = frame >= w.startFrame && frame <= w.endFrame + 1;
          const isSpoken = frame > w.endFrame + 1;
          return (
            <span
              key={w.idx}
              style={{
                fontFamily: FONT_BODY,
                fontSize: 46,
                fontWeight: 700,
                lineHeight: 1.18,
                padding: isActive ? "4px 14px" : "4px 6px",
                borderRadius: 12,
                backgroundColor: isActive ? PALETTE.indigo : "transparent",
                color: isActive ? "#FFFFFF" : isSpoken ? PALETTE.ink : PALETTE.inkMuted,
                transform: isActive ? "scale(1.07)" : "scale(1)",
                display: "inline-block",
                fontVariantNumeric: "tabular-nums",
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
