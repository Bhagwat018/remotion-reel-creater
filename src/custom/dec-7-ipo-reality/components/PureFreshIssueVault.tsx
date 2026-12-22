import React from "react";
import { SfxHit, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

export const PureFreshIssueVault: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, 482);
  if (!visible) return null;

  const wheelRot = elapsed * 2.2;

  return (
    <div
      data-el="PureFreshIssueVault"
      style={{
        position: "absolute",
        top: SAFE.contentTop,
        left: SAFE.left,
        right: SAFE.right,
        padding: "36px 42px",
        borderRadius: 28,
        backgroundColor: PALETTE.jadeSoft,
        border: `3px solid ${PALETTE.jade}`,
        boxShadow: "0 12px 28px rgba(11, 138, 95, 0.14)",
        display: "flex",
        alignItems: "center",
        gap: 24,
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxHit file="whoosh.mp3" volume={0.14} />
      <svg width="96" height="96" viewBox="0 0 96 96" style={{ flexShrink: 0 }}>
        <rect x="6" y="6" width="84" height="84" rx="20" fill={PALETTE.surface} stroke={PALETTE.jade} strokeWidth="3" />
        <g transform={`translate(48, 48) rotate(${wheelRot})`}>
          <circle cx="0" cy="0" r="24" fill="none" stroke={PALETTE.jade} strokeWidth="4" />
          <line x1="-22" y1="0" x2="22" y2="0" stroke={PALETTE.ink} strokeWidth="3.5" />
          <line x1="0" y1="-22" x2="0" y2="22" stroke={PALETTE.ink} strokeWidth="3.5" />
          <circle cx="0" cy="0" r="7" fill={PALETTE.jade} />
        </g>
      </svg>
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 42, fontWeight: 800, color: PALETTE.jade, lineHeight: 1.1 }}>
          100% FRESH ISSUE
        </div>
        <div style={{ marginTop: 6, fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.ink }}>
          ₹175.50 Cr • ₹0 OFS • All Money for Growth
        </div>
      </div>
    </div>
  );
};
