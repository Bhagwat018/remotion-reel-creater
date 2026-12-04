import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { bob, exitFactor, popIn } from "./anim";
import { REF_COLORS, REF_FONT, resolveFracX, resolveFracY } from "./tokens";

export interface OfsRuleBreakerCardProps {
  ruleLabel?: string;
  ruleText?: string;
  breakerLabel?: string;
  breakerText?: string;
  brokeAt?: number;
  x?: number;
  y?: number;
  startSec: number;
  endSec: number;
}

export const OfsRuleBreakerCard: React.FC<OfsRuleBreakerCardProps> = ({
  ruleLabel = "MARKET BASIC RULE",
  ruleText = "100% OFS = DOOR BHAAGO!",
  breakerLabel = "ENCUBE ETHICALS",
  breakerText = "RULE POORI TARAH TOD DIYA! 🔥",
  brokeAt = 6.2,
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

  const isBroken = t >= brokeAt;
  const breakPop = isBroken ? popIn(frame, fps, brokeAt, 0.35) : { scale: 0, opacity: 0 };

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
      {/* Top Standard Market Rule Box */}
      <div
        style={{
          backgroundColor: "#EFECE0",
          borderRadius: 18,
          padding: "20px 26px",
          display: "flex",
          flexDirection: "column",
          gap: 10,
          position: "relative",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span
            style={{
              backgroundColor: REF_COLORS.ppink,
              color: REF_COLORS.red,
              fontFamily: REF_FONT,
              fontWeight: 800,
              fontSize: 26,
              padding: "6px 14px",
              borderRadius: 10,
            }}
          >
            {ruleLabel}
          </span>
          <span style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 26, color: "#57554E" }}>
            OLD RULE
          </span>
        </div>

        <div
          style={{
            fontFamily: REF_FONT,
            fontWeight: 900,
            fontSize: 40,
            color: isBroken ? "#9A978E" : REF_COLORS.red,
            textDecoration: isBroken ? "line-through" : "none",
            textDecorationThickness: "5px",
            textDecorationColor: REF_COLORS.red,
          }}
        >
          {ruleText}
        </div>
      </div>

      {/* Bottom Rule Broken Reveal */}
      <div
        style={{
          backgroundColor: REF_COLORS.pgreen,
          borderRadius: 18,
          padding: "20px 26px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          transform: `scale(${isBroken ? breakPop.scale : 0.92})`,
          opacity: isBroken ? breakPop.opacity : 0.25,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <span style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 28, color: REF_COLORS.navy }}>
            {breakerLabel}
          </span>
          <span style={{ fontFamily: REF_FONT, fontWeight: 900, fontSize: 38, color: REF_COLORS.green }}>
            {breakerText}
          </span>
        </div>

        {/* Pure-SVG Lightning Shield */}
        <svg width="64" height="64" viewBox="0 0 64 64">
          <circle cx="32" cy="32" r="28" fill={REF_COLORS.green} />
          <polygon points="36,12 18,35 31,35 28,52 46,29 33,29" fill={REF_COLORS.pyellow} />
        </svg>
      </div>
    </div>
  );
};
