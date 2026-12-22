import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxAt, useWordTrigger } from "../motion";

export const AtombergSmartFanCard: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const spin = elapsed * 14;

  return (
    <div data-el="AtombergSmartFanCard" style={{ position: "absolute", top: 148, left: 0, width: 984, height: 480, transform: `scale(${settleScale})` }}>
      <SfxAt shotStart={shotStart} triggerFrame={triggerFrame} file="whoosh.mp3" volume={0.14} />
      <div style={{ backgroundColor: PALETTE.surface, border: `4px solid ${PALETTE.borderDark}`, borderRadius: 32, padding: 40, height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: `10px 10px 0px ${PALETTE.cobalt}` }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontFamily: FONT_HEADING, fontSize: 60, fontWeight: 800, color: PALETTE.ink }}>ATOMBERG</div>
            <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 700, color: PALETTE.muted }}>Smart Fans & Home Tech</div>
          </div>
          <svg width="110" height="110" viewBox="0 0 110 110" style={{ transform: `rotate(${spin}deg)` }}>
            <circle cx="55" cy="55" r="14" fill={PALETTE.cobalt} stroke={PALETTE.borderDark} strokeWidth="3" />
            <ellipse cx="55" cy="22" rx="11" ry="22" fill={PALETTE.violet} stroke={PALETTE.borderDark} strokeWidth="3" />
            <ellipse cx="83" cy="72" rx="11" ry="22" transform="rotate(120 83 72)" fill={PALETTE.violet} stroke={PALETTE.borderDark} strokeWidth="3" />
            <ellipse cx="27" cy="72" rx="11" ry="22" transform="rotate(240 27 72)" fill={PALETTE.violet} stroke={PALETTE.borderDark} strokeWidth="3" />
          </svg>
        </div>
        <div style={{ display: "flex", gap: 20 }}>
          {["BLDC Fans", "Kitchen Tech", "11 Dec Open"].map((t) => (
            <div key={t} style={{ flex: 1, backgroundColor: PALETTE.cobaltSoft, border: `2.5px solid ${PALETTE.borderDark}`, borderRadius: 16, padding: "16px 12px", textAlign: "center", fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.ink }}>
              {t}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
