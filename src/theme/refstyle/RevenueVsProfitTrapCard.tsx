import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { bob, countValue, exitFactor, popIn } from "./anim";
import { REF_COLORS, REF_FONT, resolveFracX, resolveFracY } from "./tokens";

export interface RevenueVsProfitTrapCardProps {
  title?: string;
  revenueCr?: number;
  profitCr?: number;
  marginPct?: number;
  x?: number;
  y?: number;
  startSec: number;
  endSec: number;
}

export const RevenueVsProfitTrapCard: React.FC<RevenueVsProfitTrapCardProps> = ({
  title = "DHANDHA vs NET PROFIT",
  revenueCr = 310,
  profitCr = 5,
  marginPct = 1.63,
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

  const { value: curMargin, progress: prog } = countValue(frame, fps, startSec + 0.3, 1.3, 0, marginPct);
  const revBarH = Math.round(170 * Math.min(1, prog * 1.4));
  const profitBarH = Math.max(10, Math.round((profitCr / revenueCr) * 170 * prog));
  const pulse = 1 + 0.06 * Math.sin(frame * 0.28);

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
            fontWeight: 900,
            fontSize: 30,
            padding: "8px 18px",
            borderRadius: 12,
            transform: `scale(${pulse})`,
          }}
        >
          SIRF {curMargin.toFixed(2)}% MARGIN
        </span>
      </div>

      {/* Bar Comparison Arena */}
      <div
        style={{
          backgroundColor: "#EFECE0",
          borderRadius: 18,
          padding: "18px 36px",
          flex: 1,
          marginTop: 16,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
        }}
      >
        {/* Revenue Bar */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, width: 250 }}>
          <div style={{ fontFamily: REF_FONT, fontWeight: 900, fontSize: 42, color: REF_COLORS.navy }}>
            ₹{revenueCr} Cr
          </div>
          <div
            style={{
              width: 140,
              height: revBarH,
              backgroundColor: REF_COLORS.navy,
              borderRadius: "14px 14px 6px 6px",
              boxShadow: "0 10px 20px rgba(28, 46, 130, 0.24)",
            }}
          />
          <div style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 25, color: REF_COLORS.ink }}>
            TOTAL DHANDHA
          </div>
        </div>

        {/* Center Drain Arrow */}
        <div
          style={{
            alignSelf: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
            width: 240,
          }}
        >
          <div style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 25, color: "#57554E" }}>
            COSTS KE BAAD
          </div>
          <svg width="160" height="36" viewBox="0 0 160 36">
            <line x1="12" y1="18" x2="132" y2="18" stroke={REF_COLORS.red} strokeWidth="5" strokeDasharray="10 7" />
            <polygon points="128,8 150,18 128,28" fill={REF_COLORS.red} />
          </svg>
          <div
            style={{
              backgroundColor: REF_COLORS.red,
              color: REF_COLORS.offwhite,
              fontFamily: REF_FONT,
              fontWeight: 900,
              fontSize: 30,
              padding: "6px 18px",
              borderRadius: 10,
            }}
          >
            {marginPct}% NET
          </div>
        </div>

        {/* Net Profit Micro Bar */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, width: 250 }}>
          <div style={{ fontFamily: REF_FONT, fontWeight: 900, fontSize: 44, color: REF_COLORS.red }}>
            Sirf ₹{profitCr} Cr
          </div>
          <div
            style={{
              width: 140,
              height: 170,
              backgroundColor: "#E4E8EB",
              borderRadius: 14,
              display: "flex",
              alignItems: "flex-end",
              overflow: "hidden",
              border: `3px dashed ${REF_COLORS.red}`,
            }}
          >
            <div
              style={{
                width: "100%",
                height: profitBarH,
                backgroundColor: REF_COLORS.red,
              }}
            />
          </div>
          <div style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 25, color: REF_COLORS.red }}>
            NET PROFIT BACHA
          </div>
        </div>
      </div>
    </div>
  );
};
