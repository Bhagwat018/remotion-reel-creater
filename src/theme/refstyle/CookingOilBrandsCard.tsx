import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { bob, exitFactor, popIn } from "./anim";
import { REF_COLORS, REF_FONT, resolveFracX, resolveFracY } from "./tokens";

export interface CookingOilBrandsCardProps {
  title?: string;
  badge?: string;
  brand1?: string;
  brand1Sub?: string;
  brand2?: string;
  brand2Sub?: string;
  region?: string;
  x?: number;
  y?: number;
  startSec: number;
  endSec: number;
}

export const CookingOilBrandsCard: React.FC<CookingOilBrandsCardProps> = ({
  title = "GUJARAT COOKING OILS",
  badge = "2 BRANDS",
  brand1 = "VISHWAS",
  brand1Sub = "Edible Oil Pack",
  brand2 = "VISHVITA",
  brand2Sub = "Refined Cooking Oil",
  region = "GUJARAT SME",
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
  const dropY = (frame * 1.4) % 14;

  return (
    <div
      style={{
        position: "absolute",
        left: resolveFracX(x),
        top: resolveFracY(y) + dy,
        transform: `translate(-50%, -50%) scale(${scale * Math.max(ex, 0.01)})`,
        opacity: opacity * ex,
        width: 920,
        height: 420,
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
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 33, color: REF_COLORS.ink }}>
          {title}
        </span>
        <span
          style={{
            backgroundColor: REF_COLORS.pyellow,
            color: REF_COLORS.ink,
            fontFamily: REF_FONT,
            fontWeight: 800,
            fontSize: 28,
            padding: "8px 18px",
            borderRadius: 12,
          }}
        >
          {badge} · {region}
        </span>
      </div>

      {/* Two Brand Oil Packs */}
      <div style={{ display: "flex", gap: 24, flex: 1, marginTop: 18 }}>
        {/* Brand 1: Oil Bottle */}
        <div
          style={{
            flex: 1,
            backgroundColor: "#EFECE0",
            borderRadius: 18,
            padding: "20px 24px",
            display: "flex",
            alignItems: "center",
            gap: 20,
            border: `3px solid ${REF_COLORS.navy}`,
          }}
        >
          <svg width="88" height="140" viewBox="0 0 88 140" style={{ flexShrink: 0 }}>
            {/* Cap */}
            <rect x="33" y="6" width="22" height="14" rx="4" fill={REF_COLORS.red} />
            {/* Neck */}
            <path d="M35 20 L53 20 L62 42 L26 42 Z" fill="#F7D66C" stroke={REF_COLORS.navy} strokeWidth="3.5" />
            {/* Bottle Body */}
            <rect x="18" y="42" width="52" height="88" rx="14" fill="#FADF70" stroke={REF_COLORS.navy} strokeWidth="3.5" />
            {/* Liquid Highlight */}
            <rect x="26" y="54" width="12" height="62" rx="6" fill="#FAF8F0" opacity={0.6} />
            {/* Label Band */}
            <rect x="20" y="70" width="48" height="32" fill={REF_COLORS.navy} />
            <text x="44" y="91" textAnchor="middle" fill="#FAF8F0" fontSize="13" fontWeight="900" fontFamily={REF_FONT}>
              OIL
            </text>
            {/* Golden Drop Accent */}
            <path
              d={`M76 ${22 + dropY} C76 ${22 + dropY}, 84 ${32 + dropY}, 76 ${36 + dropY} C68 ${32 + dropY}, 76 ${22 + dropY}, 76 ${22 + dropY} Z`}
              fill="#E0A62A"
            />
          </svg>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div style={{ fontFamily: REF_FONT, fontWeight: 900, fontSize: 38, color: REF_COLORS.navy, lineHeight: 1.05 }}>
              {brand1}
            </div>
            <div style={{ fontFamily: REF_FONT, fontWeight: 700, fontSize: 25, color: "#57554E" }}>
              {brand1Sub}
            </div>
          </div>
        </div>

        {/* Brand 2: Oil Pouch */}
        <div
          style={{
            flex: 1,
            backgroundColor: "#EFECE0",
            borderRadius: 18,
            padding: "20px 24px",
            display: "flex",
            alignItems: "center",
            gap: 20,
            border: `3px solid ${REF_COLORS.green}`,
          }}
        >
          <svg width="88" height="140" viewBox="0 0 88 140" style={{ flexShrink: 0 }}>
            {/* Pouch Seal Top */}
            <rect x="18" y="14" width="52" height="12" rx="4" fill={REF_COLORS.green} />
            {/* Spout */}
            <rect x="52" y="4" width="14" height="12" rx="3" fill={REF_COLORS.orange} />
            {/* Pouch Body */}
            <path
              d="M16 26 L72 26 L76 122 Q76 132 64 132 L24 132 Q12 132 12 122 Z"
              fill="#F7D66C"
              stroke={REF_COLORS.green}
              strokeWidth="3.5"
            />
            {/* Label */}
            <circle cx="44" cy="78" r="21" fill={REF_COLORS.green} />
            <path d="M44 63 C52 74, 52 86, 44 90 C36 86, 36 74, 44 63 Z" fill="#FADF70" />
          </svg>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div style={{ fontFamily: REF_FONT, fontWeight: 900, fontSize: 38, color: REF_COLORS.green, lineHeight: 1.05 }}>
              {brand2}
            </div>
            <div style={{ fontFamily: REF_FONT, fontWeight: 700, fontSize: 25, color: "#57554E" }}>
              {brand2Sub}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
