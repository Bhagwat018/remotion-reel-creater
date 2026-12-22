import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxHit, useCountUpValue, useWordTrigger } from "../motion";

export const VoteSurgeTower363: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const votes = useCountUpValue(elapsed, 240, 363, 28);
  const towerPct = interpolate(elapsed, [0, 28], [52, 92], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div
      data-el="VoteSurgeTower363"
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
      <SfxHit file="whoosh.mp3" volume={0.14} />

      <div style={{ display: "flex", justifyContent: "space-between", gap: 24, height: 670 }}>
        {/* Left Tall Surge Tower */}
        <div
          style={{
            width: 478,
            height: 670,
            backgroundColor: PALETTE.surface,
            borderRadius: 30,
            border: `4px solid ${PALETTE.borderDark}`,
            boxShadow: `10px 10px 0px ${PALETTE.forest}`,
            padding: 40,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.forest }}>
              HAAN MEIN VOTES
            </div>
            <div style={{ fontFamily: FONT_HEADING, fontSize: 92, fontWeight: 700, color: PALETTE.forest, fontVariantNumeric: "tabular-nums", lineHeight: 1 }}>
              {votes}
            </div>
          </div>

          <div style={{ flex: 1, marginTop: 24, position: "relative", backgroundColor: PALETTE.bgAlt, borderRadius: 20, border: `3px solid ${PALETTE.border}`, display: "flex", alignItems: "flex-end", padding: 12 }}>
            <div style={{ width: "100%", height: `${towerPct}%`, backgroundColor: PALETTE.forest, borderRadius: 14 }} />
            <div style={{ position: "absolute", bottom: "84%", left: 0, right: 0, borderTop: `4px dashed ${PALETTE.terracotta}` }} />
          </div>

          <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.ink, marginTop: 14 }}>
            353 Threshold Cleared!
          </div>
        </div>

        {/* Right Initial Status Panel (covered by LokSabhaPassedSeal at f=436) */}
        <div
          style={{
            width: 478,
            height: 670,
            backgroundColor: PALETTE.forestSoft,
            borderRadius: 30,
            border: `3.5px solid ${PALETTE.forest}`,
            padding: 40,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 18,
          }}
        >
          <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.forest }}>
            LOK SABHA DIVISION
          </div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 54, fontWeight: 700, color: PALETTE.ink, lineHeight: 1.15 }}>
            1 December 2026
          </div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.muted }}>
            Bill ko do-tihai se zyada bahumat mila
          </div>
        </div>
      </div>

      {/* Bottom teaser (694..820) covered by ThresholdClearedRibbon on "363" */}
      <div
        style={{
          flex: 1,
          backgroundColor: PALETTE.marigoldSoft,
          borderRadius: 24,
          border: `3px solid ${PALETTE.marigold}`,
          padding: "24px 40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <span style={{ fontFamily: FONT_HEADING, fontSize: 38, fontWeight: 700, color: PALETTE.ink }}>
          353 Se Aage Nikla Aankda
        </span>
        <span style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.forest }}>
          PASSING VOTE
        </span>
      </div>
    </div>
  );
};
