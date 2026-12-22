import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useWordCue } from "../motion";

export const PressBriefingWaveStrip: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  return (
    <div
      data-el="PressBriefingWaveStrip"
      style={{
        position: "absolute",
        top: 816,
        left: 0,
        width: 984,
        height: 188,
        backgroundColor: PALETTE.card,
        borderRadius: 28,
        border: `4px solid ${PALETTE.darkBorder}`,
        boxShadow: `8px 8px 0px ${PALETTE.jade}`,
        padding: "24px 40px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 28,
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxTrigger file="switch.wav" volume={0.14} />
      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.jade }}>
          PRESS CONFERENCE UPDATE
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 40, fontWeight: 800, color: PALETTE.ink }}>
          Plastic Notes Par Bada Bayaan
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {[0.5, 0.9, 0.7, 1.0, 0.6, 0.85, 0.55].map((h, i) => {
          const anim = 0.6 + 0.4 * Math.abs(Math.sin(elapsed * 0.22 + i * 0.8));
          return (
            <div
              key={i}
              style={{
                width: 12,
                height: Math.round(76 * h * anim),
                borderRadius: 99,
                backgroundColor: i % 2 === 0 ? PALETTE.sapphire : PALETTE.vermilion,
              }}
            />
          );
        })}
      </div>
    </div>
  );
};
