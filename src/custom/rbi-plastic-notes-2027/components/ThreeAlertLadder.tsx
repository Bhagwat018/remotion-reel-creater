import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useWordCue } from "../motion";

export const ThreeAlertLadder: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const activeStep = Math.floor(elapsed / 12) % 3;

  const items = [
    { num: "01", title: "Purane Note Band Nahi", sub: "No rumor exchange", col: PALETTE.jade, bg: PALETTE.jadeSoft },
    { num: "02", title: "Garm Press Se Bachao", sub: "Heat shrinks plastic", col: PALETTE.vermilion, bg: PALETTE.vermilionSoft },
    { num: "03", title: "Nakli Note Alert", sub: "Wait for RBI guide", col: PALETTE.sapphire, bg: PALETTE.sapphireSoft },
  ];

  return (
    <div
      data-el="ThreeAlertLadder"
      style={{
        position: "absolute",
        top: 264,
        left: 384,
        width: 600,
        height: 528,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        gap: 18,
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxTrigger file="pop.mp3" volume={0.14} />
      {items.map((it, idx) => (
        <div
          key={it.num}
          style={{
            flex: 1,
            backgroundColor: idx === activeStep ? it.bg : PALETTE.card,
            borderRadius: 26,
            border: `4px solid ${it.col}`,
            boxShadow: idx === activeStep ? `8px 8px 0px ${PALETTE.darkBorder}` : "none",
            padding: "20px 32px",
            display: "flex",
            alignItems: "center",
            gap: 22,
          }}
        >
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 20,
              backgroundColor: it.col,
              color: PALETTE.card,
              fontFamily: FONT_HEADING,
              fontSize: 34,
              fontWeight: 800,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            {it.num}
          </div>
          <div>
            <div style={{ fontFamily: FONT_HEADING, fontSize: 34, fontWeight: 800, color: PALETTE.ink }}>{it.title}</div>
            <div style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 600, color: PALETTE.muted }}>{it.sub}</div>
          </div>
        </div>
      ))}
    </div>
  );
};
