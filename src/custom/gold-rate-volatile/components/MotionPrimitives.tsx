import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { THEME } from "../theme";
import { TIMELINE } from "../timelineData";

export const BullionCanvasBg: React.FC<{ accent?: string; shotIndex?: number }> = ({
  accent = THEME.amber,
  shotIndex = 0,
}) => {
  const frame = useCurrentFrame();
  const driftX = Math.sin((frame + shotIndex * 19) * 0.03) * 45;
  const driftY = Math.cos((frame + shotIndex * 13) * 0.025) * 40;
  const rot = (frame * 0.15 + shotIndex * 25) % 360;

  return (
    <AbsoluteFill style={{ backgroundColor: THEME.bgBase, overflow: "hidden" }}>
      {/* Soft pastel drifting blobs */}
      <div
        style={{
          position: "absolute",
          top: -140 + driftY,
          left: -120 + driftX,
          width: 720,
          height: 720,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accent}26 0%, transparent 70%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -180 - driftY,
          right: -140 - driftX,
          width: 820,
          height: 820,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${THEME.teal}1F 0%, transparent 70%)`,
        }}
      />
      {/* Subtle architectural dot grid */}
      <svg width="1080" height="1920" style={{ position: "absolute", inset: 0, opacity: 0.14 }}>
        <defs>
          <pattern id={`grid-${shotIndex}`} width="48" height="48" patternUnits="userSpaceOnUse">
            <circle cx="24" cy="24" r="2.2" fill={THEME.ink} />
          </pattern>
        </defs>
        <rect width="1080" height="1920" fill={`url(#grid-${shotIndex})`} />
      </svg>
      {/* Floating octagonal bullion watermark */}
      <svg
        width="360"
        height="360"
        viewBox="0 0 100 100"
        style={{
          position: "absolute",
          top: 120 + driftY * 0.5,
          right: -70 + driftX * 0.4,
          opacity: 0.07,
          transform: `rotate(${rot}deg)`,
        }}
      >
        <polygon points="30,5 70,5 95,30 95,70 70,95 30,95 5,70 5,30" fill="none" stroke={accent} strokeWidth="4" />
      </svg>
    </AbsoluteFill>
  );
};

export const WordSyncPop: React.FC<{
  triggerFrame: number;
  direction?: "up" | "down" | "left" | "right" | "scale";
  idle?: "float" | "pulse" | "wiggle";
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ triggerFrame, direction = "scale", idle = "float", children, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < triggerFrame) {
    return null;
  }

  const localFrame = frame - triggerFrame;
  const spr = spring({ frame: localFrame, fps, config: { damping: 12, stiffness: 180, mass: 0.8 } });

  const tx =
    direction === "left" ? interpolate(spr, [0, 1], [-120, 0]) : direction === "right" ? interpolate(spr, [0, 1], [120, 0]) : 0;
  const ty =
    direction === "up" ? interpolate(spr, [0, 1], [90, 0]) : direction === "down" ? interpolate(spr, [0, 1], [-90, 0]) : 0;
  const sc =
    triggerFrame === 0
      ? interpolate(spr, [0, 1], [0.92, 1])
      : direction === "scale"
      ? interpolate(spr, [0, 1], [0.4, 1])
      : interpolate(spr, [0, 1], [0.85, 1]);

  const idleY = idle === "float" ? Math.sin(localFrame * 0.12) * 8 : 0;
  const idleScale = idle === "pulse" ? 1 + Math.sin(localFrame * 0.18) * 0.03 : 1;
  const idleRot = idle === "wiggle" ? Math.sin(localFrame * 0.22) * 2.5 : 0;

  return (
    <div
      style={{
        transform: `translate(${tx}px, ${ty + idleY}px) scale(${sc * idleScale}) rotate(${idleRot}deg)`,
        opacity: triggerFrame === 0 ? 1 : interpolate(spr, [0, 0.3], [0, 1], { extrapolateRight: "clamp" }),
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const KineticCaptions: React.FC = () => {
  const frame = useCurrentFrame();
  const currentIdx = TIMELINE.findIndex((w) => frame >= w.startFrame && frame <= w.endFrame);
  const activeIdx = currentIdx !== -1 ? currentIdx : TIMELINE.findIndex((w) => w.startFrame > frame) - 1;
  if (activeIdx < 0) return null;

  const chunkStart = Math.floor(activeIdx / 4) * 4;
  const chunk = TIMELINE.slice(chunkStart, chunkStart + 4);

  return (
    <div
      style={{
        position: "absolute",
        top: 1410,
        left: 40,
        right: 40,
        height: 200,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        alignItems: "center",
        gap: "14px 18px",
        zIndex: 50,
        pointerEvents: "none",
      }}
    >
      {chunk.map((w) => {
        const isActive = w.index === activeIdx;
        return (
          <span
            key={w.index}
            style={{
              fontFamily: THEME.fontBody,
              fontSize: isActive ? 48 : 44,
              fontWeight: 700,
              color: isActive ? "#FFFFFF" : THEME.ink,
              backgroundColor: isActive ? THEME.amber : "rgba(255,255,255,0.92)",
              padding: isActive ? "8px 22px" : "6px 14px",
              borderRadius: 18,
              border: `3px solid ${THEME.ink}`,
              boxShadow: isActive ? "0 10px 24px rgba(217,119,6,0.35)" : "0 4px 12px rgba(0,0,0,0.08)",
              transform: isActive ? "scale(1.06)" : "scale(1)",
              lineHeight: 1.1,
            }}
          >
            {w.word}
          </span>
        );
      })}
    </div>
  );
};
