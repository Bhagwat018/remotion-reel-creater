import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxHit, useWordTrigger } from "../motion";

export const ShortfallGapChart: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const w240 = interpolate(elapsed, [0, 22], [12, 68], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const w353 = interpolate(elapsed, [0, 22], [12, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div
      data-el="ShortfallGapChart"
      style={{
        position: "absolute",
        top: 345,
        left: 0,
        width: 984,
        height: 410,
        backgroundColor: PALETTE.surface,
        borderRadius: 30,
        border: `4px solid ${PALETTE.borderDark}`,
        boxShadow: `8px 8px 0px ${PALETTE.terracotta}`,
        padding: 40,
        transform: `scale(${spr})`,
        opacity: spr,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <SfxHit file="whoosh.mp3" volume={0.14} />

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: FONT_HEADING, fontSize: 38, fontWeight: 700, color: PALETTE.ink }}>
          Bahumat Ka Bada Antaar
        </span>
        <span style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.terracotta }}>
          -113 VOTES SHORT
        </span>
      </div>

      {/* Bar 1: 240 */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.ink }}>
          <span>BJP Strength</span>
          <span style={{ color: PALETTE.marigold, fontVariantNumeric: "tabular-nums" }}>240 MPs</span>
        </div>
        <div style={{ height: 44, borderRadius: 14, backgroundColor: PALETTE.bgAlt, border: `2px solid ${PALETTE.border}`, overflow: "hidden" }}>
          <div style={{ width: `${w240}%`, height: "100%", backgroundColor: PALETTE.marigold, borderRadius: 12 }} />
        </div>
      </div>

      {/* Bar 2: 353 Target */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.ink }}>
          <span>2/3 Target Needed</span>
          <span style={{ color: PALETTE.forest, fontVariantNumeric: "tabular-nums" }}>353 Votes</span>
        </div>
        <div style={{ height: 44, borderRadius: 14, backgroundColor: PALETTE.bgAlt, border: `2px dashed ${PALETTE.forest}`, overflow: "hidden" }}>
          <div style={{ width: `${w353}%`, height: "100%", backgroundColor: PALETTE.forest, borderRadius: 12 }} />
        </div>
      </div>
    </div>
  );
};
