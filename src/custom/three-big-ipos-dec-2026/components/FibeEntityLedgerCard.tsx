import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxAt, useWordTrigger } from "../motion";

export const FibeEntityLedgerCard: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const pulse = 1 + Math.sin(elapsed * 0.16) * 0.02;

  return (
    <div
      data-el="FibeEntityLedgerCard"
      style={{
        position: "absolute",
        top: 148,
        left: 0,
        width: 984,
        height: 440,
        transform: `scale(${settleScale})`,
      }}
    >
      <SfxAt shotStart={shotStart} triggerFrame={triggerFrame} file="whoosh.mp3" volume={0.14} />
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
          boxShadow: `10px 10px 0px ${PALETTE.cobalt}`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontFamily: FONT_HEADING, fontSize: 64, fontWeight: 800, color: PALETTE.cobalt }}>
              FIBE
            </div>
            <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 700, color: PALETTE.ink }}>
              Social Worth Technologies
            </div>
          </div>
          <svg width="96" height="96" viewBox="0 0 96 96" style={{ transform: `scale(${pulse})` }}>
            <rect width="96" height="96" rx="24" fill={PALETTE.cobaltSoft} stroke={PALETTE.borderDark} strokeWidth="4" />
            <circle cx="34" cy="36" r="8" fill={PALETTE.cobalt} />
            <circle cx="62" cy="36" r="8" fill={PALETTE.violet} />
            <circle cx="48" cy="60" r="8" fill={PALETTE.vermilion} />
          </svg>
        </div>

        <div style={{ display: "flex", gap: 20 }}>
          {["Digital Loans", "NBFC Arm", "Consumer App"].map((t) => (
            <div
              key={t}
              style={{
                flex: 1,
                backgroundColor: PALETTE.cobaltSoft,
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
