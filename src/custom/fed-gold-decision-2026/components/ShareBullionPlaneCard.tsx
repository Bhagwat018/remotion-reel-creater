import React from "react";
import { FED_PALETTE, FONT_BODY, FONT_DISPLAY } from "../theme";
import { FedSfx, useWordPop } from "../motion";

export const ShareBullionPlaneCard: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordPop(shotStart, triggerFrame, false, 0);
  if (!visible) return null;

  const glideY = Math.sin(elapsed * 0.2) * 8;

  return (
    <div
      data-el="ShareBullionPlaneCard"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 480,
        backgroundColor: FED_PALETTE.cobalt,
        color: FED_PALETTE.cardWhite,
        borderRadius: 34,
        border: `4px solid ${FED_PALETTE.lineBold}`,
        boxShadow: `10px 10px 0px ${FED_PALETTE.bullionBright}`,
        padding: 42,
        transform: `scale(${spr})`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 32,
      }}
    >
      <FedSfx file="whoosh.mp3" volume={0.14} />

      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: FED_PALETTE.bullionSoft }}>
          SHARE THIS CHECKLIST
        </div>
        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 60, fontWeight: 800, lineHeight: 1.06, marginTop: 12 }}>
          YE US DOST KO BHEJO
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 29, fontWeight: 600, color: FED_PALETTE.cobaltSoft, marginTop: 12 }}>
          Jo roz gold aur market dekhta hai
        </div>
      </div>

      {/* Vector Paper Plane */}
      <svg width="210" height="210" viewBox="0 0 210 210" style={{ transform: `translateY(${glideY}px)`, flexShrink: 0 }}>
        <polygon points="18,104 190,26 144,186 102,126" fill={FED_PALETTE.bullionBright} stroke={FED_PALETTE.cardWhite} strokeWidth="5" strokeLinejoin="round" />
        <line x1="102" y1="126" x2="190" y2="26" stroke={FED_PALETTE.inkDeep} strokeWidth="5" />
      </svg>
    </div>
  );
};
