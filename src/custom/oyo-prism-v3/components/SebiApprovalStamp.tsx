import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DISPLAY_FONT, BODY_FONT, PALETTE } from "../tokens";
import { StickerCard } from "./StickerCard";

export const SebiApprovalStamp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 10, stiffness: 200 } });
  const scale = interpolate(s, [0, 1], [1.4, 1]);

  return (
    <StickerCard
      name="SebiApprovalStamp"
      role="hero"
      bg={PALETTE.cream}
      style={{
        position: "absolute",
        left: 72,
        top: 235,
        width: 868,
        height: 540,
        padding: 36,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        transform: `scale(${scale})`,
      }}
    >
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: BODY_FONT, fontWeight: 800, fontSize: 56, color: PALETTE.cobalt }}>
          SEBI IPO
        </div>
        <div style={{ fontFamily: DISPLAY_FONT, fontWeight: 800, fontSize: 112, lineHeight: 1, color: PALETTE.emerald }}>
          APPROVED
        </div>
        <div style={{ fontFamily: BODY_FONT, fontWeight: 800, fontSize: 56, color: PALETTE.ink, marginTop: 16 }}>
          GREEN SIGNAL!
        </div>
      </div>
      <svg width="310" height="310" viewBox="0 0 310 310">
        <circle cx="155" cy="155" r="130" fill={PALETTE.fields.mint.bg} stroke={PALETTE.emerald} strokeWidth="14" strokeDasharray="20 10" />
        <circle cx="155" cy="155" r="95" fill={PALETTE.emerald} stroke={PALETTE.ink} strokeWidth="7" />
        <path d="M105 155 L140 190 L210 115" fill="none" stroke={PALETTE.cream} strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </StickerCard>
  );
};
