import React from "react";
import { FONT_BODY, PALETTE } from "../theme";
import { EditorialCard, FitHeading, PillTag, WordRevealBox } from "./MotionPrimitives";

export const PollQuestionHeader: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="PollQuestionHeader"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="top"
    sfx="pop.mp3"
    style={{ top: 12, left: 0, width: 984, height: 260 }}
  >
    {() => (
      <EditorialCard accent={PALETTE.royal} style={{ height: "100%", justifyContent: "space-between", padding: "30px 40px" }}>
        <PillTag text="COMMUNITY POLL • COMMENT" bg={PALETTE.royalSoft} color={PALETTE.royal} />
        <FitHeading text="Aap Munafa Dekhoge Ya Karz?" maxWidth={880} maxSize={58} minSize={44} />
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.muted }}>
          Apna opinion niche likho!
        </div>
      </EditorialCard>
    )}
  </WordRevealBox>
);
