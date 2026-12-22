import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxHit, useWordTrigger } from "../motion";

export const OpinionPollCards: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const sway = Math.sin(elapsed * 0.14) * 4;

  return (
    <div
      data-el="OpinionPollCards"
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
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxHit file="pop.mp3" volume={0.14} />

      <div
        style={{
          backgroundColor: PALETTE.surface,
          borderRadius: 30,
          border: `4px solid ${PALETTE.borderDark}`,
          boxShadow: `8px 8px 0px ${PALETTE.marigold}`,
          padding: 40,
          display: "flex",
          flexDirection: "column",
          gap: 22,
        }}
      >
        <div style={{ fontFamily: FONT_HEADING, fontSize: 54, fontWeight: 700, color: PALETTE.ink, textAlign: "center" }}>
          Aap Kya Sochte Hain?
        </div>

        <div style={{ display: "flex", gap: 20 }}>
          <div
            style={{
              flex: 1,
              backgroundColor: PALETTE.forestSoft,
              borderRadius: 22,
              border: `3.5px solid ${PALETTE.forest}`,
              padding: "24px 20px",
              textAlign: "center",
              transform: `translateY(${sway}px)`,
            }}
          >
            <div style={{ fontFamily: FONT_HEADING, fontSize: 38, fontWeight: 700, color: PALETTE.forest }}>
              Sahi Kadam
            </div>
            <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.ink, marginTop: 6 }}>
              816 Seats + 33% Women
            </div>
          </div>

          <div
            style={{
              flex: 1,
              backgroundColor: PALETTE.terracottaSoft,
              borderRadius: 22,
              border: `3.5px solid ${PALETTE.terracotta}`,
              padding: "24px 20px",
              textAlign: "center",
              transform: `translateY(${-sway}px)`,
            }}
          >
            <div style={{ fontFamily: FONT_HEADING, fontSize: 38, fontWeight: 700, color: PALETTE.terracotta }}>
              Aur Debate?
            </div>
            <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.ink, marginTop: 6 }}>
              Comment Mein Likho
            </div>
          </div>
        </div>
      </div>

      {/* Teaser covered by FollowTechWithGenzPill */}
      <div
        style={{
          flex: 1,
          backgroundColor: PALETTE.forest,
          color: PALETTE.surface,
          borderRadius: 28,
          border: `4px solid ${PALETTE.borderDark}`,
          padding: 40,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ fontFamily: FONT_HEADING, fontSize: 48, fontWeight: 700 }}>
          Follow Tech With GenZ
        </div>
      </div>
    </div>
  );
};
