import React from "react";
import { interpolateColors, useCurrentFrame, useVideoConfig } from "remotion";
import { bob, countValue, exitFactor, popIn } from "./anim";
import { REF_CANVAS, REF_COLORS, REF_FONT, resolveFracX, resolveFracY } from "./tokens";

export interface PriceCardProps {
  label: string;
  oldValue?: number;
  newValue?: number;
  old?: number;
  new?: number;
  unit?: string;
  currency?: string;
  decimals?: number;
  x?: number;
  y: number;
  startSec: number;
  endSec: number;
  countDur?: number;
}

export const PriceCard: React.FC<PriceCardProps> = ({
  label,
  oldValue,
  newValue,
  old: oldProp,
  new: newProp,
  unit = "L",
  currency = "INR",
  decimals = 2,
  x = 0.5,
  y,
  startSec,
  endSec,
  countDur = 2.0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  if (t < startSec || t >= endSec) return null;

  const fromVal = oldValue ?? oldProp ?? 1.8;
  const toVal = newValue ?? newProp ?? 1.25;
  const prefix = currency === "USD" ? "$" : currency === "INR" ? "₹" : currency;

  const { scale, opacity } = popIn(frame, fps, startSec, 0.42);
  const ex = exitFactor(frame, fps, endSec, 0.16);
  const dy = bob(frame, fps, startSec, 4);
  const { value, progress } = countValue(frame, fps, startSec + 0.15, countDur, fromVal, toVal);

  const isDropping = toVal < fromVal;
  const targetColor = isDropping ? REF_COLORS.red : REF_COLORS.green;
  const numColor = interpolateColors(progress, [0, 0.3, 1], [REF_COLORS.ink, REF_COLORS.ink, targetColor]);

  const isSilver = label.toUpperCase().includes("SILVER") || label.toUpperCase().includes("CHANDI");
  const pillBg = isSilver ? REF_COLORS.silverPillBg : REF_COLORS.pyellow;
  const pillText = isSilver ? REF_COLORS.silverPillText : REF_COLORS.goldPillText;

  return (
    <div
      style={{
        position: "absolute",
        left: x <= 1.05 ? x * REF_CANVAS.width : resolveFracX(x),
        top: resolveFracY(y) + dy,
        transform: `translate(-50%, -50%) scale(${scale * Math.max(ex, 0.01)})`,
        opacity: opacity * ex,
        width: 890,
        height: 285,
        backgroundColor: REF_COLORS.chartcard,
        borderRadius: 22,
        boxShadow: "0 20px 34px rgba(28, 40, 38, 0.22)",
        display: "flex",
        alignItems: "center",
        padding: "0 44px",
        zIndex: 19,
      }}
    >
      {/* Left badge + crossed-out previous value */}
      <div
        style={{
          width: 310,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 20,
        }}
      >
        <div
          style={{
            backgroundColor: pillBg,
            color: pillText,
            fontFamily: REF_FONT,
            fontWeight: 800,
            fontSize: 40,
            padding: "12px 46px",
            borderRadius: 14,
            letterSpacing: "0.02em",
          }}
        >
          {label}
        </div>
        <div
          style={{
            position: "relative",
            fontFamily: REF_FONT,
            fontWeight: 700,
            fontSize: 38,
            color: "#57554E",
          }}
        >
          <span>{`pehle ${prefix}${fromVal.toFixed(decimals)}${unit}`}</span>
          <div
            style={{
              position: "absolute",
              left: -6,
              right: -6,
              top: "52%",
              height: 4,
              backgroundColor: REF_COLORS.red,
              borderRadius: 2,
            }}
          />
        </div>
      </div>

      {/* Vertical hairline divider */}
      <div
        style={{
          width: 3,
          height: 180,
          backgroundColor: REF_COLORS.divider,
          margin: "0 36px",
          flexShrink: 0,
        }}
      />

      {/* Right giant rolling number */}
      <div
        style={{
          flex: 1,
          textAlign: "center",
          fontFamily: REF_FONT,
          fontWeight: 800,
          fontSize: 112,
          color: numColor,
          fontVariantNumeric: "tabular-nums",
          letterSpacing: "-0.02em",
          lineHeight: 1,
        }}
      >
        {`${prefix}${value.toFixed(decimals)}${unit}`}
      </div>
    </div>
  );
};
