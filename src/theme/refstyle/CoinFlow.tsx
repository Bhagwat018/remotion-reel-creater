import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { bob, exitFactor, popIn } from "./anim";
import { REF_COLORS, REF_FONT, resolveFracX, resolveFracY } from "./tokens";

export interface CoinProps {
  symbol?: string;
  variant?: "gold" | "dollar" | "silver";
  x: number;
  y: number;
  startSec?: number;
  endSec?: number;
  size?: number;
}

export const Coin: React.FC<CoinProps> = ({
  symbol = "G",
  variant = "gold",
  x,
  y,
  startSec = 0,
  endSec = 999,
  size = 86,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  if (t < startSec || t >= endSec) return null;

  const { scale, opacity } = popIn(frame, fps, startSec, 0.35);
  const ex = exitFactor(frame, fps, endSec, 0.16);

  const isDollar = variant === "dollar" || symbol === "$";
  const isSilver = variant === "silver";
  const fill = isDollar ? REF_COLORS.green : isSilver ? "#B8BFC6" : REF_COLORS.pyellow;
  const rim = isDollar ? "#144F2A" : isSilver ? "#6F7780" : "#B27C12";
  const textFill = isDollar ? REF_COLORS.offwhite : isSilver ? "#2A3036" : "#6E4A00";

  return (
    <div
      style={{
        position: "absolute",
        left: resolveFracX(x),
        top: resolveFracY(y),
        transform: `translate(-50%, -50%) scale(${scale * Math.max(ex, 0.01)})`,
        opacity: opacity * ex,
        filter: "drop-shadow(0 12px 16px rgba(28, 40, 38, 0.25))",
        zIndex: 25,
      }}
    >
      <svg width={size} height={size} viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="44" fill={fill} stroke={rim} strokeWidth="7" />
        <circle cx="50" cy="50" r="35" fill="none" stroke={rim} strokeWidth="2.5" opacity={0.35} />
        <text
          x="50"
          y="63"
          textAnchor="middle"
          fontFamily={REF_FONT}
          fontWeight={800}
          fontSize="42"
          fill={textFill}
        >
          {symbol}
        </text>
      </svg>
    </div>
  );
};

export interface CoinFlowProps {
  from?: string | { x: number; y: number };
  to?: string | { x: number; y: number };
  fromSymbol?: string;
  toSymbol?: string;
  startSec: number;
  endSec: number;
  y?: number;
  coinSize?: number;
}

export const CoinFlow: React.FC<CoinFlowProps> = ({
  from = "gold",
  to = "dollar",
  fromSymbol,
  toSymbol,
  startSec,
  endSec,
  y = 0.36,
  coinSize = 88,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  if (t < startSec || t >= endSec) return null;

  const p0 =
    typeof from === "object"
      ? { x: resolveFracX(from.x), y: resolveFracY(from.y) }
      : { x: resolveFracX(0.32), y: resolveFracY(y) };
  const p2 =
    typeof to === "object"
      ? { x: resolveFracX(to.x), y: resolveFracY(to.y) }
      : { x: resolveFracX(0.68), y: resolveFracY(y) };

  const ctrlX = (p0.x + p2.x) / 2;
  const ctrlY = Math.min(p0.y, p2.y) - coinSize * 1.3;

  const symA = fromSymbol || (from === "silver" ? "S" : "G");
  const symB = toSymbol || (to === "dollar" ? "$" : "$");
  const ex = exitFactor(frame, fps, endSec, 0.16);
  const dt = t - startSec;

  // Render 3 smoothly spaced coins flowing along the arc continuously
  const coins = [0, 0.33, 0.66].map((phase, idx) => {
    const u = ((dt * 0.62 + phase) % 1 + 1) % 1;
    const inv = 1 - u;
    const cx = inv * inv * p0.x + 2 * inv * u * ctrlX + u * u * p2.x;
    const cy = inv * inv * p0.y + 2 * inv * u * ctrlY + u * u * p2.y + bob(frame, fps, startSec, 3);
    const turned = u >= 0.56;
    const sym = turned ? symB : symA;
    const variant = turned ? "dollar" : from === "silver" ? "silver" : "gold";
    const fill = variant === "dollar" ? REF_COLORS.green : variant === "silver" ? "#B8BFC6" : REF_COLORS.pyellow;
    const rim = variant === "dollar" ? "#144F2A" : variant === "silver" ? "#6F7780" : "#B27C12";
    const textFill = variant === "dollar" ? REF_COLORS.offwhite : variant === "silver" ? "#2A3036" : "#6E4A00";
    const fadeInOut = Math.sin(u * Math.PI);
    const scale = 0.72 + 0.34 * fadeInOut;

    return (
      <div
        key={idx}
        style={{
          position: "absolute",
          left: cx,
          top: cy,
          transform: `translate(-50%, -50%) scale(${scale * Math.max(ex, 0.01)})`,
          opacity: Math.min(fadeInOut * 2.2, 1) * ex,
          filter: "drop-shadow(0 12px 16px rgba(28, 40, 38, 0.25))",
          zIndex: 25,
        }}
      >
        <svg width={coinSize} height={coinSize} viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="44" fill={fill} stroke={rim} strokeWidth="7" />
          <text
            x="50"
            y="63"
            textAnchor="middle"
            fontFamily={REF_FONT}
            fontWeight={800}
            fontSize="42"
            fill={textFill}
          >
            {sym}
          </text>
        </svg>
      </div>
    );
  });

  return <>{coins}</>;
};
