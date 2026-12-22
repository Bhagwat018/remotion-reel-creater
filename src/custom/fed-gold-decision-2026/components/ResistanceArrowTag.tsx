import React from "react";
import { FED_PALETTE, FONT_BODY, FONT_DISPLAY } from "../theme";
import { FedSfx, useWordPop } from "../motion";

export const ResistanceArrowTag: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordPop(shotStart, triggerFrame, false, 3);
  if (!visible) return null;

  const bounce = Math.abs(Math.sin(elapsed * 0.22)) * 12;

  return (
    <div
      data-el="ResistanceArrowTag"
      style={{
        position: "absolute",
        top: 742,
        left: 510,
        width: 474,
        height: 248,
        backgroundColor: FED_PALETTE.cobalt,
        color: FED_PALETTE.cardWhite,
        borderRadius: 32,
        border: `4px solid ${FED_PALETTE.lineBold}`,
        padding: 40,
        transform: `translateX(${(1 - spr) * 36}px) scale(${spr})`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 18,
      }}
    >
      <FedSfx file="click.mp3" volume={0.12} />

      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: FED_PALETTE.bullionSoft }}>
          TRADING TIGHT
        </div>
        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 48, fontWeight: 800 }}>
          CAUTIOUS
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 600, color: FED_PALETTE.cobaltSoft }}>
          Source: Reuters / FXNX
        </div>
      </div>

      <svg width="72" height="100" viewBox="0 0 72 100" style={{ transform: `translateY(${bounce}px)`, flexShrink: 0 }}>
        <line x1="10" y1="14" x2="62" y2="14" stroke={FED_PALETTE.rubySoft} strokeWidth="6" strokeLinecap="round" />
        <path d="M 36 28 L 36 86 M 18 68 L 36 88 L 54 68" fill="none" stroke={FED_PALETTE.bullionBright} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
};
