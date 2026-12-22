import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import timelineData from "../../../../reel-work/rbi-plastic-notes-2027/timeline.json";
import { FONT_BODY, PALETTE, SAFE } from "../theme";

interface WordTiming {
  endFrame: number;
}

const WORDS = timelineData as WordTiming[];
const LAST_END = WORDS[WORDS.length - 1]?.endFrame ?? 1206;

export const DisclaimerSourceFooter: React.FC = () => {
  const frame = useCurrentFrame();
  const showAt = LAST_END + 3; // Strictly separate time window after captions hide (f1209..1233)
  if (frame < showAt) return null;

  const opacity = interpolate(frame, [showAt, showAt + 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      data-el="DisclaimerSourceFooter"
      data-role="disclaimer"
      style={{
        position: "absolute",
        top: SAFE.captionTop,
        left: SAFE.left,
        right: SAFE.right,
        height: SAFE.captionBottom - SAFE.captionTop,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: PALETTE.card,
          border: `3px solid ${PALETTE.darkBorder}`,
          borderRadius: 22,
          padding: "18px 32px",
          width: "100%",
          textAlign: "center",
          fontFamily: FONT_BODY,
          fontSize: 25,
          fontWeight: 600,
          color: PALETTE.ink,
          lineHeight: 1.35,
          boxShadow: "0 8px 22px rgba(20, 24, 32, 0.12)",
        }}
      >
        <div>Sirf educational. RBI/SEBI-registered adviser nahi. Koi salah nahi.</div>
        <div style={{ color: PALETTE.muted, marginTop: 4 }}>
          Source: RBI Press Brief (Dec 4, 2026) • PIB • BRBNMPL
        </div>
      </div>
    </div>
  );
};
