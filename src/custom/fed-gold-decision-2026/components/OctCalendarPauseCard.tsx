import React from "react";
import { FED_PALETTE, FONT_BODY, FONT_DISPLAY } from "../theme";
import { FedSfx, useWordPop } from "../motion";

export const OctCalendarPauseCard: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, spr, floatY } = useWordPop(shotStart, triggerFrame, false, 1);
  if (!visible) return null;

  return (
    <div
      data-el="OctCalendarPauseCard"
      style={{
        position: "absolute",
        top: 186,
        left: 0,
        width: 470,
        height: 510,
        backgroundColor: FED_PALETTE.cardWhite,
        borderRadius: 34,
        border: `4px solid ${FED_PALETTE.lineBold}`,
        boxShadow: `10px 10px 0px ${FED_PALETTE.cobalt}`,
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
      <FedSfx file="page-turn.wav" volume={0.14} />

      <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: FED_PALETTE.cobalt }}>
        LAST FOMC MEETING
      </div>

      {/* Calendar + Pause Symbol SVG */}
      <svg width="210" height="190" viewBox="0 0 210 190">
        <rect x="20" y="24" width="170" height="148" rx="22" fill={FED_PALETTE.bgMist} stroke={FED_PALETTE.lineBold} strokeWidth="5" />
        <rect x="20" y="24" width="170" height="44" rx="16" fill={FED_PALETTE.cobalt} />
        <text x="105" y="54" textAnchor="middle" fill={FED_PALETTE.cardWhite} fontFamily={FONT_DISPLAY} fontSize="24" fontWeight="800">
          OCT 28
        </text>
        <rect x="78" y="92" width="18" height="54" rx="5" fill={FED_PALETTE.cobalt} />
        <rect x="114" y="92" width="18" height="54" rx="5" fill={FED_PALETTE.cobalt} />
      </svg>

      <div>
        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 48, fontWeight: 800, color: FED_PALETTE.inkDeep }}>
          RATE PAUSE
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: FED_PALETTE.inkSlate }}>
          3.75%–4.00% Held
        </div>
      </div>
    </div>
  );
};
