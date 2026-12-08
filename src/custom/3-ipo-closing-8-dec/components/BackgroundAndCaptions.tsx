import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY_FONT, PALETTE, SAFE } from "../theme";

export interface WordItem {
  word: string;
  start: number;
  end: number;
  startFrame: number;
  endFrame: number;
}

export const AnimatedIvoryBackground: React.FC = () => {
  const frame = useCurrentFrame();
  const drift1X = Math.sin(frame * 0.018) * 60;
  const drift1Y = Math.cos(frame * 0.014) * 50;
  const drift2X = Math.cos(frame * 0.015) * 70;
  const drift2Y = Math.sin(frame * 0.02) * 55;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bg, overflow: "hidden" }}>
      {/* Soft drifting pastel blobs */}
      <div
        style={{
          position: "absolute",
          top: 180 + drift1Y,
          left: -120 + drift1X,
          width: 620,
          height: 620,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(15,118,110,0.12) 0%, rgba(15,118,110,0) 70%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 260 + drift2Y,
          right: -140 + drift2X,
          width: 680,
          height: 680,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(217,119,6,0.12) 0%, rgba(217,119,6,0) 70%)",
        }}
      />
      {/* Subtle architectural dot grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "radial-gradient(rgba(24,24,27,0.08) 1.5px, transparent 1.5px)",
          backgroundSize: "36px 36px",
          opacity: 0.7,
        }}
      />
    </AbsoluteFill>
  );
};

export const KineticCaptions: React.FC<{ words: WordItem[] }> = ({ words }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Group words into chunks of 4
  const chunkSize = 4;
  const activeIdx = words.findIndex((w) => t >= w.start && t <= w.end + 0.15);
  const currentIdx = activeIdx >= 0 ? activeIdx : words.findLastIndex((w) => t >= w.start);
  if (currentIdx < 0) return null;

  const chunkStart = Math.floor(currentIdx / chunkSize) * chunkSize;
  const chunk = words.slice(chunkStart, chunkStart + chunkSize);

  return (
    <div
      style={{
        position: "absolute",
        top: SAFE.captionTop,
        left: SAFE.side,
        right: SAFE.side,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "12px 16px",
        padding: "16px 24px",
        backgroundColor: "rgba(255, 255, 255, 0.92)",
        border: `3px solid ${PALETTE.border}`,
        borderRadius: 24,
        boxShadow: "0 10px 0 rgba(24,24,27,0.12)",
      }}
    >
      {chunk.map((w, i) => {
        const isActive = chunkStart + i === currentIdx;
        const scale = isActive
          ? interpolate(frame, [w.startFrame, w.startFrame + 3], [1, 1.08], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          : 1;
        return (
          <span
            key={`${chunkStart + i}-${w.word}`}
            style={{
              fontFamily: BODY_FONT,
              fontWeight: 700,
              fontSize: 44,
              lineHeight: 1.2,
              color: isActive ? PALETTE.crimson : PALETTE.ink,
              backgroundColor: isActive ? PALETTE.amberLight : "transparent",
              padding: isActive ? "2px 10px" : "2px 4px",
              borderRadius: 10,
              transform: `scale(${scale})`,
              display: "inline-block",
            }}
          >
            {w.word}
          </span>
        );
      })}
    </div>
  );
};
