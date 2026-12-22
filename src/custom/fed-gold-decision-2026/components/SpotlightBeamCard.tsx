import React from "react";
import { FED_PALETTE, FONT_BODY, FONT_DISPLAY } from "../theme";
import { FedSfx, useWordPop } from "../motion";

export const SpotlightBeamCard: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordPop(shotStart, triggerFrame, false, 1);
  if (!visible) return null;

  const micPulse = 1 + Math.sin(elapsed * 0.25) * 0.06;

  return (
    <div
      data-el="SpotlightBeamCard"
      style={{
        position: "absolute",
        top: 486,
        left: 0,
        width: 984,
        height: 504,
        backgroundColor: FED_PALETTE.bullionSoft,
        borderRadius: 34,
        border: `4px solid ${FED_PALETTE.lineBold}`,
        padding: 42,
        transform: `translateY(${(1 - spr) * 32}px) scale(${spr})`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 32,
      }}
    >
      <FedSfx file="whoosh.mp3" volume={0.14} />

      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: FED_PALETTE.bullion }}>
          PRESS CONFERENCE SPOTLIGHT
        </div>
        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 58, fontWeight: 800, color: FED_PALETTE.inkDeep, lineHeight: 1.08 }}>
          FED CHAIR KI TONE DECIDE KAREGI
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: FED_PALETTE.inkSlate }}>
          30 minutes baad asli action
        </div>
      </div>

      {/* Custom Vector Broadcast Mic */}
      <svg width="200" height="240" viewBox="0 0 200 240" style={{ transform: `scale(${micPulse})`, flexShrink: 0 }}>
        <rect x="68" y="24" width="64" height="108" rx="32" fill={FED_PALETTE.cobalt} stroke={FED_PALETTE.lineBold} strokeWidth="5" />
        <line x1="68" y1="62" x2="132" y2="62" stroke={FED_PALETTE.bullionBright} strokeWidth="4" />
        <line x1="68" y1="90" x2="132" y2="90" stroke={FED_PALETTE.bullionBright} strokeWidth="4" />
        <path d="M 44 104 A 56 56 0 0 0 156 104" fill="none" stroke={FED_PALETTE.lineBold} strokeWidth="6" strokeLinecap="round" />
        <line x1="100" y1="160" x2="100" y2="208" stroke={FED_PALETTE.lineBold} strokeWidth="7" strokeLinecap="round" />
        <rect x="58" y="206" width="84" height="16" rx="8" fill={FED_PALETTE.bullion} stroke={FED_PALETTE.lineBold} strokeWidth="4" />
      </svg>
    </div>
  );
};
