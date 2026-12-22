import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { bob, countValue, exitFactor, popIn } from "./anim";
import { REF_COLORS, REF_FONT, resolveFracX, resolveFracY } from "./tokens";

export interface MarginClientRiskCardProps {
  title?: string;
  marginPct?: number;
  clientPct?: number;
  topClientsCount?: number;
  x?: number;
  y?: number;
  startSec: number;
  endSec: number;
}

export const MarginClientRiskCard: React.FC<MarginClientRiskCardProps> = ({
  title = "ASLIYAT CHECK: 2 RISKS",
  marginPct = 3.55,
  clientPct = 77,
  topClientsCount = 10,
  x = 0.5,
  y = 0.38,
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

  const { value: curMargin } = countValue(frame, fps, startSec + 0.15, 1.2, 0, marginPct);
  const { value: curClient, progress: cProg } = countValue(frame, fps, startSec + 0.45, 1.3, 0, clientPct);

  const highlightedBlocks = Math.round((clientPct / 100) * 10 * cProg);

  return (
    <div
      style={{
        position: "absolute",
        left: resolveFracX(x),
        top: resolveFracY(y) + dy,
        transform: `translate(-50%, -50%) scale(${scale * Math.max(ex, 0.01)})`,
        opacity: opacity * ex,
        width: 920,
        height: 450,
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
      {/* Top Bar */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 34, color: REF_COLORS.ink }}>
          {title}
        </span>
        <span
          style={{
            backgroundColor: REF_COLORS.ppink,
            color: REF_COLORS.red,
            fontFamily: REF_FONT,
            fontWeight: 800,
            fontSize: 28,
            padding: "6px 16px",
            borderRadius: 10,
          }}
        >
          CAUTION
        </span>
      </div>

      {/* Dual Split Body */}
      <div style={{ display: "flex", gap: 20, flex: 1, marginTop: 18 }}>
        {/* Left: Thin Net Margin */}
        <div
          style={{
            flex: 1,
            backgroundColor: "#EFECE0",
            borderRadius: 18,
            padding: "20px 22px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 28, color: REF_COLORS.ink }}>
            NET PROFIT MARGIN
          </div>

          {/* Sliver Visual Bar */}
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 44,
                height: 150,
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
                  height: `${Math.max(10, Math.round((curMargin / 25) * 150))}px`,
                  backgroundColor: REF_COLORS.red,
                }}
              />
            </div>
            <div>
              <div style={{ fontFamily: REF_FONT, fontWeight: 900, fontSize: 54, color: REF_COLORS.red, lineHeight: 1.0 }}>
                {curMargin.toFixed(2)}%
              </div>
              <div style={{ fontFamily: REF_FONT, fontWeight: 700, fontSize: 26, color: "#57554E", marginTop: 8 }}>
                Patla Margin!
              </div>
            </div>
          </div>

          <div style={{ fontFamily: REF_FONT, fontWeight: 700, fontSize: 24, color: REF_COLORS.red }}>
            Low cushion on steel costs
          </div>
        </div>

        {/* Right: Top 10 Clients Concentration */}
        <div
          style={{
            flex: 1,
            backgroundColor: "#EFECE0",
            borderRadius: 18,
            padding: "20px 22px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 28, color: REF_COLORS.ink }}>
            TOP {topClientsCount} CLIENTS SHARE
          </div>

          <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
            <span style={{ fontFamily: REF_FONT, fontWeight: 900, fontSize: 54, color: REF_COLORS.orange, lineHeight: 1.0 }}>
              {Math.round(curClient)}%
            </span>
            <span style={{ fontFamily: REF_FONT, fontWeight: 700, fontSize: 26, color: "#57554E" }}>
              OF REVENUE
            </span>
          </div>

          {/* 10 Client Share Blocks */}
          <div style={{ display: "flex", gap: 6 }}>
            {Array.from({ length: 10 }).map((_, bIdx) => {
              const active = bIdx < highlightedBlocks;
              return (
                <div
                  key={bIdx}
                  style={{
                    flex: 1,
                    height: 38,
                    borderRadius: 6,
                    backgroundColor: active ? REF_COLORS.orange : "#D4D0C2",
                  }}
                />
              );
            })}
          </div>

          <div style={{ fontFamily: REF_FONT, fontWeight: 700, fontSize: 24, color: REF_COLORS.navy }}>
            High Client Dependency
          </div>
        </div>
      </div>
    </div>
  );
};
