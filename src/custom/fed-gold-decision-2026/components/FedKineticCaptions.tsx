import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import timelineData from "../../../../reel-work/fed-gold-decision-2026/timeline.json";
import { CANVAS_SAFE, FED_PALETTE, FONT_BODY } from "../theme";

interface WordItem {
  index: number;
  word: string;
  startFrame: number;
  endFrame: number;
}

const WORDS = timelineData as WordItem[];

export const FedKineticCaptions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lastWordEnd = WORDS[WORDS.length - 1]?.endFrame ?? 1212;
  // Clear captions cleanly at f1214 so DisclaimerTailFooter gets its own clean window
  if (frame > lastWordEnd + 1) return null;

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
    config: { damping: 14, stiffness: 205 },
  });

  return (
    <div
      data-el="FedKineticCaptions"
      data-role="caption"
      style={{
        position: "absolute",
        top: CANVAS_SAFE.captionTop,
        left: CANVAS_SAFE.sidePad,
        right: CANVAS_SAFE.sidePad,
        height: CANVAS_SAFE.captionBottom - CANVAS_SAFE.captionTop,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: FED_PALETTE.cardWhite,
          border: `3.5px solid ${FED_PALETTE.lineBold}`,
          boxShadow: "0 10px 26px rgba(12, 25, 44, 0.14)",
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
                color: isCurrent ? FED_PALETTE.cardWhite : FED_PALETTE.inkDeep,
                backgroundColor: isCurrent ? FED_PALETTE.cobalt : "transparent",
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
