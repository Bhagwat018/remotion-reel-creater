import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useWordCue } from "../motion";

export const RuleThreeSecurityPill: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const dot = 0.45 + 0.55 * Math.abs(Math.sin(elapsed * 0.25));

  return (
    <div
      data-el="RuleThreeSecurityPill"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 792,
        pointerEvents: "none",
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxTrigger file="pop.mp3" volume={0.14} />
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 984,
          height: 210,
          backgroundColor: PALETTE.darkBorder,
          color: PALETTE.card,
          borderRadius: 30,
          border: `4px solid ${PALETTE.vermilion}`,
          boxShadow: `8px 8px 0px ${PALETTE.vermilion}`,
          padding: "30px 40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 14, height: 14, borderRadius: "50%", backgroundColor: PALETTE.vermilion, opacity: dot }} />
            <span style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 700, color: PALETTE.vermilionSoft }}>
              NIYAM #3 • COUNTERFEIT ALERT
            </span>
          </div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 54, fontWeight: 800, marginTop: 6 }}>
            Nakli Note Se Bachein!
          </div>
        </div>
        <div style={{ backgroundColor: PALETTE.vermilion, padding: "14px 26px", borderRadius: 18, fontFamily: FONT_HEADING, fontSize: 32, fontWeight: 800 }}>
          ALERT
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 234,
          left: 0,
          width: 350,
          height: 558,
          backgroundColor: PALETTE.cardAlt,
          borderRadius: 30,
          border: `4px solid ${PALETTE.darkBorder}`,
          padding: 36,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 700, color: PALETTE.vermilion }}>
          SHURUATI KHATRA
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 38, fontWeight: 800, color: PALETTE.ink, lineHeight: 1.15 }}>
          Naye Design Ka Galat Fayda
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 600, color: PALETTE.muted }}>
          Jaldi mein bina dekhe note lene se bachein
        </div>
      </div>
    </div>
  );
};
