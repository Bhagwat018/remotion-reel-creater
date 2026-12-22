import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { exitFactor, riseIn } from "./anim";
import { REF_CANVAS, REF_COLORS, REF_FONT, resolveRefColor } from "./tokens";

export interface CaptionCardProps {
  text: string;
  tone?: string;
  tilt?: number;
  startSec: number;
  endSec: number;
  y?: number;
}

export const CaptionCard: React.FC<CaptionCardProps> = ({
  text,
  tone = "ink",
  tilt = -1.2,
  startSec,
  endSec,
  y = REF_CANVAS.captionCenterY,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  if (t < startSec || t >= endSec) return null;

  const { y: dy, opacity } = riseIn(frame, fps, startSec, 0.35, 100);
  const ex = exitFactor(frame, fps, endSec, 0.16);
  const wordCount = text.trim().split(/\s+/).filter(Boolean).length;
  const charLen = text.trim().length;
  const fontSize = charLen > 48 ? 58 : wordCount > 7 ? 62 : 67;

  return (
    <div
      style={{
        position: "absolute",
        left: REF_CANVAS.width / 2,
        top: y + dy,
        transform: `translate(-50%, -50%) rotate(${tilt}deg) scale(${0.96 + 0.04 * ex})`,
        opacity: opacity * ex,
        backgroundColor: REF_COLORS.cream,
        borderRadius: 12,
        padding: "28px 52px",
        width: "max-content",
        maxWidth: 900,
        boxShadow: "0 20px 32px rgba(28, 40, 38, 0.24)",
        zIndex: 40,
      }}
    >
      <div
        style={{
          fontFamily: REF_FONT,
          fontWeight: 700,
          fontSize,
          lineHeight: 1.32,
          color: resolveRefColor(tone, REF_COLORS.ink),
          textAlign: "center",
          maxWidth: 790,
          whiteSpace: "pre-line",
        }}
      >
        {text}
      </div>
    </div>
  );
};
