import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { bob, exitFactor, popIn } from "./anim";
import { INGOT_METALS, REF_COLORS, REF_FONT, resolveFracX, resolveFracY, resolveRefColor } from "./tokens";

export type StateIconKind =
  | "crown"
  | "rivers"
  | "mountain"
  | "temple"
  | "compass"
  | "trident"
  | "fort";

export interface StateOriginCardProps {
  stateName: string;
  originTag?: string;
  root1: string;
  sub1?: string;
  root2: string;
  sub2?: string;
  meaning: string;
  tone?: string;
  iconKind?: StateIconKind;
  x?: number;
  y?: number;
  startSec: number;
  endSec: number;
}

const TONE_FILL: Record<string, string> = {
  red: REF_COLORS.ppink,
  orange: REF_COLORS.ppink,
  navy: REF_COLORS.pblue,
  green: REF_COLORS.pgreen,
  ink: REF_COLORS.pyellow,
};

function renderStateIcon(kind: StateIconKind, accent: string, frame: number) {
  const pulse = 1 + 0.05 * Math.sin(frame * 0.22);
  const waveShift = Math.sin(frame * 0.2) * 4;
  const spinDeg = (frame * 2.4) % 360;

  switch (kind) {
    case "crown":
      return (
        <svg width="78" height="78" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="36" fill={REF_COLORS.pyellow} />
          <path
            d="M18 54 L22 28 L33 40 L40 22 L47 40 L58 28 L62 54 Z"
            fill={INGOT_METALS.gold.front}
            stroke={REF_COLORS.ink}
            strokeWidth="3"
            strokeLinejoin="round"
            transform={`scale(${pulse})`}
            style={{ transformOrigin: "40px 40px" }}
          />
          <rect x="18" y="54" width="44" height="8" rx="3" fill={accent} />
          <circle cx="40" cy="21" r="4" fill={REF_COLORS.red} />
        </svg>
      );
    case "rivers":
      return (
        <svg width="78" height="78" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="36" fill={REF_COLORS.pblue} />
          {[24, 34, 44, 54, 62].map((yy, i) => (
            <path
              key={i}
              d={`M14 ${yy} Q27 ${yy - 5 + (i % 2 === 0 ? waveShift : -waveShift)} 40 ${yy} T66 ${yy}`}
              fill="none"
              stroke={i % 2 === 0 ? REF_COLORS.navy : accent}
              strokeWidth="4.2"
              strokeLinecap="round"
            />
          ))}
        </svg>
      );
    case "mountain":
      return (
        <svg width="78" height="78" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="36" fill={REF_COLORS.pblue} />
          <path d="M12 58 L32 24 L50 58 Z" fill={REF_COLORS.navy} />
          <path d="M34 58 L52 28 L68 58 Z" fill={accent} />
          <path d="M25 36 L32 24 L39 36 L35 34 L32 38 L29 34 Z" fill={REF_COLORS.offwhite} />
          <path d="M46 38 L52 28 L58 38 L55 36 L52 39 L49 36 Z" fill={REF_COLORS.offwhite} />
        </svg>
      );
    case "temple":
      return (
        <svg width="78" height="78" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="36" fill={REF_COLORS.pyellow} />
          <path d="M40 14 L56 32 H24 Z" fill={accent} />
          <rect x="26" y="32" width="28" height="24" fill={REF_COLORS.cream} stroke={REF_COLORS.ink} strokeWidth="2.5" />
          <rect x="35" y="42" width="10" height="14" rx="5" fill={accent} />
          <rect x="18" y="56" width="44" height="7" rx="3" fill={REF_COLORS.ink} />
        </svg>
      );
    case "compass":
      return (
        <svg width="78" height="78" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="36" fill={REF_COLORS.pblue} />
          <circle cx="40" cy="40" r="24" fill={REF_COLORS.offwhite} stroke={REF_COLORS.navy} strokeWidth="3.5" />
          <g transform={`rotate(${Math.sin(frame * 0.14) * 16} 40 40)`}>
            <path d="M40 20 L46 40 L40 44 L34 40 Z" fill={REF_COLORS.red} />
            <path d="M40 60 L46 40 L40 36 L34 40 Z" fill={REF_COLORS.navy} />
          </g>
          <circle cx="40" cy="40" r="4" fill={REF_COLORS.ink} />
        </svg>
      );
    case "trident":
      return (
        <svg width="78" height="78" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="36" fill={REF_COLORS.ppink} />
          <path
            d="M40 16 V62 M26 24 V36 C26 42 54 42 54 36 V24"
            fill="none"
            stroke={accent}
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="26" cy="22" r="3.5" fill={REF_COLORS.ink} />
          <circle cx="40" cy="15" r="4" fill={REF_COLORS.ink} />
          <circle cx="54" cy="22" r="3.5" fill={REF_COLORS.ink} />
        </svg>
      );
    case "fort":
    default:
      return (
        <svg width="78" height="78" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="36" fill={REF_COLORS.pgreen} />
          <path
            d="M20 58 V30 H28 V36 H36 V30 H44 V36 H52 V30 H60 V58 Z"
            fill={accent}
            stroke={REF_COLORS.ink}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path d="M35 58 V46 C35 42 45 42 45 46 V58 Z" fill={REF_COLORS.pyellow} />
          <circle
            cx="59"
            cy="21"
            r="5"
            fill={REF_COLORS.orange}
            transform={`rotate(${spinDeg} 59 21)`}
          />
        </svg>
      );
  }
}

/**
 * Pure-vector etymology equation card: shows State Name + Root 1 + Root 2 -> Meaning.
 */
export const StateOriginCard: React.FC<StateOriginCardProps> = ({
  stateName,
  originTag = "ORIGIN",
  root1,
  sub1,
  root2,
  sub2,
  meaning,
  tone = "navy",
  iconKind = "crown",
  x = 0.5,
  y = 0.36,
  startSec,
  endSec,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  if (t < startSec || t >= endSec) return null;

  const { scale, opacity } = popIn(frame, fps, startSec, 0.4);
  const ex = exitFactor(frame, fps, endSec, 0.16);
  const dy = bob(frame, fps, startSec, 4);
  const accent = resolveRefColor(tone, REF_COLORS.navy);
  const softFill = TONE_FILL[tone] || REF_COLORS.pblue;

  const r1Pop = popIn(frame, fps, startSec + 0.18, 0.34);
  const r2Pop = popIn(frame, fps, startSec + 0.42, 0.34);
  const meanPop = popIn(frame, fps, startSec + 0.68, 0.38);
  const barPct = interpolate(t, [startSec + 0.55, startSec + 0.95], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: resolveFracX(x),
        top: resolveFracY(y) + dy,
        transform: `translate(-50%, -50%) scale(${scale * Math.max(ex, 0.01)})`,
        opacity: opacity * ex,
        width: 920,
        height: 440,
        backgroundColor: REF_COLORS.chartcard,
        borderRadius: 28,
        boxShadow: "0 22px 36px rgba(28, 40, 38, 0.24)",
        padding: "26px 34px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        zIndex: 18,
      }}
    >
      {/* Header row */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 18 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          {renderStateIcon(iconKind, accent, frame)}
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span
              style={{
                fontFamily: REF_FONT,
                fontWeight: 900,
                fontSize: 48,
                color: REF_COLORS.ink,
                letterSpacing: -0.5,
                lineHeight: 1.05,
              }}
            >
              {stateName}
            </span>
          </div>
        </div>
        <span
          style={{
            backgroundColor: softFill,
            color: accent,
            fontFamily: REF_FONT,
            fontWeight: 800,
            fontSize: 28,
            padding: "10px 20px",
            borderRadius: 14,
          }}
        >
          {originTag}
        </span>
      </div>

      {/* Equation row: Root 1 + Root 2 */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
        <div
          style={{
            flex: 1,
            backgroundColor: REF_COLORS.cream,
            borderRadius: 18,
            padding: "16px 20px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            transform: `scale(${r1Pop.scale})`,
            opacity: r1Pop.opacity,
          }}
        >
          <span style={{ fontFamily: REF_FONT, fontWeight: 900, fontSize: 40, color: accent, lineHeight: 1.1 }}>
            {root1}
          </span>
          {sub1 ? (
            <span style={{ fontFamily: REF_FONT, fontWeight: 700, fontSize: 26, color: REF_COLORS.ink, marginTop: 4 }}>
              {sub1}
            </span>
          ) : null}
        </div>

        <span style={{ fontFamily: REF_FONT, fontWeight: 900, fontSize: 48, color: REF_COLORS.ink }}>+</span>

        <div
          style={{
            flex: 1,
            backgroundColor: REF_COLORS.cream,
            borderRadius: 18,
            padding: "16px 20px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            transform: `scale(${r2Pop.scale})`,
            opacity: r2Pop.opacity,
          }}
        >
          <span style={{ fontFamily: REF_FONT, fontWeight: 900, fontSize: 40, color: accent, lineHeight: 1.1 }}>
            {root2}
          </span>
          {sub2 ? (
            <span style={{ fontFamily: REF_FONT, fontWeight: 700, fontSize: 26, color: REF_COLORS.ink, marginTop: 4 }}>
              {sub2}
            </span>
          ) : null}
        </div>
      </div>

      {/* Bottom meaning strip */}
      <div
        style={{
          position: "relative",
          backgroundColor: accent,
          borderRadius: 18,
          padding: "18px 26px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          transform: `scale(${meanPop.scale})`,
          opacity: meanPop.opacity,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: `${barPct}%`,
            backgroundColor: "rgba(255,255,255,0.08)",
          }}
        />
        <span
          style={{
            position: "relative",
            fontFamily: REF_FONT,
            fontWeight: 900,
            fontSize: 38,
            color: REF_COLORS.offwhite,
            letterSpacing: 0.4,
            textAlign: "center",
          }}
        >
          = {meaning}
        </span>
      </div>
    </div>
  );
};
