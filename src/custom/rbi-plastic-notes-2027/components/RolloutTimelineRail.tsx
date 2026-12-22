import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useWordCue } from "../motion";

export const RolloutTimelineRail: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const pct = interpolate(elapsed, [0, 32], [18, 92], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div
      data-el="RolloutTimelineRail"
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
      <SfxTrigger file="whoosh.mp3" volume={0.14} />

      {/* Top Horizontal Roadmap Bar (0..226) */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 984,
          height: 226,
          backgroundColor: PALETTE.card,
          borderRadius: 30,
          border: `4px solid ${PALETTE.darkBorder}`,
          boxShadow: `8px 8px 0px ${PALETTE.sapphire}`,
          padding: "30px 40px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700 }}>
          <span style={{ color: PALETTE.sapphire }}>DEC 2026: UPDATE</span>
          <span style={{ color: PALETTE.ochre }}>PREP PHASE</span>
          <span style={{ color: PALETTE.jade }}>APRIL 2027: TRIAL</span>
        </div>
        <div style={{ height: 22, borderRadius: 999, backgroundColor: PALETTE.bgSand, border: `3px solid ${PALETTE.darkBorder}`, overflow: "hidden" }}>
          <div
            style={{
              width: `${pct}%`,
              height: "100%",
              background: `linear-gradient(90deg, ${PALETTE.sapphire}, ${PALETTE.jade})`,
              borderRadius: 999,
            }}
          />
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.muted }}>
          Abhi bazaar mein nahi • Field trials ki shuruat agle FY mein
        </div>
      </div>

      {/* Left Vertical Milestone Stack (250..792) leaving Right (430..984) for Gear & Calendar */}
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 0,
          width: 406,
          height: 542,
          backgroundColor: PALETTE.cardAlt,
          borderRadius: 30,
          border: `4px solid ${PALETTE.darkBorder}`,
          padding: "36px 32px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontFamily: FONT_HEADING, fontSize: 38, fontWeight: 800, color: PALETTE.ink }}>
          3-Step Safar
        </div>
        {[
          { step: "1", title: "Jul 2026", sub: "BRBNMPL Tender", col: PALETTE.sapphire },
          { step: "2", title: "Dec 4, 2026", sub: "Governor Update", col: PALETTE.ochre },
          { step: "3", title: "Apr 2027", sub: "Field Trial Start", col: PALETTE.jade },
        ].map((item) => (
          <div
            key={item.step}
            style={{
              backgroundColor: PALETTE.card,
              border: `3px solid ${item.col}`,
              borderRadius: 20,
              padding: "16px 20px",
              display: "flex",
              alignItems: "center",
              gap: 16,
            }}
          >
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 14,
                backgroundColor: item.col,
                color: PALETTE.card,
                fontFamily: FONT_HEADING,
                fontSize: 28,
                fontWeight: 800,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              {item.step}
            </div>
            <div>
              <div style={{ fontFamily: FONT_HEADING, fontSize: 28, fontWeight: 700, color: PALETTE.ink }}>{item.title}</div>
              <div style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 600, color: PALETTE.muted }}>{item.sub}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
