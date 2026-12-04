import React from "react";
import { Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { bob, exitFactor, popIn } from "./anim";
import { REF_COLORS, resolveFracX, resolveFracY } from "./tokens";

export interface SceneImageProps {
  src: string;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  startSec: number;
  endSec: number;
  tilt?: number;
  radius?: number;
  fit?: "contain" | "cover";
  shadow?: boolean;
  border?: string;
  zIndex?: number;
}

export const SceneImage: React.FC<SceneImageProps> = ({
  src,
  x = 0.5,
  y = 0.36,
  width = 400,
  height = 280,
  startSec,
  endSec,
  tilt = 0,
  radius = 22,
  fit = "cover",
  shadow = true,
  border,
  zIndex = 16,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  if (t < startSec || t >= endSec) return null;

  const { scale, opacity } = popIn(frame, fps, startSec, 0.42);
  const ex = exitFactor(frame, fps, endSec, 0.16);
  const dy = bob(frame, fps, startSec, 4);

  const cleanSrc = src.replace(/^\/?public\//, "").replace(/^\//, "");

  return (
    <div
      style={{
        position: "absolute",
        left: resolveFracX(x),
        top: resolveFracY(y) + dy,
        width,
        height,
        transform: `translate(-50%, -50%) rotate(${tilt}deg) scale(${scale * Math.max(ex, 0.01)})`,
        opacity: opacity * ex,
        borderRadius: radius,
        overflow: "hidden",
        backgroundColor: REF_COLORS.chartcard,
        boxShadow: shadow ? "0 20px 36px rgba(28, 40, 38, 0.24)" : "none",
        border: border ?? "4px solid rgba(255,255,255,0.65)",
        zIndex,
      }}
    >
      <Img
        src={staticFile(cleanSrc)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: fit,
        }}
      />
    </div>
  );
};
