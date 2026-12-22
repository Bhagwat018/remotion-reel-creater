import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import timelineData from "../../../../reel-work/rbi-plastic-notes-2027/timeline.json";
import { FONT_BODY, PALETTE, SAFE } from "../theme";

interface WordTiming {
  index: number;
  word: string;
  startFrame: number;
  endFrame: number;
}

const WORDS = timelineData as WordTiming[];

export const HinglishKineticCaptions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lastWordEnd = WORDS[WORDS.length - 1]?.endFrame ?? 1206;
  if (frame > lastWordEnd + 2) return null;

  const activeIdx = WORDS.findIndex((w) => frame >= w.startFrame && frame <= w.endFrame);
  let curIdx = activeIdx;
  if (curIdx < 0) {
    const nextIdx = WORDS.findIndex((w) => w.startFrame > frame);
    curIdx = nextIdx === -1 ? WORDS.length - 1 : Math.max(0, nextIdx - 1);
  }

  const chunkStart = Math.floor(curIdx / 4) * 4;
  const chunk = WORDS.slice(chunkStart, chunkStart + 4);
  const chunkFirstFrame = chunk[0]?.startFrame ?? 0;

  const pop = spring({
    frame: Math.max(0, frame - chunkFirstFrame),
    fps,
    config: { damping: 14, stiffness: 210 },
  });

  return (
    <div
      data-el="HinglishKineticCaptions"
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
          backgroundColor: PALETTE.card,
          border: `3.5px solid ${PALETTE.darkBorder}`,
          boxShadow: "0 10px 26px rgba(20, 24, 32, 0.14)",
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
                color: isCurrent ? PALETTE.card : PALETTE.ink,
                backgroundColor: isCurrent ? PALETTE.sapphire : "transparent",
                padding: isCurrent ? "4px 14px" : "4px 6px",
                borderRadius: 12,
                transform: isCurrent ? "scale(1.07)" : "scale(1)",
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
