import React from "react";
import { FED_PALETTE, FONT_BODY, FONT_DISPLAY } from "../theme";
import { FedSfx, useWordPop } from "../motion";

export const PollChoiceArena: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordPop(shotStart, triggerFrame, false, 0);
  if (!visible) return null;

  const pulse = 1 + Math.sin(elapsed * 0.22) * 0.03;

  return (
    <div
      data-el="PollChoiceArena"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 650,
        backgroundColor: FED_PALETTE.cardWhite,
        borderRadius: 34,
        border: `4px solid ${FED_PALETTE.lineBold}`,
        boxShadow: `10px 10px 0px ${FED_PALETTE.cobalt}`,
        padding: 40,
        transform: `scale(${spr})`,
        opacity: spr,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <FedSfx file="pop.mp3" volume={0.13} />

      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: FED_PALETTE.cobalt }}>
        COMMUNITY DEBATE • 1:00 AM IST
      </div>

      <div style={{ fontFamily: FONT_DISPLAY, fontSize: 56, fontWeight: 800, color: FED_PALETTE.inkDeep, lineHeight: 1.08 }}>
        WARSH SAKHT BOLENGE YA NARAM?
      </div>

      <div style={{ display: "flex", gap: 24 }}>
        <div
          style={{
            flex: 1,
            backgroundColor: FED_PALETTE.rubySoft,
            border: `4px solid ${FED_PALETTE.ruby}`,
            borderRadius: 24,
            padding: 30,
            textAlign: "center",
            transform: `scale(${pulse})`,
          }}
        >
          <div style={{ fontFamily: FONT_DISPLAY, fontSize: 44, fontWeight: 800, color: FED_PALETTE.ruby }}>
            SAKHT
          </div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: FED_PALETTE.inkDeep }}>
            Hawkish Tone
          </div>
        </div>
        <div
          style={{
            flex: 1,
            backgroundColor: FED_PALETTE.mintSoft,
            border: `4px solid ${FED_PALETTE.mint}`,
            borderRadius: 24,
            padding: 30,
            textAlign: "center",
            transform: `scale(${pulse})`,
          }}
        >
          <div style={{ fontFamily: FONT_DISPLAY, fontSize: 44, fontWeight: 800, color: FED_PALETTE.mint }}>
            NARAM
          </div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: FED_PALETTE.inkDeep }}>
            Dovish Pause Hint
          </div>
        </div>
      </div>
    </div>
  );
};
