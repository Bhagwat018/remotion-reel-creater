import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import timelineData from "../../../../reel-work/fibe-ipo/timeline.json";
import { FONT_BODY, PALETTE, SAFE } from "../theme";

export interface TimelineWord {
  index: number;
  word: string;
  start: number;
  end: number;
  startFrame: number;
  endFrame: number;
}

const WORDS: TimelineWord[] = timelineData as TimelineWord[];

/**
 * Groups timeline words into crisp 3-word lines (up to 4 short words) and highlights
 * the active spoken word inside the dedicated caption zone (y = 1410..1620).
 * Automatically clears after f1338 so FinalDisclaimerFooter renders in its own window.
 */
function buildPhrases(words: TimelineWord[]): TimelineWord[][] {
  const chunks: TimelineWord[][] = [];
  let buf: TimelineWord[] = [];
  for (const w of words) {
    buf.push(w);
    const endsSentence = /[?!.]$/.test(w.word);
    const charLen = buf.map((b) => b.word).join(" ").length;
    if (endsSentence || buf.length >= 4 || charLen >= 22) {
      chunks.push(buf);
      buf = [];
    }
  }
  if (buf.length > 0) chunks.push(buf);
  return chunks;
}

const PHRASES = buildPhrases(WORDS);

export const HinglishCaptions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Dedicated disclaimer window at f1339..f1365
  if (frame >= 1339) return null;

  const activePhrase = PHRASES.find((grp) => {
    const start = grp[0].start - 0.06;
    const end = grp[grp.length - 1].end + 0.14;
    return t >= start && t <= end;
  });

  if (!activePhrase) return null;

  return (
    <div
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
          backgroundColor: "rgba(255, 255, 255, 0.96)",
          border: `4px solid ${PALETTE.borderInk}`,
          borderRadius: 28,
          padding: "22px 34px",
          boxShadow: "0 14px 30px rgba(18, 24, 41, 0.12)",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          gap: "10px 14px",
          maxWidth: 960,
        }}
      >
        {activePhrase.map((w) => {
          const isCurrent = t >= w.start - 0.03 && t <= w.end + 0.05;
          const isSpoken = t > w.end + 0.05;
          return (
            <span
              key={w.index}
              style={{
                fontFamily: FONT_BODY,
                fontSize: 46,
                fontWeight: 700,
                lineHeight: 1.2,
                padding: isCurrent ? "4px 14px" : "4px 6px",
                borderRadius: 14,
                backgroundColor: isCurrent ? PALETTE.royal : "transparent",
                color: isCurrent ? PALETTE.surface : isSpoken ? PALETTE.ink : PALETTE.muted,
                transform: isCurrent ? "scale(1.08)" : "scale(1)",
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
