import React from "react";
import { interpolate } from "remotion";
import { SfxHit, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

export const MonomarkPlantCard: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, 433);
  if (!visible) return null;

  const gearSpin = elapsed * 2.1;

  return (
    <div
      data-el="MonomarkPlantCard"
      style={{
        position: "absolute",
        top: 576,
        left: SAFE.left,
        right: SAFE.right,
        padding: "42px 42px",
        borderRadius: 30,
        backgroundColor: PALETTE.surface,
        border: `3px solid ${PALETTE.borderDark}`,
        boxShadow: "0 12px 32px rgba(18, 23, 42, 0.08)",
        transform: `translateX(${interpolate(spr, [0, 1], [48, 0])}px) scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxHit file="pop.mp3" volume={0.14} />
      <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
        <svg width="114" height="114" viewBox="0 0 114 114" style={{ flexShrink: 0 }}>
          <rect x="4" y="4" width="106" height="106" rx="26" fill={PALETTE.jadeSoft} stroke={PALETTE.jade} strokeWidth="3" />
          <g transform={`translate(57, 57) rotate(${gearSpin})`}>
            {[0, 45, 90, 135, 180, 225, 270, 315].map((ang) => (
              <rect
                key={ang}
                x="-6"
                y="-38"
                width="12"
                height="14"
                rx="3"
                fill={PALETTE.jade}
                transform={`rotate(${ang})`}
              />
            ))}
            <circle cx="0" cy="0" r="26" fill={PALETTE.ink} />
            <circle cx="0" cy="0" r="12" fill={PALETTE.jadeSoft} />
          </g>
        </svg>

        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 700, color: PALETTE.jade }}>
            IPO #3 • INDUSTRIAL ENGINEERING
          </div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 50, fontWeight: 800, color: PALETTE.ink, lineHeight: 1.1 }}>
            MONOMARK ENG.
          </div>
          <div style={{ marginTop: 10, fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.inkMuted }}>
            Issue Price: ₹65 • Size: ₹175.50 Cr
          </div>
        </div>
      </div>

      <div style={{ marginTop: 26, display: "flex", gap: 16 }}>
        <div style={{ flex: 1, padding: "16px 20px", borderRadius: 18, backgroundColor: PALETTE.bgSand }}>
          <div style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 600, color: PALETTE.inkMuted }}>PRICE BAND</div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 34, fontWeight: 800, color: PALETTE.ink }}>₹60 – ₹65</div>
        </div>
        <div style={{ flex: 1, padding: "16px 20px", borderRadius: 18, backgroundColor: PALETTE.jadeSoft }}>
          <div style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 600, color: PALETTE.jade }}>SUBSCRIPTION</div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 34, fontWeight: 800, color: PALETTE.jade }}>139.82x</div>
        </div>
      </div>
    </div>
  );
};
