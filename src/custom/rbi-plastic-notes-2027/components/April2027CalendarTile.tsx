import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useTickerNumber, useWordCue } from "../motion";

export const April2027CalendarTile: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const yearVal = useTickerNumber(elapsed, 2024, 2027, 20);
  const pulse = 1 + Math.sin(elapsed * 0.18) * 0.025;

  return (
    <div
      data-el="April2027CalendarTile"
      style={{
        position: "absolute",
        top: 524,
        left: 430,
        width: 554,
        height: 268,
        backgroundColor: PALETTE.jade,
        color: PALETTE.card,
        borderRadius: 30,
        border: `4px solid ${PALETTE.darkBorder}`,
        boxShadow: `8px 8px 0px ${PALETTE.darkBorder}`,
        padding: "28px 36px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        transform: `scale(${spr * pulse})`,
        opacity: spr,
      }}
    >
      <SfxTrigger file="ding.mp3" volume={0.16} />
      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.jadeSoft }}>
          UMMEED TIMELINE
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 64, fontWeight: 800, lineHeight: 1.05, fontVariantNumeric: "tabular-nums" }}>
          APRIL {yearVal}
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.jadeSoft, marginTop: 8 }}>
          FY 2027–28 Window
        </div>
      </div>
      <svg width="88" height="88" viewBox="0 0 88 88" style={{ flexShrink: 0 }}>
        <rect x="6" y="12" width="76" height="70" rx="16" fill={PALETTE.card} stroke={PALETTE.darkBorder} strokeWidth="4" />
        <rect x="6" y="12" width="76" height="22" rx="10" fill={PALETTE.ochre} />
        <text x="44" y="68" textAnchor="middle" fill={PALETTE.jade} fontFamily={FONT_HEADING} fontSize="28" fontWeight="800">APR</text>
      </svg>
    </div>
  );
};
