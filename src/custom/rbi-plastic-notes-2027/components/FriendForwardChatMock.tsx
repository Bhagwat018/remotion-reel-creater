import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useWordCue } from "../motion";

export const FriendForwardChatMock: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const bob = Math.sin(elapsed * 0.16) * 4;

  return (
    <div
      data-el="FriendForwardChatMock"
      style={{
        position: "absolute",
        top: 294,
        left: 0,
        width: 516,
        height: 498,
        backgroundColor: PALETTE.sapphire,
        color: PALETTE.card,
        borderRadius: 30,
        border: `4px solid ${PALETTE.darkBorder}`,
        boxShadow: `10px 10px 0px ${PALETTE.ochre}`,
        padding: 36,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        transform: `scale(${spr}) translateY(${bob}px)`,
        opacity: spr,
      }}
    >
      <SfxTrigger file="pop.mp3" volume={0.14} />
      <div style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 700, color: PALETTE.sapphireSoft }}>
        FAMILY GROUP CHAT
      </div>
      <div style={{ backgroundColor: PALETTE.card, color: PALETTE.ink, borderRadius: 22, padding: "22px 26px" }}>
        <div style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 700, color: PALETTE.vermilion }}>
          Dost: "Kal se plastic note aa gaye?"
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 32, fontWeight: 800, color: PALETTE.jade, marginTop: 10 }}>
          Aap: "Nahi! April 2027 trial hai. Ye dekh!"
        </div>
      </div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.ochreSoft }}>
        ✓ Forwarded Real Facts
      </div>
    </div>
  );
};
