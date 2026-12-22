import React from "react";
import { OffthreadVideo, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { bob, exitFactor, popIn } from "./anim";
import { REF_COLORS, REF_FONT, resolveFracX, resolveFracY } from "./tokens";

export interface SceneVideoProps {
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
  badge?: string;
}

export const SceneVideo: React.FC<SceneVideoProps> = ({
  src,
  x = 0.5,
  y = 0.5,
  width = 360,
  height = 560,
  startSec,
  endSec,
  tilt = -1.5,
  radius = 24,
  fit = "cover",
  shadow = true,
  border,
  zIndex = 18,
  badge,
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
        backgroundColor: "#0a0e16",
        boxShadow: shadow ? "0 22px 44px rgba(10, 14, 22, 0.45)" : "none",
        border: border ?? "5px solid #FAF8F0",
        zIndex,
      }}
    >
      <OffthreadVideo
        src={staticFile(cleanSrc)}
        muted
        style={{
          width: "100%",
          height: "100%",
          objectFit: fit,
        }}
      />
      {badge && (
        <div
          style={{
            position: "absolute",
            top: 14,
            left: 14,
            backgroundColor: REF_COLORS.red,
            color: REF_COLORS.offwhite,
            fontFamily: REF_FONT,
            fontWeight: 800,
            fontSize: 22,
            padding: "6px 14px",
            borderRadius: 10,
            letterSpacing: "0.03em",
            boxShadow: "0 4px 12px rgba(0,0,0,0.35)",
          }}
        >
          {badge}
        </div>
      )}
    </div>
  );
};
