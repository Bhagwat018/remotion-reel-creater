import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxHit, useWordTrigger } from "../motion";

export const StateApproval14Grid: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const pulseIdx = Math.floor(elapsed / 3) % 14;

  return (
    <div
      data-el="StateApproval14Grid"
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
      <SfxHit file="page-turn.wav" volume={0.14} />

      <div
        style={{
          backgroundColor: PALETTE.surface,
          borderRadius: 30,
          border: `4px solid ${PALETTE.marigold}`,
          boxShadow: `8px 8px 0px ${PALETTE.marigold}`,
          padding: 40,
          display: "flex",
          flexDirection: "column",
          gap: 22,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: FONT_HEADING, fontSize: 48, fontWeight: 700, color: PALETTE.ink }}>
            Abhi Kanoon Nahi Bana!
          </span>
          <span style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.terracotta, backgroundColor: PALETTE.terracottaSoft, padding: "8px 18px", borderRadius: 999 }}>
            14 STATES PENDING
          </span>
        </div>

        {/* 14 State Legislature Slots */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 14 }}>
          {Array.from({ length: 14 }).map((_, i) => {
            const active = i === pulseIdx;
            return (
              <div
                key={i}
                style={{
                  height: 88,
                  borderRadius: 16,
                  backgroundColor: active ? PALETTE.marigold : PALETTE.marigoldSoft,
                  border: `3px solid ${active ? PALETTE.borderDark : PALETTE.marigold}`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <span style={{ fontFamily: FONT_HEADING, fontSize: 32, fontWeight: 700, color: active ? PALETTE.surface : PALETTE.ink, fontVariantNumeric: "tabular-nums" }}>
                  {i + 1}
                </span>
                <span style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 600, color: active ? PALETTE.surface : PALETTE.muted }}>
                  ST
                </span>
              </div>
            );
          })}
        </div>

        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.muted }}>
          Kam se kam aadhe rajyon (14 Vidhan Sabha) ki haan zaroori hai
        </div>
      </div>

      {/* Teaser strip covered by Pending14Badge */}
      <div
        style={{
          flex: 1,
          backgroundColor: PALETTE.terracottaSoft,
          borderRadius: 28,
          border: `3.5px solid ${PALETTE.terracotta}`,
          padding: 40,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 700, color: PALETTE.terracotta }}>
          Final Step: 14 Rajyon Ki Haan
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.ink }}>
          PENDING
        </div>
      </div>
    </div>
  );
};
