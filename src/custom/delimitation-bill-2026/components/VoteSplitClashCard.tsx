import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxHit, useWordTrigger } from "../motion";

export const VoteSplitClashCard: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const yesW = interpolate(elapsed, [0, 22], [35, 68.6], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div
      data-el="VoteSplitClashCard"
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
      <SfxHit file="switch.wav" volume={0.14} />

      <div
        style={{
          backgroundColor: PALETTE.surface,
          borderRadius: 30,
          border: `4px solid ${PALETTE.borderDark}`,
          boxShadow: `8px 8px 0px ${PALETTE.terracotta}`,
          padding: 40,
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: FONT_HEADING, fontSize: 48, fontWeight: 700, color: PALETTE.ink }}>
            Lok Sabha Vote Split
          </span>
          <span style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.terracotta, backgroundColor: PALETTE.terracottaSoft, padding: "8px 18px", borderRadius: 999 }}>
            DIVISION TALLY
          </span>
        </div>

        {/* 69% YES vs 31% NO Clash Split Arena */}
        <div style={{ display: "flex", height: 220, borderRadius: 24, overflow: "hidden", border: `4px solid ${PALETTE.borderDark}` }}>
          <div
            style={{
              width: `${yesW}%`,
              backgroundColor: PALETTE.forest,
              color: PALETTE.surface,
              padding: "28px 30px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <span style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700 }}>HAAN (YES)</span>
            <span style={{ fontFamily: FONT_HEADING, fontSize: 82, fontWeight: 700, fontVariantNumeric: "tabular-nums", lineHeight: 1 }}>
              363
            </span>
          </div>
          <div
            style={{
              flex: 1,
              backgroundColor: PALETTE.terracotta,
              color: PALETTE.surface,
              padding: "28px 24px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              alignItems: "flex-end",
            }}
          >
            <span style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700 }}>KHILAF</span>
            <span style={{ fontFamily: FONT_HEADING, fontSize: 72, fontWeight: 700, fontVariantNumeric: "tabular-nums", lineHeight: 1 }}>
              166
            </span>
          </div>
        </div>
      </div>

      {/* Lower placeholder stage replaced when Dissent166Counter pops */}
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
        <div style={{ fontFamily: FONT_HEADING, fontSize: 48, fontWeight: 700, color: PALETTE.terracotta }}>
          Virodh Mein Vote
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 700, color: PALETTE.ink }}>
          166 Sansad Against
        </div>
      </div>
    </div>
  );
};
