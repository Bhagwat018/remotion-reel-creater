import React from "react";
import { FONT_HEADING, PALETTE } from "../theme";
import { useWordTrigger } from "../motion";

export const LoanPayoffSeal: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const rot = -3 + Math.sin(elapsed * 0.14) * 2;

  return (
    <div
      data-el="LoanPayoffSeal"
      style={{
        position: "absolute",
        top: 682,
        left: 508,
        width: 476,
        height: 343,
        transform: `scale(${settleScale}) rotate(${rot}deg)`,
      }}
    >
      <div
        style={{
          backgroundColor: PALETTE.surface,
          border: `4px solid ${PALETTE.borderDark}`,
          borderRadius: 30,
          padding: 36,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          boxShadow: `8px 8px 0px ${PALETTE.borderDark}`,
        }}
      >
        <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 800, color: PALETTE.ink }}>
          DEBT FIRST
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 32, fontWeight: 700, color: PALETTE.vermilion, marginTop: 10 }}>
          GROWTH SECOND
        </div>
      </div>
    </div>
  );
};
