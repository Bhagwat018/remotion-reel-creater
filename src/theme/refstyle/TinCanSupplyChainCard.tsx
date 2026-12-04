import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { bob, countValue, exitFactor, popIn } from "./anim";
import { REF_COLORS, REF_FONT, resolveFracX, resolveFracY } from "./tokens";

export interface TinCanSupplyChainCardProps {
  title?: string;
  badge?: string;
  supplierLabel?: string;
  productLabel?: string;
  profitLabel?: string;
  profitSub?: string;
  x?: number;
  y?: number;
  startSec: number;
  endSec: number;
}

export const TinCanSupplyChainCard: React.FC<TinCanSupplyChainCardProps> = ({
  title = "STEEL TO TIN CAN ENGINE",
  badge = "+54% PAT JUMP",
  supplierLabel = "TATA STEEL",
  productLabel = "METAL TIN CANS",
  profitLabel = "₹7.09 Cr",
  profitSub = "Net Profit",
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
  const flowDash = (frame * 2.8) % 28;
  const { value: patVal } = countValue(frame, fps, startSec + 0.5, 1.2, 0, 7.09);

  return (
    <div
      style={{
        position: "absolute",
        left: resolveFracX(x),
        top: resolveFracY(y) + dy,
        transform: `translate(-50%, -50%) scale(${scale * Math.max(ex, 0.01)})`,
        opacity: opacity * ex,
        width: 920,
        height: 420,
        backgroundColor: REF_COLORS.chartcard,
        borderRadius: 24,
        boxShadow: "0 20px 34px rgba(28, 40, 38, 0.22)",
        padding: "26px 32px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        zIndex: 18,
      }}
    >
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 34, color: REF_COLORS.ink }}>
          {title}
        </span>
        <span
          style={{
            backgroundColor: REF_COLORS.pgreen,
            color: REF_COLORS.green,
            fontFamily: REF_FONT,
            fontWeight: 800,
            fontSize: 30,
            padding: "8px 18px",
            borderRadius: 12,
          }}
        >
          {badge}
        </span>
      </div>

      {/* 3-Node Horizontal Pipeline */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
        {/* Node 1: Tata Steel Raw Coil */}
        <div
          style={{
            flex: 1,
            backgroundColor: "#EFECE0",
            borderRadius: 18,
            padding: "20px 12px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 10,
          }}
        >
          <svg width="74" height="68" viewBox="0 0 74 68">
            <ellipse cx="37" cy="34" rx="22" ry="22" fill={REF_COLORS.navy} />
            <ellipse cx="37" cy="34" rx="14" ry="14" fill="#CED8F2" />
            <ellipse cx="37" cy="34" rx="6" ry="6" fill={REF_COLORS.navy} />
            <path d="M52 46 L68 56 L58 62 L44 52 Z" fill={REF_COLORS.navy} />
          </svg>
          <div style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 28, color: REF_COLORS.navy, textAlign: "center" }}>
            {supplierLabel}
          </div>
          <div style={{ fontFamily: REF_FONT, fontWeight: 700, fontSize: 24, color: "#57554E" }}>
            Raw Steel
          </div>
        </div>

        {/* Arrow 1 */}
        <svg width="46" height="24" viewBox="0 0 46 24" style={{ flexShrink: 0 }}>
          <line
            x1="2"
            y1="12"
            x2="32"
            y2="12"
            stroke={REF_COLORS.orange}
            strokeWidth="4"
            strokeDasharray="8 6"
            strokeDashoffset={-flowDash}
            strokeLinecap="round"
          />
          <polygon points="30,5 44,12 30,19" fill={REF_COLORS.orange} />
        </svg>

        {/* Node 2: Metal Tin Cans */}
        <div
          style={{
            flex: 1.08,
            backgroundColor: "#EFECE0",
            borderRadius: 18,
            padding: "20px 12px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 10,
          }}
        >
          <svg width="74" height="68" viewBox="0 0 74 68">
            <rect x="19" y="14" width="36" height="42" rx="6" fill={REF_COLORS.orange} />
            <ellipse cx="37" cy="14" rx="18" ry="6" fill="#FADF70" stroke={REF_COLORS.ink} strokeWidth="2.5" />
            <line x1="21" y1="28" x2="53" y2="28" stroke={REF_COLORS.offwhite} strokeWidth="2.5" opacity={0.8} />
            <line x1="21" y1="40" x2="53" y2="40" stroke={REF_COLORS.offwhite} strokeWidth="2.5" opacity={0.8} />
          </svg>
          <div style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 28, color: REF_COLORS.orange, textAlign: "center" }}>
            {productLabel}
          </div>
          <div style={{ fontFamily: REF_FONT, fontWeight: 700, fontSize: 24, color: "#57554E" }}>
            A J Packaging
          </div>
        </div>

        {/* Arrow 2 */}
        <svg width="46" height="24" viewBox="0 0 46 24" style={{ flexShrink: 0 }}>
          <line
            x1="2"
            y1="12"
            x2="32"
            y2="12"
            stroke={REF_COLORS.green}
            strokeWidth="4"
            strokeDasharray="8 6"
            strokeDashoffset={-flowDash}
            strokeLinecap="round"
          />
          <polygon points="30,5 44,12 30,19" fill={REF_COLORS.green} />
        </svg>

        {/* Node 3: Profit PAT */}
        <div
          style={{
            flex: 1,
            backgroundColor: REF_COLORS.pgreen,
            borderRadius: 18,
            padding: "20px 12px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
          }}
        >
          <div style={{ fontFamily: REF_FONT, fontWeight: 900, fontSize: 40, color: REF_COLORS.green, lineHeight: 1.05 }}>
            {patVal >= 7 ? profitLabel : `₹${patVal.toFixed(2)} Cr`}
          </div>
          <div style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 28, color: REF_COLORS.ink }}>
            {profitSub}
          </div>
          <div style={{ fontFamily: REF_FONT, fontWeight: 800, fontSize: 24, color: REF_COLORS.green }}>
            +54% YoY
          </div>
        </div>
      </div>
    </div>
  );
};
