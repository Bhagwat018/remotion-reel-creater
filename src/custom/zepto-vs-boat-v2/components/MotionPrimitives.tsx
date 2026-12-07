import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  staticFile,
} from "remotion";
import { useAudioData, visualizeAudioWaveform } from "@remotion/media-utils";
import { BODY_FONT, HEADING_FONT, PALETTE, WordToken } from "../theme";

export const BackgroundCanvas: React.FC<{ accent?: string }> = ({
  accent = PALETTE.zepto,
}) => {
  const frame = useCurrentFrame();
  const driftX = Math.sin(frame * 0.03) * 45;
  const driftY = Math.cos(frame * 0.025) * 35;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: `linear-gradient(155deg, ${PALETTE.bgBase} 0%, ${PALETTE.bgWarm} 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Subtle dot grid */}
      <div
        style={{
          position: "absolute",
          inset: -40,
          backgroundImage: `radial-gradient(${PALETTE.ink}18 2px, transparent 2px)`,
          backgroundSize: "38px 38px",
          transform: `translate(${driftX * 0.3}px, ${driftY * 0.3}px)`,
        }}
      />
      {/* Drifting pastel blob 1 */}
      <div
        style={{
          position: "absolute",
          top: -120 + driftY,
          right: -100 + driftX,
          width: 560,
          height: 560,
          borderRadius: "50%",
          background: `${accent}18`,
          filter: "blur(60px)",
        }}
      />
      {/* Drifting pastel blob 2 */}
      <div
        style={{
          position: "absolute",
          bottom: 120 - driftY,
          left: -140 - driftX,
          width: 520,
          height: 520,
          borderRadius: "50%",
          background: `${PALETTE.accent}16`,
          filter: "blur(70px)",
        }}
      />
    </div>
  );
};

export const ChamferCard: React.FC<{
  children: React.ReactNode;
  bg?: string;
  borderColor?: string;
  style?: React.CSSProperties;
}> = ({
  children,
  bg = PALETTE.white,
  borderColor = PALETTE.ink,
  style = {},
}) => {
  return (
    <div
      style={{
        backgroundColor: bg,
        border: `4px solid ${borderColor}`,
        borderRadius: 28,
        boxShadow: `8px 8px 0px ${borderColor}`,
        padding: "28px 32px",
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const AnimatedCounter: React.FC<{
  from?: number;
  to: number;
  startFrame: number;
  durationFrames?: number;
  prefix?: string;
  suffix?: string;
  color?: string;
  fontSize?: number;
}> = ({
  from = 0,
  to,
  startFrame,
  durationFrames = 36,
  prefix = "",
  suffix = "",
  color = PALETTE.ink,
  fontSize = 110,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = Math.max(0, frame - startFrame);
  const progress = interpolate(local, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const eased = 1 - Math.pow(1 - progress, 3);
  const val = Math.round(from + (to - from) * eased);
  const pop = spring({
    frame: Math.max(0, local - durationFrames + 4),
    fps,
    config: { damping: 10, stiffness: 180 },
  });
  const scale = progress >= 1 ? 1 + 0.08 * Math.sin(pop * Math.PI) : 1;

  return (
    <div
      style={{
        fontFamily: HEADING_FONT,
        fontWeight: 800,
        fontSize,
        color,
        lineHeight: 1,
        transform: `scale(${scale})`,
        fontVariantNumeric: "tabular-nums",
      }}
    >
      {prefix}
      {val.toLocaleString("en-IN")}
      {suffix}
    </div>
  );
};

export const AudioReactiveStrip: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const audioData = useAudioData(
    staticFile("reels/zepto-vs-boat-ipo-delay/voice.mp3")
  );

  if (!audioData) return null;

  const waveform = visualizeAudioWaveform({
    fps,
    frame,
    audioData,
    numberOfSamples: 16,
    windowInSeconds: 0.08,
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 56,
        right: 44,
        display: "flex",
        alignItems: "center",
        gap: 6,
        height: 44,
        padding: "8px 16px",
        borderRadius: 999,
        backgroundColor: `${PALETTE.white}CC`,
        border: `2px solid ${PALETTE.ink}`,
      }}
    >
      {waveform.slice(0, 10).map((v, i) => {
        const h = Math.max(8, Math.min(28, Math.abs(v) * 140));
        return (
          <div
            key={i}
            style={{
              width: 5,
              height: h,
              borderRadius: 4,
              backgroundColor: PALETTE.accent,
            }}
          />
        );
      })}
    </div>
  );
};

export const KineticCaption: React.FC<{
  words: WordToken[];
  hideAfterFrame?: number;
}> = ({ words, hideAfterFrame = 925 }) => {
  const frame = useCurrentFrame();
  if (frame >= hideAfterFrame) return null;

  // Group into chunks of 4 words
  const chunkSize = 4;
  const activeIdx = words.findIndex(
    (w) => frame >= w.startFrame && frame <= w.endFrame + 4
  );
  const currentIdx =
    activeIdx !== -1
      ? activeIdx
      : words.findIndex((w) => w.startFrame > frame) - 1;
  if (currentIdx < 0) return null;

  const chunkStart = Math.floor(currentIdx / chunkSize) * chunkSize;
  const chunk = words.slice(chunkStart, chunkStart + chunkSize);

  return (
    <div
      style={{
        position: "absolute",
        top: 1440,
        left: 44,
        right: 44,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        alignItems: "center",
        gap: "12px 16px",
        zIndex: 50,
      }}
    >
      {chunk.map((w, idx) => {
        const isActive = frame >= w.startFrame && frame <= w.endFrame + 3;
        return (
          <span
            key={`${chunkStart}-${idx}`}
            style={{
              fontFamily: HEADING_FONT,
              fontWeight: 800,
              fontSize: 74,
              lineHeight: 1.1,
              color: isActive ? PALETTE.white : PALETTE.ink,
              backgroundColor: isActive ? PALETTE.accent : `${PALETTE.white}E6`,
              padding: "8px 20px",
              borderRadius: 18,
              border: `3px solid ${PALETTE.ink}`,
              boxShadow: isActive ? `4px 4px 0px ${PALETTE.ink}` : "none",
              transform: isActive ? "scale(1.08)" : "scale(1)",
            }}
          >
            {w.word}
          </span>
        );
      })}
    </div>
  );
};
