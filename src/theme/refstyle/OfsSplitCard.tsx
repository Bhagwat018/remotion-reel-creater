import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { bob, countValue, exitFactor, popIn } from "./anim";
import { REF_COLORS, REF_FONT, resolveFracX, resolveFracY } from "./tokens";

export interface OfsSplitCardProps {
  title?: string;
  ofsPct?: number;
  freshPct?: number;
  ofsValue?: string;
  freshValue?: string;
  ofsLabel?: string;
  freshLabel?: string;
  stripText?: string;
  stripAt?: number;
  x?: number;
  y?: number;
  startSec: number;
  endSec: number;
}

/** Issue-size split that SHOWS the claim: e.g. 70% OFS (promoters exit) vs 30% fresh, plus a red risk strip. */
export const OfsSplitCard: React.FC<OfsSplitCardProps> = ({
  title = "PROMOTER EXIT ALERT",
  ofsPct = 70,
  freshPct = 30,
  ofsValue = "70%+",
  freshValue = "30%",
  ofsLabel = "OFS: PROMOTER BECH RAHE",
  freshLabel = "FRESH: COMPANY KO PAISA",
  stripText = "+ NET LOSS HISTORY = RED FLAG",
  stripAt,
  x = 0.5,
  y = 0.35,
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
  const { progress } = countValue(frame, fps, startSec + 0.25, 1.0, 0, 1);
  const total = Math.max(ofsPct + freshPct, 1);
  const ofsW = (ofsPct / total) * 100 * progress;
  const freshW = (freshPct / total) * 100 * progress;
  const stripStart = stripAt ?? startSec + 1.4;
  const strip = t >= stripStart ? popIn(frame, fps, stripStart, 0.35) : { scale: 0.9, opacity: 0.0 };

  return (
    <div
      style={{
        position: "absolute",
        left: resolveFracX(x),
        top: resolveFracY(y) + dy,
        transform: `translate(-50%, -50%) scale(${scale * Math.max(ex, 0.01)})`,
        opacity: opacity * ex,
        width: 940,
        height: 520,
        backgroundColor: REF_COLORS.chartcard,
        borderRadius: 28,
        boxShadow: "0 22px 36px rgba(28, 40, 38, 0.24)",
        padding: "28px 36px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        zIndex: 18,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 36, color: REF_COLORS.ink }}>{title}</span>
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
          RISK
        </span>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontFamily: REF_FONT, fontWeight: 900, fontSize: 130, lineHeight: 1, color: REF_COLORS.red }}>
            {ofsValue}
          </span>
          <span style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 27, color: REF_COLORS.red }}>{ofsLabel}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
          <span style={{ fontFamily: REF_FONT, fontWeight: 900, fontSize: 96, lineHeight: 1, color: REF_COLORS.green }}>
            {freshValue}
          </span>
          <span style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 27, color: REF_COLORS.green }}>{freshLabel}</span>
        </div>
      </div>

      <div style={{ display: "flex", height: 64, borderRadius: 18, overflow: "hidden", backgroundColor: "#DCD8C9" }}>
        <div style={{ width: `${ofsW}%`, backgroundColor: REF_COLORS.red }} />
        <div style={{ width: `${freshW}%`, backgroundColor: REF_COLORS.green }} />
      </div>

      <div
        style={{
          backgroundColor: REF_COLORS.red,
          color: REF_COLORS.offwhite,
          borderRadius: 16,
          padding: "16px 24px",
          fontFamily: REF_FONT,
          fontWeight: 800,
          fontSize: 34,
          textAlign: "center",
          transform: `scale(${strip.scale})`,
          opacity: strip.opacity,
        }}
      >
        {stripText}
      </div>
    </div>
  );
};
