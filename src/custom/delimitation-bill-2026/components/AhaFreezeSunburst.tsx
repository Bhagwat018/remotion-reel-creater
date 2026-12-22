import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxHit, useWordTrigger } from "../motion";

export const AhaFreezeSunburst: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const rot = elapsed * 0.7;

  return (
    <div
      data-el="AhaFreezeSunburst"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 820,
        backgroundColor: PALETTE.marigoldSoft,
        borderRadius: 34,
        border: `4px solid ${PALETTE.marigold}`,
        overflow: "hidden",
        transform: `scale(${spr})`,
        opacity: spr,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        padding: 40,
      }}
    >
      <SfxHit file="whoosh.mp3" volume={0.14} />

      <svg
        width="820"
        height="820"
        viewBox="0 0 820 820"
        style={{
          position: "absolute",
          top: 0,
          left: 82,
          opacity: 0.25,
          transform: `rotate(${rot}deg)`,
          pointerEvents: "none",
        }}
      >
        {Array.from({ length: 12 }).map((_, i) => (
          <polygon
            key={i}
            points="410,410 385,15 435,15"
            fill={i % 2 === 0 ? PALETTE.marigold : PALETTE.forest}
            transform={`rotate(${i * 30}, 410, 410)`}
          />
        ))}
      </svg>

      <div
        style={{
          position: "relative",
          backgroundColor: PALETTE.ink,
          color: PALETTE.marigoldSoft,
          fontFamily: FONT_BODY,
          fontSize: 28,
          fontWeight: 700,
          padding: "12px 28px",
          borderRadius: 999,
        }}
      >
        ASLI REASON • CONSTITUENCY LOCK
      </div>

      <div style={{ position: "relative", textAlign: "center" }}>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 64, fontWeight: 700, color: PALETTE.ink, lineHeight: 1.15 }}>
          Har Rajya Ka Hissa
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 58, fontWeight: 700, color: PALETTE.forest, marginTop: 12 }}>
          Bilkul Surakshit!
        </div>
      </div>

      <div style={{ position: "relative", fontFamily: FONT_BODY, fontSize: 30, fontWeight: 700, color: PALETTE.muted }}>
        Kisi rajya ko nuksan nahi hone diya gaya
      </div>
    </div>
  );
};
