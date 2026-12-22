import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxCue, fitTextCeiling, useWordCue } from "../motion";

export type EnterDir = "left" | "right" | "top" | "bottom" | "scale";

interface WordRevealBoxProps {
  name: string;
  shotStart: number;
  triggerFrame: number;
  instantOnZero?: boolean;
  from?: EnterDir;
  sfx?: string;
  sfxVol?: number;
  style?: React.CSSProperties;
  children: (ctx: { elapsed: number; spr: number }) => React.ReactNode;
}

export const WordRevealBox: React.FC<WordRevealBoxProps> = ({
  name,
  shotStart,
  triggerFrame,
  instantOnZero = false,
  from = "bottom",
  sfx = "none",
  sfxVol = 0.13,
  style,
  children,
}) => {
  const { visible, elapsed, spr, settleScale } = useWordCue(shotStart, triggerFrame, instantOnZero);
  if (!visible) return null;

  const dist = from === "scale" ? 0 : 48;
  const tx =
    from === "left"
      ? interpolate(spr, [0, 1], [-dist, 0])
      : from === "right"
        ? interpolate(spr, [0, 1], [dist, 0])
        : 0;
  const ty =
    from === "top"
      ? interpolate(spr, [0, 1], [-dist, 0])
      : from === "bottom"
        ? interpolate(spr, [0, 1], [dist, 0])
        : 0;

  const sc = from === "scale" ? settleScale : interpolate(spr, [0, 1], [0.92, 1]);
  const idleY = Math.sin(elapsed * 0.1) * 4;
  const op = instantOnZero && triggerFrame === 0 ? 1 : Math.min(1, spr * 1.15);

  return (
    <div
      data-el={name}
      style={{
        position: "absolute",
        transform: `translate3d(${tx}px, ${ty + idleY}px, 0) scale(${sc})`,
        opacity: op,
        ...style,
      }}
    >
      <SfxCue file={sfx} volume={sfxVol} />
      {children({ elapsed, spr })}
    </div>
  );
};

export const PillTag: React.FC<{
  text: string;
  bg: string;
  color: string;
  border?: string;
  maxWidth?: number;
}> = ({ text, bg, color, border, maxWidth = 860 }) => {
  const size = fitTextCeiling(text, FONT_BODY, 700, maxWidth - 48, 28, 24);
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        backgroundColor: bg,
        color,
        border: `3px solid ${border || color}`,
        borderRadius: 999,
        padding: "10px 26px",
        fontFamily: FONT_BODY,
        fontSize: size,
        fontWeight: 700,
        letterSpacing: "0.01em",
        lineHeight: 1.15,
        alignSelf: "flex-start",
      }}
    >
      {text}
    </div>
  );
};

export const EditorialCard: React.FC<{
  accent: string;
  shadowColor?: string;
  bg?: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ accent, shadowColor, bg = PALETTE.surface, children, style }) => (
  <div
    style={{
      backgroundColor: bg,
      border: `4px solid ${PALETTE.borderInk}`,
      borderTop: `10px solid ${accent}`,
      borderRadius: 32,
      padding: 40,
      boxShadow: `10px 10px 0px ${shadowColor || accent}`,
      display: "flex",
      flexDirection: "column",
      boxSizing: "border-box",
      ...style,
    }}
  >
    {children}
  </div>
);

export const FitHeading: React.FC<{
  text: string;
  maxWidth: number;
  maxSize?: number;
  minSize?: number;
  color?: string;
  style?: React.CSSProperties;
}> = ({ text, maxWidth, maxSize = 64, minSize = 42, color = PALETTE.ink, style }) => {
  const size = fitTextCeiling(text, FONT_HEADING, 800, maxWidth, maxSize, minSize);
  return (
    <div
      style={{
        fontFamily: FONT_HEADING,
        fontSize: size,
        fontWeight: 800,
        color,
        lineHeight: 1.12,
        letterSpacing: "-0.01em",
        ...style,
      }}
    >
      {text}
    </div>
  );
};

export const PulsingOrbDot: React.FC<{ color: string; size?: number }> = ({ color, size = 18 }) => {
  const frame = useCurrentFrame();
  const s = 1 + Math.sin(frame * 0.22) * 0.24;
  return (
    <span
      style={{
        display: "inline-block",
        width: size,
        height: size,
        borderRadius: "50%",
        backgroundColor: color,
        transform: `scale(${s})`,
        boxShadow: `0 0 0 6px ${color}33`,
      }}
    />
  );
};
