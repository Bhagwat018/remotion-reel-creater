import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { EditorialCard, WordRevealBox } from "./MotionPrimitives";

export const OverdueStopValve: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="OverdueStopValve"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="right"
    sfx="click.mp3"
    style={{ top: 260, right: 0, width: 390, height: 806 }}
  >
    {({ elapsed }) => {
      const turn = interpolate(elapsed, [0, 18], [0, 45], { extrapolateRight: "clamp" });
      return (
        <EditorialCard accent={PALETTE.ochre} bg={PALETTE.surfaceWarm} style={{ height: "100%", justifyContent: "space-between", alignItems: "center", textAlign: "center" }}>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 32, fontWeight: 800, color: PALETTE.flame }}>
            NPA CONTROL
          </div>

          <svg width="220" height="220" viewBox="0 0 220 220" style={{ transform: `rotate(${turn}deg)` }}>
            <circle cx="110" cy="110" r="88" fill="none" stroke={PALETTE.flame} strokeWidth="18" />
            <line x1="110" y1="22" x2="110" y2="198" stroke={PALETTE.borderInk} strokeWidth="14" strokeLinecap="round" />
            <line x1="22" y1="110" x2="198" y2="110" stroke={PALETTE.borderInk} strokeWidth="14" strokeLinecap="round" />
            <circle cx="110" cy="110" r="26" fill={PALETTE.ochre} stroke={PALETTE.borderInk} strokeWidth="5" />
          </svg>

          <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.ink }}>
            98.7% Unsecured Book
          </div>
        </EditorialCard>
      );
    }}
  </WordRevealBox>
);
