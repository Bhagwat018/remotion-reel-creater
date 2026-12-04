import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { bob, countValue, exitFactor, popIn } from "./anim";
import { REF_COLORS, REF_FONT, resolveFracX, resolveFracY } from "./tokens";

export interface SingleClientTrapCardProps {
  title?: string;
  clientName?: string;
  minPct?: number;
  maxPct?: number;
  warningText?: string;
  x?: number;
  y?: number;
  startSec: number;
  endSec: number;
}

export const SingleClientTrapCard: React.FC<SingleClientTrapCardProps> = ({
  title = "ASLI TWIST: ONE-CLIENT TRAP!",
  clientName = "JK TYRE",
  minPct = 55,
  maxPct = 85,
  warningText = "1 ORDER KAM = BUSINESS HIL SAKTA HAI!",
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
  const { progress } = countValue(frame, fps, startSec + 0.2, 1.3, 0, maxPct);
  const fillWidth = Math.round(progress * maxPct);
  const rotDeg = (frame * 2.2) % 360;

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
            padding: "6px 16px",
            borderRadius: 10,
          }}
        >
          HIGH RISK
        </span>
      </div>

      {/* Main Client Focus Card */}
      <div
        style={{
          backgroundColor: "#EFECE0",
          borderRadius: 18,
          padding: "22px 26px",
          display: "flex",
          alignItems: "center",
          gap: 28,
        }}
      >
        {/* Rotating Pure-Vector Rubber Tire Icon */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, width: 170 }}>
          <svg width="110" height="110" viewBox="0 0 110 110" style={{ transform: `rotate(${rotDeg}deg)` }}>
            <circle cx="55" cy="55" r="46" fill={REF_COLORS.ink} />
            <circle cx="55" cy="55" r="28" fill="#D5D8DC" />
            <circle cx="55" cy="55" r="10" fill={REF_COLORS.red} />
            {[0, 60, 120, 180, 240, 300].map((a) => (
              <line
                key={a}
                x1="55"
                y1="55"
                x2={55 + 26 * Math.cos((a * Math.PI) / 180)}
                y2={55 + 26 * Math.sin((a * Math.PI) / 180)}
                stroke={REF_COLORS.ink}
                strokeWidth="4.5"
                strokeLinecap="round"
              />
            ))}
          </svg>
          <span
            style={{
              backgroundColor: REF_COLORS.pyellow,
              color: REF_COLORS.ink,
              fontFamily: REF_FONT,
              fontWeight: 900,
              fontSize: 28,
              padding: "4px 14px",
              borderRadius: 8,
            }}
          >
            {clientName}
          </span>
        </div>

        {/* Right Dependency Meter */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ fontFamily: REF_FONT, fontWeight: 900, fontSize: 54, color: REF_COLORS.red, lineHeight: 1.0 }}>
            {minPct}% – {maxPct}%
          </div>
          <div style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 30, color: REF_COLORS.ink }}>
            KAMAI SIRF EK CUSTOMER SE!
          </div>

          {/* Segmented Horizontal Dependency Bar */}
          <div
            style={{
              width: "100%",
              height: 36,
              backgroundColor: "#D7D3C5",
              borderRadius: 10,
              overflow: "hidden",
              display: "flex",
            }}
          >
            <div
              style={{
                width: `${fillWidth}%`,
                height: "100%",
                backgroundColor: REF_COLORS.red,
                borderRadius: 10,
              }}
            />
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: REF_FONT, fontWeight: 700, fontSize: 24, color: "#57554E" }}>
            <span>JK Tyre Share (55–85%)</span>
            <span>Others</span>
          </div>
        </div>
      </div>

      {/* Bottom Hazard Strip */}
      <div
        style={{
          backgroundColor: REF_COLORS.red,
          color: REF_COLORS.offwhite,
          borderRadius: 12,
          padding: "10px 20px",
          fontFamily: REF_FONT,
          fontWeight: 800,
          fontSize: 27,
          textAlign: "center",
        }}
      >
        {warningText}
      </div>
    </div>
  );
};
