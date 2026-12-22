import React from "react";
import { FONT_BODY, PALETTE } from "../theme";
import { EditorialCard, FitHeading, PillTag, WordRevealBox } from "./MotionPrimitives";

export const ScaleUpArrowPill: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="ScaleUpArrowPill"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="left"
    sfx="pop.mp3"
    style={{ top: 12, left: 0, width: 984, height: 200 }}
  >
    {() => (
      <EditorialCard accent={PALETTE.royal} style={{ height: "100%", justifyContent: "space-between", padding: "24px 40px" }}>
        <PillTag text="TOTAL LOAN BOOK (AUM)" bg={PALETTE.royalSoft} color={PALETTE.royal} />
        <FitHeading text="Ab Samjho Munafa Bana Kaise!" maxWidth={880} maxSize={52} minSize={40} />
      </EditorialCard>
    )}
  </WordRevealBox>
);
