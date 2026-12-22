import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { ScheduledSfx, ShieldCardFrame, useWordTrigger } from "../motion";

export const SmallScamUmbrellaHero: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 939,
  triggerFrame = 949,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const dropY = (elapsed * 5) % 40;

  return (
    <div
      data-el="SmallScamUmbrellaHero"
      style={{
        position: "absolute",
        top: 496,
        left: 0,
        right: 0,
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="whoosh.mp3" />
      <ShieldCardFrame accent={PALETTE.cerulean} style={{ height: 340, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 28 }}>
        <svg width={210} height={210} viewBox="0 0 210 210" style={{ flexShrink: 0 }}>
          {/* Scam rain arrows deflected */}
          <line x1="40" y1={14 + dropY * 0.4} x2="40" y2={38 + dropY * 0.4} stroke={PALETTE.vermilion} strokeWidth={5} strokeLinecap="round" />
          <line x1="170" y1={18 + dropY * 0.4} x2="170" y2={42 + dropY * 0.4} stroke={PALETTE.vermilion} strokeWidth={5} strokeLinecap="round" />
          {/* Protective Umbrella */}
          <path d="M24 108 C24 52, 186 52, 186 108 Z" fill={PALETTE.cerulean} stroke={PALETTE.borderDark} strokeWidth={5} />
          <path d="M105 108 V162 C105 174, 88 176, 84 166" fill="none" stroke={PALETTE.ink} strokeWidth={7} strokeLinecap="round" />
          {/* Protected Rupee Coin */}
          <circle cx="148" cy="150" r="28" fill={PALETTE.jadeSoft} stroke={PALETTE.jade} strokeWidth={4} />
          <text x="148" y="160" textAnchor="middle" fill={PALETTE.jade} fontFamily={FONT_HEADING} fontSize="28" fontWeight="800">
            ₹
          </text>
        </svg>

        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.cerulean }}>
            SMALL-VALUE PROTECTION
          </div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 50, fontWeight: 800, color: PALETTE.ink, lineHeight: 1.1, marginTop: 8 }}>
            Chhote Scam Mein Galti Par Bhi Bachat
          </div>
        </div>
      </ShieldCardFrame>
    </div>
  );
};
