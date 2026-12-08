import React from "react";
import { interpolate, spring, useCurrentFrame } from "remotion";
import { FONT_BODY, FONT_HEADING, LAYOUT, PALETTE } from "../theme";

export const PopWrap: React.FC<{
  triggerFrame: number;
  from?: "bottom" | "left" | "right" | "top" | "scale";
  idleAmp?: number;
  idleSpeed?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ triggerFrame, from = "bottom", idleAmp = 6, idleSpeed = 0.09, style, children }) => {
  const frame = useCurrentFrame();
  if (frame < triggerFrame) return null;

  const local = frame - triggerFrame;
  const s = spring({ frame: local, fps: LAYOUT.fps, config: { damping: 13, stiffness: 170 } });
  const idleY = Math.sin(local * idleSpeed) * idleAmp;

  let tx = 0;
  let ty = idleY;
  let sc = 1;
  if (from === "bottom") ty += interpolate(s, [0, 1], [60, 0]);
  if (from === "top") ty += interpolate(s, [0, 1], [-50, 0]);
  if (from === "left") tx += interpolate(s, [0, 1], [-80, 0]);
  if (from === "right") tx += interpolate(s, [0, 1], [80, 0]);
  if (from === "scale") sc = interpolate(s, [0, 1], [0.65, 1]);

  return (
    <div
      style={{
        opacity: interpolate(s, [0, 0.3], [0, 1], { extrapolateRight: "clamp" }),
        transform: `translate(${tx}px, ${ty}px) scale(${sc})`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const CountUpNumber: React.FC<{
  triggerFrame: number;
  from?: number;
  to: number;
  durationFrames?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  fontSize?: number;
  color?: string;
}> = ({
  triggerFrame,
  from = 0,
  to,
  durationFrames = 24,
  prefix = "",
  suffix = "",
  decimals = 0,
  fontSize = 84,
  color = PALETTE.ink,
}) => {
  const frame = useCurrentFrame();
  const local = Math.max(0, frame - triggerFrame);
  const progress = interpolate(local, [0, durationFrames], [0, 1], { extrapolateRight: "clamp" });
  const eased = 1 - Math.pow(1 - progress, 3);
  const val = from + (to - from) * eased;

  return (
    <span
      style={{
        fontFamily: FONT_BODY,
        fontSize,
        fontWeight: 700,
        fontVariantNumeric: "tabular-nums",
        color,
        lineHeight: 1.05,
      }}
    >
      {prefix}
      {decimals > 0 ? val.toFixed(decimals) : Math.round(val).toLocaleString("en-IN")}
      {suffix}
    </span>
  );
};

export const BadgePill: React.FC<{
  text: string;
  bg?: string;
  color?: string;
  border?: string;
}> = ({ text, bg = PALETTE.indigoSoft, color = PALETTE.indigo, border = PALETTE.indigo }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      backgroundColor: bg,
      color,
      border: `2px solid ${border}`,
      borderRadius: 999,
      padding: "10px 22px",
      fontFamily: FONT_BODY,
      fontSize: 26,
      fontWeight: 700,
      letterSpacing: "-0.01em",
      boxShadow: "0 6px 18px rgba(17,24,39,0.06)",
    }}
  >
    {text}
  </div>
);

export const SparkleBurst: React.FC<{ color?: string; size?: number }> = ({
  color = PALETTE.indigo,
  size = 44,
}) => {
  const frame = useCurrentFrame();
  const rot = frame * 2.5;
  const sc = 0.85 + Math.sin(frame * 0.2) * 0.15;
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" style={{ transform: `rotate(${rot}deg) scale(${sc})` }}>
      <path d="M20 2 L24 16 L38 20 L24 24 L20 38 L16 24 L2 20 L16 16 Z" fill={color} />
    </svg>
  );
};

export const PulseRing: React.FC<{ color?: string; size?: number }> = ({
  color = PALETTE.coral,
  size = 90,
}) => {
  const frame = useCurrentFrame();
  const sc = 1 + (frame % 30) * 0.015;
  const op = 1 - (frame % 30) / 30;
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        border: `4px solid ${color}`,
        transform: `scale(${sc})`,
        opacity: op,
      }}
    />
  );
};
