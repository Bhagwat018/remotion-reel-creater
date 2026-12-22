import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { fitFontSize, SfxHit, useWordTrigger } from "../motion";

export const QuestionFlipHeadline: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const title = "Kaise Pass Hua Ye Bill?";
  const titleSize = fitFontSize(title, FONT_HEADING, 700, 880, 62, 44);
  const shimmerX = (elapsed * 14) % 420;
  const qPulse = 1 + Math.sin(elapsed * 0.14) * 0.04;

  return (
    <div
      data-el="QuestionFlipHeadline"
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

      {/* Top Headline Banner */}
      <div
        style={{
          backgroundColor: PALETTE.surface,
          borderRadius: 28,
          border: `4px solid ${PALETTE.terracotta}`,
          boxShadow: "0 12px 28px rgba(217,72,43,0.14)",
          padding: "36px 40px",
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span
            style={{
              fontFamily: FONT_BODY,
              fontSize: 26,
              fontWeight: 700,
              color: PALETTE.terracotta,
              backgroundColor: PALETTE.terracottaSoft,
              padding: "8px 20px",
              borderRadius: 999,
            }}
          >
            FLASHBACK • PARLIAMENT
          </span>
          <span style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.muted }}>
            PEHLA ATTEMPT
          </span>
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: titleSize, fontWeight: 700, color: PALETTE.ink }}>
          {title}
        </div>
        <div style={{ height: 8, width: "100%", borderRadius: 99, backgroundColor: PALETTE.terracottaSoft, overflow: "hidden" }}>
          <div style={{ width: 260, height: "100%", backgroundColor: PALETTE.terracotta, transform: `translateX(${shimmerX}px)` }} />
        </div>
      </div>

      {/* Middle Interactive Question Stage (filled until AprilCalendarRip + BlockedStampSlam pop over) */}
      <div
        style={{
          flex: 1,
          backgroundColor: PALETTE.marigoldSoft,
          borderRadius: 30,
          border: `3.5px solid ${PALETTE.marigold}`,
          padding: 40,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 30,
        }}
      >
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.marigold }}>
            BADA SAWAL
          </div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 46, fontWeight: 700, color: PALETTE.ink, lineHeight: 1.18 }}>
            Jo bill pehle pass nahi hua, wo ab kaise jeeta?
          </div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.muted }}>
            April 2026 vs December 2026
          </div>
        </div>
        <div
          style={{
            width: 150,
            height: 150,
            borderRadius: "50%",
            backgroundColor: PALETTE.surface,
            border: `5px solid ${PALETTE.terracotta}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: FONT_HEADING,
            fontSize: 82,
            fontWeight: 700,
            color: PALETTE.terracotta,
            transform: `scale(${qPulse})`,
            flexShrink: 0,
          }}
        >
          ?
        </div>
      </div>
    </div>
  );
};
