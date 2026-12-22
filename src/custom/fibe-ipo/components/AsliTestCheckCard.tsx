import React from "react";
import { FONT_BODY, PALETTE } from "../theme";
import { EditorialCard, FitHeading, PillTag, WordRevealBox } from "./MotionPrimitives";

export const AsliTestCheckCard: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="AsliTestCheckCard"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="scale"
    sfx="pop.mp3"
    style={{ top: 12, left: 0, width: 984, height: 268 }}
  >
    {() => (
      <EditorialCard accent={PALETTE.royal} style={{ height: "100%", justifyContent: "space-between", padding: "30px 40px" }}>
        <PillTag text="ASLI TEST" bg={PALETTE.royalSoft} color={PALETTE.royal} />
        <FitHeading text="Asset Quality & Debt Control" maxWidth={880} maxSize={56} minSize={42} />
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.muted }}>
          Profit + Risk dono check karna zaroori
        </div>
      </EditorialCard>
    )}
  </WordRevealBox>
);
