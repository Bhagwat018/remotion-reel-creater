import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { useAudioData, visualizeAudioWaveform } from "@remotion/media-utils";
import { FONT_BODY, FONT_HEADING, PALETTE, SPRING_POP } from "../theme";
import timelineData from "../../../../reel-work/oyo-prism-ipo/timeline.json";

export const AnimatedLightBg: React.FC<{ accent: string; seed?: number }> = ({ accent, seed = 0 }) => {
  const frame = useCurrentFrame();
  const driftX = Math.sin((frame + seed * 20) * 0.03) * 35;
  const driftY = Math.cos((frame + seed * 15) * 0.025) * 28;
  const rot = (frame * 0.25 + seed * 30) % 360;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgBase, overflow: "hidden" }}>
      {/* Soft top-left radial glow */}
      <div
        style={{
          position: "absolute",
          top: -180 + driftY,
          left: -160 + driftX,
          width: 720,
          height: 720,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accent}22 0%, transparent 70%)`,
        }}
      />
      {/* Soft bottom-right radial glow */}
      <div
        style={{
          position: "absolute",
          bottom: -200 - driftY,
          right: -180 - driftX,
          width: 780,
          height: 780,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${PALETTE.indigo}18 0%, transparent 70%)`,
        }}
      />
      {/* Subtle drifting dot grid */}
      <div
        style={{
          position: "absolute",
          inset: -60,
          backgroundImage: `radial-gradient(${PALETTE.ink}18 2px, transparent 2px)`,
          backgroundSize: "48px 48px",
          transform: `translate(${driftX * 0.4}px, ${driftY * 0.4}px)`,
        }}
      />
      {/* Floating geometric prism motif */}
      <svg
        width="260"
        height="260"
        viewBox="0 0 100 100"
        style={{
          position: "absolute",
          top: 140 + driftY,
          right: -40 + driftX * 0.5,
          opacity: 0.08,
          transform: `rotate(${rot}deg)`,
        }}
      >
        <polygon points="50,5 95,85 5,85" fill={accent} />
      </svg>
    </AbsoluteFill>
  );
};

export const CameraDrift: React.FC<{
  children: React.ReactNode;
  zoomFrom?: number;
  zoomTo?: number;
  panX?: number;
  panY?: number;
}> = ({ children, zoomFrom = 1.0, zoomTo = 1.06, panX = 0, panY = 0 }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = Math.min(1, frame / Math.max(1, durationInFrames));
  const scale = interpolate(progress, [0, 1], [zoomFrom, zoomTo]);
  const tx = interpolate(progress, [0, 1], [0, panX]);
  const ty = interpolate(progress, [0, 1], [0, panY]);

  return (
    <AbsoluteFill style={{ transform: `scale(${scale}) translate(${tx}px, ${ty}px)` }}>
      {children}
    </AbsoluteFill>
  );
};

export const WordSyncPop: React.FC<{
  triggerFrame: number;
  children: React.ReactNode;
  direction?: "up" | "down" | "left" | "right" | "scale";
  idleAmp?: number;
}> = ({ triggerFrame, children, direction = "scale", idleAmp = 8 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - triggerFrame;
  if (local < 0) return null;

  const s = spring({ frame: local, fps, config: SPRING_POP });
  const idleY = Math.sin(local * 0.08) * idleAmp;
  const rot = interpolate(s, [0, 1], [-4, 0]);

  let tx = 0;
  let ty = idleY;
  let sc = interpolate(s, [0, 1], [0.4, 1]);

  if (direction === "left") tx = interpolate(s, [0, 1], [-140, 0]);
  if (direction === "right") tx = interpolate(s, [0, 1], [140, 0]);
  if (direction === "up") ty = interpolate(s, [0, 1], [120, 0]) + idleY;
  if (direction === "down") ty = interpolate(s, [0, 1], [-120, 0]) + idleY;

  return (
    <div
      style={{
        opacity: Math.min(1, s * 1.4),
        transform: `translate(${tx}px, ${ty}px) scale(${sc}) rotate(${rot}deg)`,
      }}
    >
      {children}
    </div>
  );
};

export const VoiceReactiveStrip: React.FC<{ audioSrc: string; accent: string }> = ({ audioSrc, accent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const audioData = useAudioData(audioSrc);

  if (!audioData) return null;
  const waveform = visualizeAudioWaveform({
    fps,
    frame,
    audioData,
    numberOfSamples: 32,
    windowInSeconds: 0.05,
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 42,
        left: 40,
        right: 40,
        height: 36,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
        opacity: 0.55,
      }}
    >
      {waveform.map((v, i) => (
        <div
          key={i}
          style={{
            width: 10,
            height: Math.max(6, Math.min(34, Math.abs(v) * 140)),
            borderRadius: 6,
            backgroundColor: accent,
          }}
        />
      ))}
    </div>
  );
};

export const KineticCaptions: React.FC<{ accent: string }> = ({ accent }) => {
  const frame = useCurrentFrame();
  const activeIdx = timelineData.findIndex((w) => frame >= w.startFrame && frame <= w.endFrame + 2);
  const currentIdx = activeIdx >= 0 ? activeIdx : timelineData.findIndex((w) => w.startFrame > frame) - 1;
  if (currentIdx < 0) return null;

  const chunkStart = Math.floor(currentIdx / 4) * 4;
  const chunk = timelineData.slice(chunkStart, chunkStart + 4);

  return (
    <div
      style={{
        position: "absolute",
        top: 1410,
        left: 40,
        right: 40,
        height: 200,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexWrap: "wrap",
        gap: 16,
        pointerEvents: "none",
      }}
    >
      {chunk.map((w) => {
        const isActive = frame >= w.startFrame && frame <= w.endFrame + 2;
        return (
          <span
            key={w.index}
            style={{
              fontFamily: FONT_HEADING,
              fontSize: 74,
              fontWeight: 900,
              color: isActive ? PALETTE.white : PALETTE.ink,
              backgroundColor: isActive ? accent : "rgba(255,255,255,0.92)",
              padding: "8px 22px",
              borderRadius: 20,
              border: `3px solid ${isActive ? accent : PALETTE.ink}`,
              boxShadow: isActive ? `0 10px 28px ${accent}55` : "0 6px 16px rgba(15,23,42,0.12)",
              transform: isActive ? "scale(1.1)" : "scale(1)",
              lineHeight: 1.15,
            }}
          >
            {w.word}
          </span>
        );
      })}
    </div>
  );
};
