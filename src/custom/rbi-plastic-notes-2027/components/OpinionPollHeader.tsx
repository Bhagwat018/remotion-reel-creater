import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useWordCue } from "../motion";

export const OpinionPollHeader: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const bounce = Math.sin(elapsed * 0.2) * 4;

  return (
    <div
      data-el="OpinionPollHeader"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 792,
        pointerEvents: "none",
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxTrigger file="pop.mp3" volume={0.14} />
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 984,
          height: 220,
          backgroundColor: PALETTE.card,
          borderRadius: 34,
          border: `4px solid ${PALETTE.darkBorder}`,
          boxShadow: `8px 8px 0px ${PALETTE.sapphire}`,
          padding: "30px 40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 700, color: PALETTE.sapphire }}>
            COMMENT POLL • AAPKI RAAY
          </div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 52, fontWeight: 800, color: PALETTE.ink, marginTop: 6 }}>
            Aap Kaunsa Note Chahte Hain?
          </div>
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 52, fontWeight: 800, color: PALETTE.ochre, transform: `translateY(${bounce}px)` }}>
          ?
        </div>
      </div>

      {/* Center VS Divider (244..792) leaving Left & Right for Plastic & Paper cards */}
      <div
        style={{
          position: "absolute",
          top: 244,
          left: 446,
          width: 92,
          height: 548,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 16,
        }}
      >
        <div style={{ width: 6, flex: 1, backgroundColor: PALETTE.stoneBorder, borderRadius: 99 }} />
        <div style={{ width: 78, height: 78, borderRadius: "50%", backgroundColor: PALETTE.darkBorder, color: PALETTE.card, fontFamily: FONT_HEADING, fontSize: 32, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center" }}>
          OR
        </div>
        <div style={{ width: 6, flex: 1, backgroundColor: PALETTE.stoneBorder, borderRadius: 99 }} />
      </div>
    </div>
  );
};
