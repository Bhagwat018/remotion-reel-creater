import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import timelineData from "../../../../reel-work/rbi-scam-refund-2027/timeline.json";
import { FONT_BODY, PALETTE, SAFE, TYPE_SCALE } from "../theme";

type TimelineWord = {
  idx: number;
  word: string;
  start: number;
  end: number;
  startFrame: number;
  endFrame: number;
};

const WORDS = timelineData as TimelineWord[];
const CHUNK_SIZE = 3;

export const DmSansWordCaptions: React.FC = () => {
  const frame = useCurrentFrame();
  // Hide captions cleanly at f >= 1262 so EndDisclaimerFooter owns the bottom slot with zero collision
  if (frame >= 1262) return null;

  const activeIdx = WORDS.findIndex((w) => frame >= w.startFrame && frame <= w.endFrame + 2);
  let displayIdx = activeIdx;
  if (displayIdx < 0) {
    for (let i = WORDS.length - 1; i >= 0; i--) {
      if (frame >= WORDS[i].startFrame) {
        displayIdx = i;
        break;
      }
    }
  }
  if (displayIdx < 0) displayIdx = 0;

  // Keep sentence breaks clean inside each 3-word chunk
  const chunkStart = Math.floor(displayIdx / CHUNK_SIZE) * CHUNK_SIZE;
  const chunk = WORDS.slice(chunkStart, Math.min(WORDS.length, chunkStart + CHUNK_SIZE));

  return (
    <div
      data-el="DmSansWordCaptions"
      data-role="captions"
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
          gap: 14,
          backgroundColor: "rgba(255, 255, 255, 0.94)",
          border: `3px solid ${PALETTE.borderDark}`,
          borderRadius: 24,
          padding: "20px 36px",
          boxShadow: `0 8px 24px rgba(13, 27, 42, 0.12)`,
        }}
      >
        {chunk.map((w) => {
          const isActive = w.idx === displayIdx;
          const sc = isActive
            ? interpolate(
                frame - w.startFrame,
                [0, 3, 8],
                [1.0, 1.09, 1.06],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
              )
            : 1.0;

          return (
            <span
              key={w.idx}
              style={{
                fontFamily: FONT_BODY,
                fontSize: TYPE_SCALE.captionBase,
                fontWeight: 700,
                lineHeight: 1.2,
                letterSpacing: TYPE_SCALE.tracking,
                fontVariantNumeric: "tabular-nums",
                color: isActive ? PALETTE.cardBg : PALETTE.ink,
                backgroundColor: isActive ? PALETTE.cerulean : "transparent",
                padding: isActive ? "6px 16px" : "6px 6px",
                borderRadius: 14,
                transform: `scale(${sc})`,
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
