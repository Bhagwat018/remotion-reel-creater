import React from "react";
import { FED_PALETTE, FONT_BODY, FONT_DISPLAY } from "../theme";
import { FedSfx, useWordPop } from "../motion";

export const PressTimeOneAmSeal: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr, floatY } = useWordPop(shotStart, triggerFrame, false, 0);
  if (!visible) return null;

  const blink = elapsed % 16 < 10 ? 1 : 0.3;

  return (
    <div
      data-el="PressTimeOneAmSeal"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 430,
        height: 990,
        backgroundColor: FED_PALETTE.cobalt,
        color: FED_PALETTE.cardWhite,
        borderRadius: 34,
        border: `4px solid ${FED_PALETTE.lineBold}`,
        boxShadow: `10px 10px 0px ${FED_PALETTE.bullionBright}`,
        padding: 40,
        transform: `translateY(${floatY}px) scale(${spr})`,
        opacity: spr,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        textAlign: "center",
      }}
    >
      <FedSfx file="ding.mp3" volume={0.14} />

      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ width: 14, height: 14, borderRadius: "50%", backgroundColor: FED_PALETTE.ruby, opacity: blink }} />
        <span style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: FED_PALETTE.bullionSoft }}>
          PRESS MEET
        </span>
      </div>

      <svg width="240" height="240" viewBox="0 0 240 240">
        <circle cx="120" cy="120" r="102" fill={FED_PALETTE.cardWhite} stroke={FED_PALETTE.bullionBright} strokeWidth="8" />
        <line x1="120" y1="120" x2="146" y2="70" stroke={FED_PALETTE.inkDeep} strokeWidth="9" strokeLinecap="round" />
        <line x1="120" y1="120" x2="120" y2="38" stroke={FED_PALETTE.ruby} strokeWidth="6" strokeLinecap="round" />
        <circle cx="120" cy="120" r="10" fill={FED_PALETTE.bullion} />
      </svg>

      <div>
        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 88, fontWeight: 800, color: FED_PALETTE.bullionSoft, lineHeight: 0.95 }}>
          1:00
        </div>
        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 48, fontWeight: 800, marginTop: 8 }}>
          AM IST
        </div>
      </div>

      <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: FED_PALETTE.cobaltSoft }}>
        2:30 PM ET • Live Q&A
      </div>
    </div>
  );
};
