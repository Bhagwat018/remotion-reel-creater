import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { bob, countValue, exitFactor, popIn } from "./anim";
import { REF_COLORS, REF_FONT, resolveFracX, resolveFracY } from "./tokens";

export interface SmeLotJumpCardProps {
  title?: string;
  retailAmount?: string;
  smePrice?: number;
  smeShares?: number;
  smeTotal?: number;
  x?: number;
  y?: number;
  startSec: number;
  endSec: number;
}

export const SmeLotJumpCard: React.FC<SmeLotJumpCardProps> = ({
  title = "RETAIL LOT vs SME LOT",
  retailAmount = "₹15,000",
  smePrice = 99,
  smeShares = 2400,
  smeTotal = 237600,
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
  const { value: curTotal } = countValue(frame, fps, startSec + 0.35, 1.3, 15000, smeTotal);
  const formattedTotal = Math.round(curTotal).toLocaleString("en-IN");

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
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 33, color: REF_COLORS.ink }}>
          {title}
        </span>
        <span
          style={{
            backgroundColor: REF_COLORS.ppink,
            color: REF_COLORS.red,
            fontFamily: REF_FONT,
            fontWeight: 800,
            fontSize: 28,
            padding: "8px 18px",
            borderRadius: 12,
          }}
        >
          SME TICKET JUMP
        </span>
      </div>

      {/* Side-by-side Ticket Comparison */}
      <div style={{ display: "flex", gap: 20, flex: 1, marginTop: 18 }}>
        {/* Left: Normal Retail Lot (Crossed Out) */}
        <div
          style={{
            flex: 0.9,
            backgroundColor: "#EFECE0",
            borderRadius: 18,
            padding: "20px 20px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 26, color: "#57554E" }}>
            NORMAL RETAIL LOT
          </span>
          <span
            style={{
              fontFamily: REF_FONT,
              fontWeight: 900,
              fontSize: 44,
              color: "#8D897E",
              textDecoration: "line-through",
              textDecorationColor: REF_COLORS.red,
              textDecorationThickness: "5px",
            }}
          >
            {retailAmount}
          </span>
          <span
            style={{
              backgroundColor: REF_COLORS.ppink,
              color: REF_COLORS.red,
              fontFamily: REF_FONT,
              fontWeight: 800,
              fontSize: 26,
              padding: "6px 16px",
              borderRadius: 10,
            }}
          >
            NAHI MILTA ❌
          </span>
        </div>

        {/* Right: Huge SME Lot Lock */}
        <div
          style={{
            flex: 1.25,
            backgroundColor: REF_COLORS.pblue,
            borderRadius: 18,
            padding: "20px 22px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 28, color: REF_COLORS.navy }}>
            ₹{smePrice} × {smeShares.toLocaleString("en-IN")} SHARES
          </span>
          <span style={{ fontFamily: REF_FONT, fontWeight: 900, fontSize: 50, color: REF_COLORS.red, lineHeight: 1.0 }}>
            ₹{formattedTotal}
          </span>
          <span
            style={{
              backgroundColor: REF_COLORS.navy,
              color: REF_COLORS.offwhite,
              fontFamily: REF_FONT,
              fontWeight: 800,
              fontSize: 25,
              padding: "6px 16px",
              borderRadius: 10,
            }}
          >
            MINIMUM SME ENTRY!
          </span>
        </div>
      </div>
    </div>
  );
};
