import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { bob, exitFactor, popIn } from "./anim";
import { REF_COLORS, REF_FONT, resolveFracX, resolveFracY, resolveRefColor } from "./tokens";

export interface OrderBookTowerProps {
  leftLabel?: string;
  leftValue?: string;
  rightLabel?: string;
  rightValue?: string;
  multiplierLabel?: string;
  leftColor?: string;
  rightColor?: string;
  x?: number;
  y?: number;
  startSec: number;
  endSec: number;
}

export const OrderBookTower: React.FC<OrderBookTowerProps> = ({
  leftLabel = "IPO SIZE",
  leftValue = "₹175 Cr",
  rightLabel = "ORDER BOOK",
  rightValue = "₹1,762 Cr",
  multiplierLabel = "10X ORDERS!",
  leftColor = "navy",
  rightColor = "green",
  x = 0.5,
  y = 0.42,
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

  const grow = Math.min(Math.max((t - startSec) / 0.9, 0), 1);
  const cLeft = resolveRefColor(leftColor, REF_COLORS.navy);
  const cRight = resolveRefColor(rightColor, REF_COLORS.green);

  // Visual 1:10 scale blocks (capped small bar so readable, towering right stack)
  const leftBlocks = 2;
  const rightBlocks = 10;

  return (
    <div
      style={{
        position: "absolute",
        left: resolveFracX(x),
        top: resolveFracY(y) + dy,
        transform: `translate(-50%, -50%) scale(${scale * Math.max(ex, 0.01)})`,
        opacity: opacity * ex,
        width: 860,
        height: 460,
        backgroundColor: REF_COLORS.chartcard,
        borderRadius: 24,
        boxShadow: "0 20px 34px rgba(28, 40, 38, 0.22)",
        padding: "28px 44px",
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "space-around",
        gap: 36,
        zIndex: 18,
      }}
    >
      {/* Left column: Small IPO Size */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
        <div style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 44, color: cLeft }}>{leftValue}</div>
        <div style={{ display: "flex", flexDirection: "column-reverse", gap: 6, width: "68%" }}>
          {Array.from({ length: leftBlocks }).map((_, i) => (
            <div
              key={i}
              style={{
                height: 24,
                borderRadius: 8,
                backgroundColor: cLeft,
                opacity: grow > i / leftBlocks ? 1 : 0.15,
              }}
            />
          ))}
        </div>
        <div style={{ fontFamily: REF_FONT, fontWeight: 700, fontSize: 36, color: REF_COLORS.ink }}>{leftLabel}</div>
      </div>

      {/* Center multiplier pill */}
      <div
        style={{
          alignSelf: "center",
          backgroundColor: REF_COLORS.pyellow,
          color: REF_COLORS.ink,
          fontFamily: REF_FONT,
          fontWeight: 800,
          fontSize: 38,
          padding: "14px 26px",
          borderRadius: 14,
          boxShadow: "0 10px 20px rgba(28, 40, 38, 0.18)",
          transform: "rotate(-4deg)",
        }}
      >
        {multiplierLabel}
      </div>

      {/* Right column: Massive 10X Order Book */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
        <div style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 44, color: cRight }}>{rightValue}</div>
        <div style={{ display: "flex", flexDirection: "column-reverse", gap: 6, width: "68%" }}>
          {Array.from({ length: rightBlocks }).map((_, i) => (
            <div
              key={i}
              style={{
                height: 24,
                borderRadius: 8,
                backgroundColor: cRight,
                opacity: grow >= (i + 1) / rightBlocks ? 1 : 0.15,
              }}
            />
          ))}
        </div>
        <div style={{ fontFamily: REF_FONT, fontWeight: 700, fontSize: 36, color: REF_COLORS.ink }}>{rightLabel}</div>
      </div>
    </div>
  );
};
