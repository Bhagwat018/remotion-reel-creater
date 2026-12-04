import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { bob, exitFactor, popIn } from "./anim";
import { REF_COLORS, REF_FONT, resolveFracX, resolveFracY } from "./tokens";

export interface RocketExpectationCardProps {
  backer?: string;
  company?: string;
  expectText?: string;
  verdictText?: string;
  verdictAt?: number;
  x?: number;
  y?: number;
  startSec: number;
  endSec: number;
}

export const RocketExpectationCard: React.FC<RocketExpectationCardProps> = ({
  backer = "FIRSTCRY BACKED",
  company = "SWARA BABY PRODUCTS",
  expectText = "IPO ROCKET?",
  verdictText = "GALAT! ❌",
  verdictAt,
  x = 0.5,
  y = 0.37,
  startSec,
  endSec,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  if (t < startSec || t >= endSec) return null;

  const { scale, opacity } = popIn(frame, fps, startSec, 0.42);
  const ex = exitFactor(frame, fps, endSec, 0.16);
  const dy = bob(frame, fps, startSec, 4);
  const flamePulse = 0.85 + 0.25 * Math.sin(frame * 0.45);
  const vTime = verdictAt ?? startSec + 3.2;
  const showVerdict = t >= vTime;
  const vPop = showVerdict ? popIn(frame, fps, vTime, 0.3) : { scale: 0, opacity: 0 };

  return (
    <div
      style={{
        position: "absolute",
        left: resolveFracX(x),
        top: resolveFracY(y) + dy,
        transform: `translate(-50%, -50%) scale(${scale * Math.max(ex, 0.01)})`,
        opacity: opacity * ex,
        width: 920,
        height: 430,
        backgroundColor: REF_COLORS.chartcard,
        borderRadius: 24,
        boxShadow: "0 20px 34px rgba(28, 40, 38, 0.22)",
        padding: "26px 34px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        zIndex: 18,
      }}
    >
      {/* Top Pill Row */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span
          style={{
            backgroundColor: REF_COLORS.pblue,
            color: REF_COLORS.navy,
            fontFamily: REF_FONT,
            fontWeight: 800,
            fontSize: 28,
            padding: "8px 18px",
            borderRadius: 12,
          }}
        >
          {backer}
        </span>
        <span style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 30, color: REF_COLORS.ink }}>
          {company}
        </span>
      </div>

      {/* Rocket Arena */}
      <div
        style={{
          backgroundColor: "#EFECE0",
          borderRadius: 18,
          padding: "20px 32px",
          flex: 1,
          marginTop: 18,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "relative",
        }}
      >
        {/* Left: Rocket Vector */}
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <svg width="110" height="120" viewBox="0 0 110 120">
            {/* Rocket flame */}
            <polygon
              points="45,88 65,88 55,114"
              fill={REF_COLORS.orange}
              transform={`translate(0, ${(1 - flamePulse) * 4}) scale(1, ${flamePulse})`}
              style={{ transformOrigin: "55px 88px" }}
            />
            {/* Fins */}
            <polygon points="34,62 20,86 38,82" fill={REF_COLORS.red} />
            <polygon points="76,62 90,86 72,82" fill={REF_COLORS.red} />
            {/* Body */}
            <path d="M55 10 C72 28 74 58 72 86 H38 C36 58 38 28 55 10 Z" fill={REF_COLORS.navy} />
            {/* Window */}
            <circle cx="55" cy="48" r="11" fill={REF_COLORS.offwhite} stroke={REF_COLORS.pblue} strokeWidth="4" />
          </svg>

          <div>
            <div style={{ fontFamily: REF_FONT, fontWeight: 900, fontSize: 44, color: REF_COLORS.navy, lineHeight: 1.05 }}>
              {expectText}
            </div>
            <div style={{ fontFamily: REF_FONT, fontWeight: 700, fontSize: 28, color: "#57554E", marginTop: 8 }}>
              Big Brand = Big Listing?
            </div>
          </div>
        </div>

        {/* Right: GALAT! Bust Badge */}
        {showVerdict && (
          <div
            style={{
              backgroundColor: REF_COLORS.red,
              color: REF_COLORS.offwhite,
              fontFamily: REF_FONT,
              fontWeight: 900,
              fontSize: 42,
              padding: "16px 28px",
              borderRadius: 16,
              transform: `rotate(-6deg) scale(${vPop.scale})`,
              opacity: vPop.opacity,
              boxShadow: "0 12px 24px rgba(214, 64, 40, 0.35)",
            }}
          >
            {verdictText}
          </div>
        )}
      </div>
    </div>
  );
};
