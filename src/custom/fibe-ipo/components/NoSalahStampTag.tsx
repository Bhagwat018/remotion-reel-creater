import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { EditorialCard, WordRevealBox } from "./MotionPrimitives";

export const NoSalahStampTag: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="NoSalahStampTag"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="left"
    sfx="click.mp3"
    style={{ top: 650, left: 0, width: 478, height: 416 }}
  >
    {() => (
      <EditorialCard accent={PALETTE.flame} bg={PALETTE.flameSoft} style={{ height: "100%", justifyContent: "space-between" }}>
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.flame }}>DISCLAIMER</div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 48, fontWeight: 800, color: PALETTE.ink, lineHeight: 1.15 }}>
          Koi Salah Nahi
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 600, color: PALETTE.muted }}>
          No buy / sell / apply advice
        </div>
      </EditorialCard>
    )}
  </WordRevealBox>
);
