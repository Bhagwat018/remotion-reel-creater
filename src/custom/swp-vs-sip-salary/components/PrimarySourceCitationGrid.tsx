import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxCue, useWordTrigger } from "../motion";

export const PrimarySourceCitationGrid: React.FC<{
  shotStart: number;
  triggerFrame: number;
  shotEndFrame: number;
}> = ({ shotStart, triggerFrame, shotEndFrame }) => {
  const { visible, spr, exitOpacity } = useWordTrigger(
    shotStart,
    triggerFrame,
    false,
    shotEndFrame
  );
  if (!visible) return null;

  const slideY = interpolate(spr, [0, 1], [40, 0]);
  const sources = [
    { name: "AMFI", desc: "SWP & SIP Mechanics" },
    { name: "SEC 112A", desc: "₹1.25L LTCG (Budget 2026)" },
    { name: "RBI CPI", desc: "4% Target (2–6% Band)" },
  ];

  return (
    <div
      style={{
        position: "absolute",
        top: 654,
        left: 0,
        width: 984,
        height: 400,
        padding: "32px 40px",
        borderRadius: 34,
        backgroundColor: PALETTE.ultramarineSoft,
        border: `3px solid ${PALETTE.borderStrong}`,
        transform: `translateY(${slideY}px)`,
        opacity: spr * exitOpacity,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <SfxCue file="click.mp3" triggerLocalFrame={triggerFrame - shotStart} volume={0.12} />
      <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 26, color: PALETTE.ultramarine }}>
        VERIFIED PRIMARY SOURCES (DEC 2026)
      </div>

      <div style={{ display: "flex", gap: 22 }}>
        {sources.map((s) => (
          <div
            key={s.name}
            style={{
              flex: 1,
              padding: "24px 22px",
              borderRadius: 24,
              backgroundColor: PALETTE.surfaceElevated,
              border: `2px solid ${PALETTE.border}`,
            }}
          >
            <div style={{ fontFamily: FONT_HEADING, fontWeight: 800, fontSize: 32, color: PALETTE.ultramarine }}>
              {s.name}
            </div>
            <div style={{ marginTop: 10, fontFamily: FONT_BODY, fontWeight: 600, fontSize: 25, color: PALETTE.ink }}>
              {s.desc}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
