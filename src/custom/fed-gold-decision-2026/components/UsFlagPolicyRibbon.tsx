import React from "react";
import { FED_PALETTE, FONT_BODY } from "../theme";
import { FedSfx, useWordPop } from "../motion";

export const UsFlagPolicyRibbon: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordPop(shotStart, triggerFrame, false, 0);
  if (!visible) return null;

  const blink = elapsed % 18 < 11 ? 1 : 0.35;

  return (
    <div
      data-el="UsFlagPolicyRibbon"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 128,
        backgroundColor: FED_PALETTE.cobalt,
        color: FED_PALETTE.cardWhite,
        borderRadius: 28,
        border: `4px solid ${FED_PALETTE.lineBold}`,
        padding: "0 40px",
        transform: `translateY(${(1 - spr) * -32}px) scale(${spr})`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <FedSfx file="pop.mp3" volume={0.12} />

      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <svg width="60" height="42" viewBox="0 0 60 42">
          <rect width="60" height="42" rx="6" fill={FED_PALETTE.cardWhite} />
          <rect y="0" width="60" height="6" fill={FED_PALETTE.ruby} />
          <rect y="12" width="60" height="6" fill={FED_PALETTE.ruby} />
          <rect y="24" width="60" height="6" fill={FED_PALETTE.ruby} />
          <rect y="36" width="60" height="6" fill={FED_PALETTE.ruby} />
          <rect width="28" height="22" rx="4" fill={FED_PALETTE.cobalt} />
          <circle cx="9" cy="7" r="2.2" fill={FED_PALETTE.cardWhite} />
          <circle cx="19" cy="7" r="2.2" fill={FED_PALETTE.cardWhite} />
          <circle cx="14" cy="14" r="2.2" fill={FED_PALETTE.cardWhite} />
        </svg>
        <span style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 700, letterSpacing: "0.02em" }}>
          AMERICA KA CENTRAL BANK
        </span>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ width: 14, height: 14, borderRadius: "50%", backgroundColor: FED_PALETTE.bullionBright, opacity: blink }} />
        <span style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: FED_PALETTE.bullionSoft }}>
          FOMC DEC 2026
        </span>
      </div>
    </div>
  );
};
