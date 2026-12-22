import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DISPLAY_FONT, BODY_FONT, PALETTE } from "../tokens";
import { StickerCard } from "./StickerCard";

export const ApplyPollCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 150 } });
  const yesW = interpolate(frame, [0, 30], [10, 68], { extrapolateRight: "clamp" });
  const noW = interpolate(frame, [0, 30], [10, 32], { extrapolateRight: "clamp" });

  return (
    <StickerCard
      name="ApplyPollCard"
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
        flexDirection: "column",
        justifyContent: "space-between",
        transform: `scale(${0.85 + s * 0.15})`,
      }}
    >
      <div style={{ fontFamily: DISPLAY_FONT, fontWeight: 800, fontSize: 82, color: PALETTE.ink, lineHeight: 1.05 }}>
        OYO IPO APPLY?
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ position: "relative", height: 110, backgroundColor: PALETTE.fields.mint.bg, border: `4px solid ${PALETTE.ink}`, borderRadius: 20, overflow: "hidden", display: "flex", alignItems: "center", padding: "0 28px" }}>
          <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${yesW}%`, backgroundColor: PALETTE.emerald, opacity: 0.35 }} />
          <span style={{ fontFamily: BODY_FONT, fontWeight: 800, fontSize: 58, color: PALETTE.ink, zIndex: 1 }}>
            YES APPLY ({Math.round(yesW)}%)
          </span>
        </div>
        <div style={{ position: "relative", height: 110, backgroundColor: PALETTE.fields.peach.bg, border: `4px solid ${PALETTE.ink}`, borderRadius: 20, overflow: "hidden", display: "flex", alignItems: "center", padding: "0 28px" }}>
          <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${noW}%`, backgroundColor: PALETTE.crimson, opacity: 0.35 }} />
          <span style={{ fontFamily: BODY_FONT, fontWeight: 800, fontSize: 58, color: PALETTE.ink, zIndex: 1 }}>
            WAIT & WATCH ({Math.round(noW)}%)
          </span>
        </div>
      </div>
    </StickerCard>
  );
};
