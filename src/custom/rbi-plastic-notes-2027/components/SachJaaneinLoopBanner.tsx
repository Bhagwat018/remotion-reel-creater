import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useWordCue } from "../motion";

export const SachJaaneinLoopBanner: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const shimmer = interpolate((elapsed * 12) % 980, [0, 980], [-200, 980]);

  return (
    <div
      data-el="SachJaaneinLoopBanner"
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
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 984,
          height: 500,
          backgroundColor: PALETTE.card,
          borderRadius: 34,
          border: `4px solid ${PALETTE.darkBorder}`,
          boxShadow: `10px 10px 0px ${PALETTE.sapphire}`,
          padding: 40,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: shimmer,
            width: 140,
            height: "100%",
            background: "linear-gradient(90deg, transparent, rgba(30,64,175,0.08), transparent)",
            transform: "skewX(-18deg)",
          }}
        />
        <span style={{ alignSelf: "flex-start", backgroundColor: PALETTE.sapphireSoft, color: PALETTE.sapphire, fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, padding: "10px 22px", borderRadius: 999 }}>
          DAILY FACT CHECKS
        </span>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 64, fontWeight: 800, color: PALETTE.ink, lineHeight: 1.1 }}>
          Taaki Har Sach Time Par Jaanein!
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 600, color: PALETTE.muted }}>
          RBI, Currency & Economy ki seedhi samajh
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 524,
          left: 0,
          width: 984,
          height: 268,
          backgroundColor: PALETTE.jadeSoft,
          borderRadius: 30,
          border: `4px solid ${PALETTE.jade}`,
          padding: "32px 40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 800, color: PALETTE.ink }}>
          No Rumors • Only Primary Sources
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 36, fontWeight: 800, color: PALETTE.jade }}>
          100%
        </div>
      </div>
    </div>
  );
};
