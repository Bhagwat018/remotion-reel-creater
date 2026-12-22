import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxAt, useWordTrigger } from "../motion";

export const OyoEntityHospitalityCard: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const keyFloat = Math.sin(elapsed * 0.16) * 6;

  return (
    <div
      data-el="OyoEntityHospitalityCard"
      style={{
        position: "absolute",
        top: 148,
        left: 0,
        width: 984,
        height: 440,
        transform: `scale(${settleScale})`,
      }}
    >
      <SfxAt shotStart={shotStart} triggerFrame={triggerFrame} file="ding.mp3" volume={0.14} />
      <div
        style={{
          backgroundColor: PALETTE.surface,
          border: `4px solid ${PALETTE.borderDark}`,
          borderRadius: 32,
          padding: 40,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          boxShadow: `10px 10px 0px ${PALETTE.violet}`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontFamily: FONT_HEADING, fontSize: 64, fontWeight: 800, color: PALETTE.violet }}>
              OYO
            </div>
            <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 700, color: PALETTE.ink }}>
              Oravel Stays Limited
            </div>
          </div>
          <svg width="96" height="96" viewBox="0 0 96 96" style={{ transform: `translateY(${keyFloat}px)` }}>
            <rect width="96" height="96" rx="24" fill={PALETTE.violetSoft} stroke={PALETTE.borderDark} strokeWidth="4" />
            <path d="M24 62 V38 L48 22 L72 38 V62 Z" fill={PALETTE.violet} stroke={PALETTE.borderDark} strokeWidth="3" />
            <rect x="40" y="46" width="16" height="16" fill={PALETTE.surface} />
          </svg>
        </div>

        <div style={{ display: "flex", gap: 20 }}>
          {["Global Stays", "100% Fresh", "₹3350 Crore"].map((t) => (
            <div
              key={t}
              style={{
                flex: 1,
                backgroundColor: PALETTE.violetSoft,
                border: `2.5px solid ${PALETTE.borderDark}`,
                borderRadius: 16,
                padding: "16px 12px",
                textAlign: "center",
                fontFamily: FONT_BODY,
                fontSize: 26,
                fontWeight: 700,
                color: PALETTE.ink,
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
