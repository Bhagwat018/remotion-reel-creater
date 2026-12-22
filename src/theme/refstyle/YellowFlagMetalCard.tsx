import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { bob, countValue, exitFactor, popIn } from "./anim";
import { REF_COLORS, REF_FONT, resolveFracX, resolveFracY } from "./tokens";

export interface YellowFlagMetalCardProps {
  title?: string;
  sectorPct?: number;
  sectorLabel?: string;
  marginPct?: number;
  marginLabel?: string;
  x?: number;
  y?: number;
  startSec: number;
  endSec: number;
}

export const YellowFlagMetalCard: React.FC<YellowFlagMetalCardProps> = ({
  title = "EK YELLOW FLAG CHECK",
  sectorPct = 83,
  sectorLabel = "METAL SECTOR",
  marginPct = 4.6,
  marginLabel = "NET MARGIN",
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

  const { value: curSector, progress: sProg } = countValue(frame, fps, startSec + 0.15, 1.2, 0, sectorPct);
  const { value: curMargin } = countValue(frame, fps, startSec + 0.4, 1.2, 0, marginPct);

  const r = 46;
  const circ = 2 * Math.PI * r;
  const filled = circ * (sectorPct / 100) * sProg;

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
        padding: "24px 32px",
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
          WATCH POINT
        </span>
      </div>

      {/* Dual Yellow Flag Pods */}
      <div style={{ display: "flex", gap: 20, flex: 1, marginTop: 18 }}>
        {/* Left: 83% Metal Sector Ring */}
        <div
          style={{
            flex: 1.05,
            backgroundColor: "#EFECE0",
            borderRadius: 18,
            padding: "18px 20px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 28, color: REF_COLORS.ink }}>
            {sectorLabel}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <svg width="118" height="118" viewBox="0 0 118 118">
              <circle cx="59" cy="59" r={r} fill="none" stroke="#DCD8C9" strokeWidth="14" />
              <circle
                cx="59"
                cy="59"
                r={r}
                fill="none"
                stroke={REF_COLORS.orange}
                strokeWidth="14"
                strokeLinecap="round"
                strokeDasharray={`${filled} ${circ}`}
                transform="rotate(-90 59 59)"
              />
              <text
                x="59"
                y="67"
                textAnchor="middle"
                fontFamily={REF_FONT}
                fontWeight="900"
                fontSize="30"
                fill={REF_COLORS.orange}
              >
                {Math.round(curSector)}%
              </text>
            </svg>
            <div>
              <div style={{ fontFamily: REF_FONT, fontWeight: 900, fontSize: 40, color: REF_COLORS.orange, lineHeight: 1.05 }}>
                {Math.round(curSector)}%
              </div>
              <div style={{ fontFamily: REF_FONT, fontWeight: 700, fontSize: 25, color: "#57554E" }}>
                Single Sector
              </div>
            </div>
          </div>

          <div style={{ fontFamily: REF_FONT, fontWeight: 700, fontSize: 24, color: REF_COLORS.navy }}>
            Metal Cycle Dependency
          </div>
        </div>

        {/* Right: 4.6% Net Margin */}
        <div
          style={{
            flex: 1,
            backgroundColor: "#EFECE0",
            borderRadius: 18,
            padding: "18px 22px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 28, color: REF_COLORS.ink }}>
            {marginLabel}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 44,
                height: 120,
                backgroundColor: "#DCD8C9",
                borderRadius: 10,
                overflow: "hidden",
                display: "flex",
                flexDirection: "column-reverse",
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: `${Math.max(12, Math.round((curMargin / 25) * 120))}px`,
                  backgroundColor: REF_COLORS.red,
                }}
              />
            </div>
            <div>
              <div style={{ fontFamily: REF_FONT, fontWeight: 900, fontSize: 52, color: REF_COLORS.red, lineHeight: 1.0 }}>
                ~{curMargin.toFixed(1)}%
              </div>
              <div style={{ fontFamily: REF_FONT, fontWeight: 700, fontSize: 25, color: "#57554E", marginTop: 6 }}>
                Thin Cushion
              </div>
            </div>
          </div>

          <div style={{ fontFamily: REF_FONT, fontWeight: 700, fontSize: 24, color: REF_COLORS.red }}>
            EPC Margin Reality
          </div>
        </div>
      </div>
    </div>
  );
};
