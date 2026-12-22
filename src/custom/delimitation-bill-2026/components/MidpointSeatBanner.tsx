import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { fitFontSize, SfxHit, useWordTrigger } from "../motion";

export const MidpointSeatBanner: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const title = "Par Naya Formula Kya Hai?";
  const size = fitFontSize(title, FONT_HEADING, 700, 880, 58, 42);
  const pulse = 1 + Math.sin(elapsed * 0.14) * 0.02;

  return (
    <div
      data-el="MidpointSeatBanner"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 820,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        gap: 24,
        transform: `scale(${0.92 + spr * 0.08})`,
        opacity: spr,
      }}
    >
      <SfxHit file="switch.wav" volume={0.15} />

      <div
        style={{
          backgroundColor: PALETTE.forest,
          color: PALETTE.surface,
          borderRadius: 30,
          border: `4px solid ${PALETTE.borderDark}`,
          boxShadow: `8px 8px 0px ${PALETTE.marigold}`,
          padding: 40,
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        <span style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.marigoldSoft }}>
          SEAT MATH • PART 2
        </span>
        <div style={{ fontFamily: FONT_HEADING, fontSize: size, fontWeight: 700 }}>
          {title}
        </div>
      </div>

      {/* Teaser stage held until Seats543Hemicycle pops */}
      <div
        style={{
          flex: 1,
          backgroundColor: PALETTE.surface,
          borderRadius: 30,
          border: `4px solid ${PALETTE.forest}`,
          padding: 40,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: 14,
          transform: `scale(${pulse})`,
        }}
      >
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.muted }}>
          CURRENT LOK SABHA
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 88, fontWeight: 700, color: PALETTE.ink }}>
          543 SEATS
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.forest }}>
          Abhi poore desh mein itni chunaav seats hain
        </div>
      </div>
    </div>
  );
};
