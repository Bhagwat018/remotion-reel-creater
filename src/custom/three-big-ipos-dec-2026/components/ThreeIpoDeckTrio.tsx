import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxAt, useWordTrigger } from "../motion";

export const ThreeIpoDeckTrio: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, settleScale } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const cards = [
    { name: "FIBE", sub: "10 Dec", tag: "47% Exit", color: PALETTE.cobalt, soft: PALETTE.cobaltSoft, rot: -2.5 },
    { name: "OYO", sub: "11 Dec", tag: "75% Karz", color: PALETTE.violet, soft: PALETTE.violetSoft, rot: 0 },
    { name: "ATOMBERG", sub: "11 Dec", tag: "68% Exit", color: PALETTE.vermilion, soft: PALETTE.vermilionSoft, rot: 2.5 },
  ];

  return (
    <div
      data-el="ThreeIpoDeckTrio"
      style={{
        position: "absolute",
        top: 222,
        left: 0,
        width: 984,
        height: 360,
        display: "flex",
        gap: 24,
        transform: `scale(${settleScale})`,
        transformOrigin: "50% 50%",
      }}
    >
      <SfxAt shotStart={shotStart} triggerFrame={triggerFrame} file="whoosh.mp3" volume={0.14} />
      {cards.map((c, idx) => {
        const floatY = Math.sin(elapsed * 0.14 + idx * 1.6) * 8;
        return (
          <div
            key={c.name}
            style={{
              flex: 1,
              backgroundColor: PALETTE.surface,
              border: `4px solid ${PALETTE.borderDark}`,
              borderRadius: 28,
              padding: "36px 28px",
              boxShadow: `6px 8px 0px ${c.color}`,
              transform: `translateY(${floatY}px) rotate(${c.rot}deg)`,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span
                style={{
                  fontFamily: FONT_HEADING,
                  fontSize: 34,
                  fontWeight: 800,
                  color: c.color,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                0{idx + 1}
              </span>
              <span
                style={{
                  backgroundColor: c.soft,
                  color: c.color,
                  fontFamily: FONT_BODY,
                  fontSize: 24,
                  fontWeight: 700,
                  padding: "6px 14px",
                  borderRadius: 99,
                }}
              >
                {c.sub}
              </span>
            </div>
            <div>
              <div style={{ fontFamily: FONT_HEADING, fontSize: 38, fontWeight: 800, color: PALETTE.ink }}>
                {c.name}
              </div>
              <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.muted, marginTop: 6 }}>
                Mainboard IPO
              </div>
            </div>
            <div
              style={{
                backgroundColor: c.color,
                color: PALETTE.surface,
                fontFamily: FONT_BODY,
                fontSize: 26,
                fontWeight: 700,
                padding: "10px 16px",
                borderRadius: 14,
                textAlign: "center",
              }}
            >
              {c.tag}
            </div>
          </div>
        );
      })}
    </div>
  );
};
