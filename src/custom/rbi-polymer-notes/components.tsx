import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { useAudioData, visualizeAudioWaveform } from "@remotion/media-utils";

export const PALETTE = {
  base: "#F7F5EE",
  surface: "#FFFFFF",
  surfaceAlt: "#EFECE3",
  ink: "#0F172A",
  muted: "#475569",
  teal: "#0D9488",
  tealLight: "#CCFBF1",
  coral: "#E11D48",
  coralLight: "#FFE4E6",
  amber: "#D97706",
  amberLight: "#FEF3C7",
  indigo: "#4F46E5",
  border: "#CBD5E1",
};

export const FONTS = {
  heading: "'Outfit', sans-serif",
  body: "'Manrope', sans-serif",
};

export const usePop = (triggerFrame: number, delay = 0) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = frame - (triggerFrame + delay);
  const s = spring({ frame: Math.max(0, f), fps, config: { damping: 12, stiffness: 160, mass: 0.7 } });
  const visible = f >= 0;
  return { scale: visible ? s : 0, opacity: visible ? Math.min(1, s * 1.4) : 0, f };
};

export const useCountUp = (triggerFrame: number, target: number, durFrames = 24) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [triggerFrame, triggerFrame + durFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const eased = 1 - Math.pow(1 - p, 3);
  return Math.round(eased * target);
};

export const AnimatedPaperBg: React.FC<{ accent?: string }> = ({ accent = PALETTE.teal }) => {
  const frame = useCurrentFrame();
  const x1 = Math.sin(frame * 0.025) * 45;
  const y1 = Math.cos(frame * 0.02) * 35;
  const x2 = Math.cos(frame * 0.022) * 50;
  const y2 = Math.sin(frame * 0.018) * 40;
  return (
    <div style={{ position: "absolute", inset: 0, background: PALETTE.base, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          top: 220 + y1,
          left: -120 + x1,
          width: 620,
          height: 620,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accent}22 0%, transparent 70%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 180 + y2,
          right: -100 + x2,
          width: 680,
          height: 680,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${PALETTE.amber}1F 0%, transparent 70%)`,
        }}
      />
    </div>
  );
};

export const FloatingGridDots: React.FC = () => {
  const frame = useCurrentFrame();
  const dy = (frame * 0.6) % 48;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 0.18, pointerEvents: "none" }}>
      <defs>
        <pattern id="dots" width="48" height="48" patternUnits="userSpaceOnUse" patternTransform={`translate(0, ${dy})`}>
          <circle cx="24" cy="24" r="2.2" fill={PALETTE.muted} />
        </pattern>
      </defs>
      <rect width="1080" height="1920" fill="url(#dots)" />
    </svg>
  );
};

export const CornerAccentBracket: React.FC<{ color?: string }> = ({ color = PALETTE.teal }) => {
  const frame = useCurrentFrame();
  const pulse = 0.75 + 0.25 * Math.sin(frame * 0.1);
  return (
    <div style={{ position: "absolute", top: 304, left: 48, right: 48, height: 1080, pointerEvents: "none", opacity: pulse }}>
      <div style={{ position: "absolute", top: 0, left: 0, width: 32, height: 32, borderTop: `4px solid ${color}`, borderLeft: `4px solid ${color}`, borderRadius: "6px 0 0 0" }} />
      <div style={{ position: "absolute", top: 0, right: 0, width: 32, height: 32, borderTop: `4px solid ${color}`, borderRight: `4px solid ${color}`, borderRadius: "0 6px 0 0" }} />
    </div>
  );
};

export const ProgressBeatBar: React.FC<{ totalFrames: number }> = ({ totalFrames }) => {
  const frame = useCurrentFrame();
  const pct = Math.min(100, (frame / totalFrames) * 100);
  return (
    <div style={{ position: "absolute", top: 300, left: 48, right: 48, height: 6, background: "#E2E8F0", borderRadius: 99, overflow: "hidden" }}>
      <div style={{ width: `${pct}%`, height: "100%", background: `linear-gradient(90deg, ${PALETTE.teal}, ${PALETTE.amber})` }} />
    </div>
  );
};

export const VoiceWaveStrip: React.FC<{ audioSrc: string }> = ({ audioSrc }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const audioData = useAudioData(audioSrc);
  const bars = audioData
    ? visualizeAudioWaveform({ fps, frame, audioData, numberOfSamples: 24, windowInSeconds: 0.08 })
    : Array.from({ length: 24 }, (_, i) => 0.2 + 0.15 * Math.sin(frame * 0.2 + i));

  return (
    <div style={{ position: "absolute", top: 1330, left: 48, right: 48, height: 42, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
      {bars.map((v, i) => {
        const h = Math.max(8, Math.min(38, Math.abs(v) * 90 + 8));
        return <div key={i} style={{ width: 8, height: h, borderRadius: 99, background: i % 2 === 0 ? PALETTE.teal : PALETTE.amber, opacity: 0.75 }} />;
      })}
    </div>
  );
};

export const CaptionBar: React.FC<{ words: { word: string; startFrame: number; endFrame: number }[] }> = ({ words }) => {
  const frame = useCurrentFrame();
  const activeIdx = words.findIndex((w) => frame >= w.startFrame && frame <= w.endFrame + 2);
  if (activeIdx === -1) return null;
  const chunkStart = Math.floor(activeIdx / 4) * 4;
  const chunk = words.slice(chunkStart, chunkStart + 4);

  return (
    <div style={{ position: "absolute", top: 1430, left: 48, right: 48, height: 150, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
      <div style={{ background: "rgba(255,255,255,0.92)", border: `3px solid ${PALETTE.ink}`, borderRadius: 20, padding: "16px 28px", boxShadow: "0 10px 28px rgba(15,23,42,0.12)", display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 12 }}>
        {chunk.map((w, i) => {
          const isActive = chunkStart + i === activeIdx;
          return (
            <span
              key={i}
              style={{
                fontFamily: FONTS.body,
                fontSize: 46,
                fontWeight: 700,
                color: isActive ? PALETTE.coral : PALETTE.ink,
                transform: isActive ? "scale(1.08)" : "scale(1)",
                display: "inline-block",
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

export const CardShell: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
  accent?: string;
}> = ({ children, style, accent = PALETTE.ink }) => (
  <div
    style={{
      background: PALETTE.surface,
      border: `3.5px solid ${accent}`,
      borderRadius: 28,
      padding: 40,
      boxShadow: "0 16px 40px rgba(15,23,42,0.10)",
      ...style,
    }}
  >
    {children}
  </div>
);

export const PillTag: React.FC<{ text: string; bg?: string; color?: string; triggerFrame: number; style?: React.CSSProperties }> = ({
  text,
  bg = PALETTE.tealLight,
  color = PALETTE.teal,
  triggerFrame,
  style,
}) => {
  const { scale, opacity } = usePop(triggerFrame);
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        background: bg,
        color,
        border: `2.5px solid ${color}`,
        borderRadius: 99,
        padding: "12px 26px",
        fontFamily: FONTS.body,
        fontSize: 28,
        fontWeight: 700,
        transform: `scale(${scale})`,
        opacity,
        ...style,
      }}
    >
      {text}
    </div>
  );
};
