import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { EditorialCard, WordRevealBox } from "./MotionPrimitives";

export const UpperCapTag179: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="UpperCapTag179"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="right"
    sfx="ding.mp3"
    style={{ top: 810, left: 0, width: 984, height: 256 }}
  >
    {() => (
      <div style={{ display: "flex", gap: 24, height: "100%" }}>
        <EditorialCard accent={PALETTE.royal} bg={PALETTE.royalSoft} style={{ flex: 1, height: "100%", justifyContent: "center", padding: "24px 36px" }}>
          <div style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 700, color: PALETTE.royal }}>LOWER BAND</div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 70, fontWeight: 800, color: PALETTE.ink, fontVariantNumeric: "tabular-nums" }}>
            ₹170
          </div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 600, color: PALETTE.muted }}>Base price / share</div>
        </EditorialCard>

        <EditorialCard accent={PALETTE.emerald} bg={PALETTE.emeraldSoft} style={{ flex: 1.25, height: "100%", justifyContent: "center", padding: "24px 36px" }}>
          <div style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 700, color: PALETTE.emerald }}>UPPER BAND (CUT-OFF)</div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 76, fontWeight: 800, color: PALETTE.emerald, fontVariantNumeric: "tabular-nums" }}>
            ₹179
          </div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 700, color: PALETTE.ink }}>Standard retail cap</div>
        </EditorialCard>
      </div>
    )}
  </WordRevealBox>
);
