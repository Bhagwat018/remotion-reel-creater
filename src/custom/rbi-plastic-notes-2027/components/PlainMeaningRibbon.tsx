import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useWordCue } from "../motion";

export const PlainMeaningRibbon: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const wave = Math.sin(elapsed * 0.14) * 5;

  return (
    <div
      data-el="PlainMeaningRibbon"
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
          height: 226,
          backgroundColor: PALETTE.sapphire,
          color: PALETTE.card,
          borderRadius: 30,
          border: `4px solid ${PALETTE.darkBorder}`,
          boxShadow: `8px 8px 0px ${PALETTE.jade}`,
          padding: "32px 40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 700, color: PALETTE.sapphireSoft }}>
            SEEDHE SHABDON MEIN MATLAB
          </div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 54, fontWeight: 800 }}>
            Barish & Paseene Mein Bhi Fit
          </div>
        </div>
        <div
          style={{
            backgroundColor: PALETTE.jade,
            borderRadius: 20,
            padding: "14px 24px",
            fontFamily: FONT_HEADING,
            fontSize: 30,
            fontWeight: 800,
            transform: `translateY(${wave}px)`,
          }}
        >
          100% SEAL
        </div>
      </div>

      {/* Left Context Panel (250..792) leaving Right (404..984) for WaterDropBounceShield */}
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 0,
          width: 380,
          height: 542,
          backgroundColor: PALETTE.cardAlt,
          borderRadius: 30,
          border: `4px solid ${PALETTE.darkBorder}`,
          padding: "36px 30px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 700, color: PALETTE.sapphire }}>
          ROZANA FAYDA
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 42, fontWeight: 800, color: PALETTE.ink, lineHeight: 1.15 }}>
          Mitti, Garmi Aur Nami Se Bachav
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {["No Water Soak", "Less Dirt Stain", "Hard To Tear"].map((tag) => (
            <div
              key={tag}
              style={{
                backgroundColor: PALETTE.card,
                border: `2.5px solid ${PALETTE.jade}`,
                borderRadius: 16,
                padding: "12px 18px",
                fontFamily: FONT_BODY,
                fontSize: 25,
                fontWeight: 700,
                color: PALETTE.jade,
              }}
            >
              ✓ {tag}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
