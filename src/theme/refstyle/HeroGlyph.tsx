import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { bob, exitFactor, popIn } from "./anim";
import { REF_CANVAS, REF_COLORS, REF_FONT, resolveFracX, resolveFracY, resolveRefColor } from "./tokens";

export interface HeroGlyphProps {
  glyph?: string;
  text?: string;
  color?: string;
  x?: number;
  y?: number;
  startSec: number;
  endSec: number;
  size?: number;
}

export const HeroGlyph: React.FC<HeroGlyphProps> = ({
  glyph,
  text,
  color = "navy",
  x = 0.5,
  y = 0.34,
  startSec,
  endSec,
  size = 580,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  if (t < startSec || t >= endSec) return null;

  const label = glyph ?? text ?? "?";
  const fitted = Math.min(size, Math.floor(940 / (Math.max(label.length, 1) * 0.62)));
  const { scale, opacity } = popIn(frame, fps, startSec, 0.42);
  const ex = exitFactor(frame, fps, endSec, 0.16);
  const dy = bob(frame, fps, startSec, 7);

  return (
    <div
      style={{
        position: "absolute",
        left: x <= 1.05 ? x * REF_CANVAS.width : resolveFracX(x),
        top: resolveFracY(y) + dy,
        transform: `translate(-50%, -50%) scale(${scale * Math.max(ex, 0.01)})`,
        opacity: opacity * ex,
        fontFamily: REF_FONT,
        fontWeight: 800,
        fontSize: fitted,
        lineHeight: 0.9,
        color: resolveRefColor(color, REF_COLORS.navy),
        textShadow: "0 24px 36px rgba(28, 40, 38, 0.20)",
        userSelect: "none",
        zIndex: 18,
      }}
    >
      {label}
    </div>
  );
};
