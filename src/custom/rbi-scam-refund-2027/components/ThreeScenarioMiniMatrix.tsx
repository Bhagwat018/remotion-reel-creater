import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { ScheduledSfx, useWordTrigger } from "../motion";

export const ThreeScenarioMiniMatrix: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 939,
  triggerFrame = 982,
}) => {
  const { visible, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const rows = [
    { label: "1. Aapki Galti (≤₹50k)", val: "85% / ₹25k", col: PALETTE.tangerine, bg: PALETTE.tangerineSoft },
    { label: "2. Bank Ki Galti", val: "100% Refund", col: PALETTE.jade, bg: PALETTE.jadeSoft },
    { label: "3. App / Network (5d)", val: "100% Refund", col: PALETTE.cerulean, bg: PALETTE.ceruleanSoft },
  ];

  return (
    <div
      data-el="ThreeScenarioMiniMatrix"
      style={{
        position: "absolute",
        top: 866,
        left: 0,
        right: 0,
        display: "flex",
        flexDirection: "column",
        gap: 16,
        transform: `translateY(${interpolate(spr, [0, 1], [70, 0])}px)`,
        opacity: spr,
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="pop.mp3" />
      {rows.map((r) => (
        <div
          key={r.label}
          style={{
            backgroundColor: PALETTE.cardBg,
            border: `3.5px solid ${PALETTE.borderDark}`,
            borderRadius: 20,
            padding: "18px 32px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 700, color: PALETTE.ink }}>
            {r.label}
          </span>
          <span style={{ backgroundColor: r.bg, color: r.col, borderRadius: 12, padding: "8px 20px", fontFamily: FONT_HEADING, fontSize: 28, fontWeight: 800 }}>
            {r.val}
          </span>
        </div>
      ))}
    </div>
  );
};
