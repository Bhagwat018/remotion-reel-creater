import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { useWordTrigger } from "../motion";

export const LoopBackArcCue: React.FC<{ shotStart: number; triggerFrame: number }> = ({ shotStart, triggerFrame }) => {
  const { visible, elapsed, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const spin = elapsed * 6;

  return (
    <div data-el="LoopBackArcCue" style={{ position: "absolute", top: 530, left: 0, width: 984, height: 420, transform: `scale(${settleScale})` }}>
      <div style={{ backgroundColor: PALETTE.surface, border: `4px solid ${PALETTE.borderDark}`, borderRadius: 32, padding: 44, height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", boxShadow: `8px 8px 0px ${PALETTE.violet}` }}>
        <div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 42, fontWeight: 800, color: PALETTE.ink }}>3 Bade IPOs:</div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.muted, marginTop: 8 }}>Paisa Kahan Jayega? ↻</div>
        </div>
        <svg width="120" height="120" viewBox="0 0 120 120" style={{ transform: `rotate(${spin}deg)` }}>
          <circle cx="60" cy="60" r="44" fill="none" stroke={PALETTE.violet} strokeWidth="10" strokeDasharray="210 70" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
};
