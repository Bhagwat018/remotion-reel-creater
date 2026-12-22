import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { bob, countValue, exitFactor, popIn } from "./anim";
import { REF_COLORS, REF_FONT, resolveFracX, resolveFracY, resolveRefColor } from "./tokens";

export interface BigNumberProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  from?: number;
  label?: string;
  color?: string;
  size?: number;
  countDur?: number;
  x?: number;
  y?: number;
  startSec: number;
  endSec: number;
}

/** Full-width hero number (auto-fits 940px) that counts up, with an optional label pill above. */
export const BigNumber: React.FC<BigNumberProps> = ({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  from = 0,
  label,
  color = "red",
  size = 260,
  countDur = 1.1,
  x = 0.5,
  y = 0.35,
  startSec,
  endSec,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  if (t < startSec || t >= endSec) return null;

  const { scale, opacity } = popIn(frame, fps, startSec, 0.4);
  const ex = exitFactor(frame, fps, endSec, 0.16);
  const dy = bob(frame, fps, startSec, 6);
  const { value: cur } = countValue(frame, fps, startSec + 0.1, countDur, from, value);
  const fmt = (n: number) =>
    n.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  const finalLen = (prefix + fmt(value) + suffix).length;
  const fitted = Math.min(size, Math.floor(920 / (finalLen * 0.6)));

  return (
    <div
      style={{
        position: "absolute",
        left: resolveFracX(x),
        top: resolveFracY(y) + dy,
        transform: `translate(-50%, -50%) scale(${scale * Math.max(ex, 0.01)})`,
        opacity: opacity * ex,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 18,
        zIndex: 18,
      }}
    >
      {label ? (
        <div
          style={{
            backgroundColor: REF_COLORS.pyellow,
            color: REF_COLORS.ink,
            fontFamily: REF_FONT,
            fontWeight: 800,
            fontSize: 40,
            padding: "10px 30px",
            borderRadius: 14,
            boxShadow: "0 14px 22px rgba(28, 40, 38, 0.22)",
            whiteSpace: "nowrap",
          }}
        >
          {label}
        </div>
      ) : null}
      <div
        style={{
          fontFamily: REF_FONT,
          fontWeight: 900,
          fontSize: fitted,
          lineHeight: 0.95,
          color: resolveRefColor(color, REF_COLORS.red),
          textShadow: "0 22px 34px rgba(28, 40, 38, 0.22)",
          whiteSpace: "nowrap",
        }}
      >
        {prefix}
        {fmt(cur)}
        {suffix}
      </div>
    </div>
  );
};
