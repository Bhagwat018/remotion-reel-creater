import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE, TYPE_SCALE } from "../theme";
import { ScheduledSfx, ShieldCardFrame, useWordTrigger } from "../motion";

export const EducationalShieldBox: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 1113,
  triggerFrame = 1113,
}) => {
  const { visible, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  return (
    <div
      data-el="EducationalShieldBox"
      style={{
        position: "absolute",
        top: 380,
        left: 0,
        right: 0,
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="pop.mp3" />
      <ShieldCardFrame accent={PALETTE.cerulean} style={{ height: 340, display: "flex", alignItems: "center", gap: 32 }}>
        <svg width={130} height={140} viewBox="0 0 130 140" style={{ flexShrink: 0 }}>
          <path d="M65 8 L118 30 V74 C118 106 94 128 65 136 C36 128 12 106 12 74 V30 Z" fill={PALETTE.ceruleanSoft} stroke={PALETTE.borderDark} strokeWidth={5} />
          <text x="65" y="88" textAnchor="middle" fill={PALETTE.cerulean} fontFamily={FONT_HEADING} fontSize="48" fontWeight="800">
            i
          </text>
        </svg>
        <div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.cerulean, letterSpacing: TYPE_SCALE.tracking }}>
            EDUCATIONAL PURPOSE ONLY
          </div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 50, fontWeight: 800, color: PALETTE.ink, lineHeight: 1.12, marginTop: 10 }}>
            Ye Sirf Jankari Hai, Koi Salah Nahi
          </div>
        </div>
      </ShieldCardFrame>
    </div>
  );
};
