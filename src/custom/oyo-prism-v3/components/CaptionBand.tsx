import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY_FONT, PALETTE } from "../tokens";
import captionsData from "../../../../reel-work/oyo-prism-ipo/captions.json";

interface CaptionWord {
  word: string;
  startFrame: number;
  endFrame: number;
}

interface CaptionChunk {
  text: string;
  startFrame: number;
  endFrame: number;
  words: CaptionWord[];
}

const chunks = captionsData as CaptionChunk[];

export const CaptionBand: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const active = chunks.find((c) => frame >= c.startFrame && frame <= c.endFrame);
  if (!active) return null;

  const enter = spring({
    frame: frame - active.startFrame,
    fps,
    config: { damping: 14, stiffness: 180 },
  });

  return (
    <div
      data-el="CaptionBand"
      data-role="caption"
      style={{
        position: "absolute",
        left: 72,
        top: 1350,
        width: 868,
        height: 220,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
        transform: `scale(${0.92 + enter * 0.08})`,
        opacity: enter,
      }}
    >
      <div
        data-el="CaptionPill"
        data-role="caption"
        style={{
          backgroundColor: PALETTE.cream,
          border: `5px solid ${PALETTE.ink}`,
          borderRadius: 28,
          boxShadow: `8px 8px 0px ${PALETTE.ink}`,
          padding: "18px 34px",
          maxWidth: 840,
          textAlign: "center",
          fontFamily: BODY_FONT,
          fontWeight: 800,
          fontSize: 82,
          lineHeight: 1.12,
          color: PALETTE.ink,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "10px 18px",
        }}
      >
        {active.words.map((w, idx) => {
          const isCurrent = frame >= w.startFrame && frame <= w.endFrame;
          const isHighlight = isCurrent;
          return (
            <span
              key={idx}
              style={{
                color: isHighlight ? PALETTE.crimson : PALETTE.ink,
                transform: isHighlight ? "scale(1.1)" : "scale(1)",
                display: "inline-block",
                marginRight: idx < active.words.length - 1 ? 16 : 0,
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
