import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import timelineData from "../../../../reel-work/swp-vs-sip-salary/timeline.json";
import { FONT_BODY, PALETTE, SAFE, TYPE_CEILING } from "../theme";

interface TimelineWord {
  index: number;
  word: string;
  start: number;
  end: number;
  startFrame: number;
  endFrame: number;
}

const WORDS = timelineData as TimelineWord[];

// Group words into crisp 2-4 word caption phrases aligned to sentence endings & pauses
function buildGroups(words: TimelineWord[]): TimelineWord[][] {
  const groups: TimelineWord[][] = [];
  let buf: TimelineWord[] = [];
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    buf.push(w);
    const next = words[i + 1];
    const gapNext = next ? next.start - w.end : 1;
    const endsSent = /[.!?]$/.test(w.word);
    if (buf.length >= 3 || endsSent || gapNext >= 0.24) {
      groups.push(buf);
      buf = [];
    }
  }
  if (buf.length > 0) groups.push(buf);
  return groups;
}

const CAPTION_GROUPS = buildGroups(WORDS);

export const KineticCaptionStrip: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Dedicated post-voice tail (after 47.92s): hide captions so footer stands alone cleanly
  if (t > 47.92) return null;

  const activeGroup =
    CAPTION_GROUPS.find((g) => {
      const start = g[0].start - 0.04;
      const end = g[g.length - 1].end + 0.14;
      return t >= start && t <= end;
    }) || null;

  if (!activeGroup) return null;

  const groupStartFrame = Math.max(0, activeGroup[0].startFrame - 1);
  const pop = spring({
    frame: Math.max(0, frame - groupStartFrame),
    fps,
    config: { damping: 14, stiffness: 220 },
  });
  const translateY = interpolate(pop, [0, 1], [10, 0]);

  return (
    <div
      style={{
        position: "absolute",
        top: SAFE.captionTop,
        left: SAFE.left,
        width: SAFE.contentWidth,
        height: SAFE.captionBottom - SAFE.captionTop,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "inline-flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "center",
          gap: "12px 14px",
          padding: "18px 34px",
          borderRadius: 28,
          backgroundColor: "rgba(250, 251, 255, 0.94)",
          border: `3px solid ${PALETTE.border}`,
          boxShadow: "0 14px 34px rgba(27, 28, 48, 0.10)",
          transform: `translateY(${translateY}px)`,
        }}
      >
        {activeGroup.map((w) => {
          const isActive = t >= w.start - 0.03 && t <= w.end + 0.05;
          const isPast = t > w.end + 0.05;
          const wordScale = isActive ? 1.08 : 1.0;

          return (
            <span
              key={w.index}
              style={{
                fontFamily: FONT_BODY,
                fontWeight: 700,
                fontSize: TYPE_CEILING.captionSize,
                lineHeight: 1.15,
                letterSpacing: "0.005em",
                padding: isActive ? "6px 16px" : "6px 4px",
                borderRadius: 16,
                backgroundColor: isActive ? PALETTE.ultramarine : "transparent",
                color: isActive
                  ? "#FFFFFF"
                  : isPast
                    ? PALETTE.ink
                    : PALETTE.inkMuted,
                transform: `scale(${wordScale})`,
                transition: "transform 80ms ease",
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
