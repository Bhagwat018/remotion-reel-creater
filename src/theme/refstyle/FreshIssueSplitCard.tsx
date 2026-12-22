import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { bob, countValue, exitFactor, popIn } from "./anim";
import { REF_COLORS, REF_FONT, resolveFracX, resolveFracY } from "./tokens";

export interface FreshIssueSplitCardProps {
  title?: string;
  issueSizeCr?: number;
  freshLabel?: string;
  ofsLabel?: string;
  x?: number;
  y?: number;
  startSec: number;
  endSec: number;
}

export const FreshIssueSplitCard: React.FC<FreshIssueSplitCardProps> = ({
  title = "100% FRESH ISSUE = ZERO OFS",
  issueSizeCr = 175.5,
  freshLabel = "POORA FRESH CAPITAL",
  ofsLabel = "PROMOTERS SELL: ₹0",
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
  const { value: curCr, progress } = countValue(frame, fps, startSec + 0.15, 1.2, 0, issueSizeCr);
  const barPct = Math.round(100 * progress);

  return (
    <div
      style={{
        position: "absolute",
        left: resolveFracX(x),
        top: resolveFracY(y) + dy,
        transform: `translate(-50%, -50%) scale(${scale * Math.max(ex, 0.01)})`,
        opacity: opacity * ex,
        width: 920,
        height: 410,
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
            backgroundColor: REF_COLORS.pgreen,
            color: REF_COLORS.green,
            fontFamily: REF_FONT,
            fontWeight: 800,
            fontSize: 28,
            padding: "8px 18px",
            borderRadius: 12,
          }}
        >
          100% FRESH
        </span>
      </div>

      {/* Center Progress Block */}
      <div
        style={{
          backgroundColor: "#EFECE0",
          borderRadius: 18,
          padding: "20px 26px",
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <span style={{ fontFamily: REF_FONT, fontWeight: 900, fontSize: 48, color: REF_COLORS.green }}>
            ₹{curCr.toFixed(1)} Cr
          </span>
          <span style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 28, color: REF_COLORS.navy }}>
            {freshLabel}
          </span>
        </div>

        <div
          style={{
            width: "100%",
            height: 36,
            backgroundColor: "#DCD8C9",
            borderRadius: 10,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${barPct}%`,
              height: "100%",
              backgroundColor: REF_COLORS.green,
              borderRadius: 10,
            }}
          />
        </div>
      </div>

      {/* Bottom Promoter Lock Strip */}
      <div
        style={{
          backgroundColor: REF_COLORS.pblue,
          borderRadius: 16,
          padding: "14px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          {/* Shield Lock Vector */}
          <svg width="40" height="40" viewBox="0 0 40 40">
            <path d="M20 4 L34 10 V20 C34 29 28 35 20 38 C12 35 6 29 6 20 V10 Z" fill={REF_COLORS.navy} />
            <path d="M14 20 L18.5 24.5 L27 16" fill="none" stroke={REF_COLORS.offwhite} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 30, color: REF_COLORS.navy }}>
            {ofsLabel}
          </span>
        </div>
        <span style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 26, color: REF_COLORS.green }}>
          100% LOCKED IN
        </span>
      </div>
    </div>
  );
};
