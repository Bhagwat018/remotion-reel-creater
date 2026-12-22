import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { ScheduledSfx, useWordTrigger } from "../motion";

export const PrimarySourceDocket: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 1113,
  triggerFrame = 1123,
}) => {
  const { visible, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  return (
    <div
      data-el="PrimarySourceDocket"
      style={{
        position: "absolute",
        top: 760,
        left: 0,
        right: 0,
        display: "flex",
        gap: 24,
        transform: `translateY(${interpolate(spr, [0, 1], [80, 0])}px)`,
        opacity: spr,
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="page-turn.wav" />
      <div style={{ flex: 1, backgroundColor: PALETTE.bgPeriwinkle, border: `4px solid ${PALETTE.borderDark}`, borderRadius: 26, padding: 36 }}>
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.cerulean }}>SOURCE #1</div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 36, fontWeight: 800, color: PALETTE.ink, marginTop: 10 }}>RBI Directions</div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.inkMuted, marginTop: 8 }}>24 June 2026</div>
      </div>

      <div style={{ flex: 1, backgroundColor: PALETTE.jadeSoft, border: `4px solid ${PALETTE.borderDark}`, borderRadius: 26, padding: 36 }}>
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.jade }}>SOURCE #2</div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 36, fontWeight: 800, color: PALETTE.ink, marginTop: 10 }}>MHA / I4C Data</div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.inkMuted, marginTop: 8 }}>Parliament / PIB</div>
      </div>
    </div>
  );
};
