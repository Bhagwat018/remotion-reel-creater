import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxHit, useWordTrigger } from "../motion";

export const ShareRatioLockBanner: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const glow = 1 + Math.sin(elapsed * 0.16) * 0.02;

  return (
    <div
      data-el="ShareRatioLockBanner"
      style={{
        position: "absolute",
        top: 605,
        left: 0,
        width: 984,
        height: 225,
        backgroundColor: PALETTE.forest,
        color: PALETTE.surface,
        borderRadius: 28,
        border: `4px solid ${PALETTE.borderDark}`,
        padding: 40,
        transform: `translateY(${(1 - spr) * 28}px) scale(${glow})`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <SfxHit file="pop.mp3" volume={0.14} />
      <div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 48, fontWeight: 700 }}>
          Har Rajya Ka Share Same Rahega
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.forestSoft, marginTop: 8 }}>
          Aabadi ke hisaab se seats nahi chheeni jayengi
        </div>
      </div>
      <svg width="86" height="86" viewBox="0 0 86 86" style={{ flexShrink: 0 }}>
        <rect x="4" y="4" width="78" height="78" rx="18" fill={PALETTE.marigoldSoft} />
        <path d="M 29 39 V 30 A 14 14 0 0 1 57 30 V 39" fill="none" stroke={PALETTE.forest} strokeWidth="6" strokeLinecap="round" />
        <rect x="23" y="39" width="40" height="30" rx="8" fill={PALETTE.forest} />
        <circle cx="43" cy="54" r="4.5" fill={PALETTE.marigoldSoft} />
      </svg>
    </div>
  );
};
