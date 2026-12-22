import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { EditorialCard, FitHeading, PillTag, WordRevealBox } from "./MotionPrimitives";

export const TotalIssueRibbon: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="TotalIssueRibbon"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="left"
    sfx="whoosh.mp3"
    style={{ top: 12, left: 0, width: 604, height: 836 }}
  >
    {() => (
      <EditorialCard accent={PALETTE.ochre} shadowColor={PALETTE.ochre} style={{ height: "100%", justifyContent: "space-between" }}>
        <PillTag text="KUL IPO ISSUE SIZE" bg={PALETTE.ochreSoft} color={PALETTE.ochre} maxWidth={380} />

        <FitHeading text="Lagbhag ₹1,419 Crore Ka Issue" maxWidth={510} maxSize={62} minSize={44} />

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ backgroundColor: PALETTE.emeraldSoft, border: `3px solid ${PALETTE.emerald}`, borderRadius: 20, padding: "22px 26px" }}>
            <div style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 700, color: PALETTE.emerald }}>NAYA PAISA (COMPANY GROWTH)</div>
            <div style={{ fontFamily: FONT_HEADING, fontSize: 42, fontWeight: 800, color: PALETTE.ink, marginTop: 4 }}>
              Fresh Issue (~53%)
            </div>
          </div>

          <div style={{ backgroundColor: PALETTE.flameSoft, border: `3px solid ${PALETTE.flame}`, borderRadius: 20, padding: "22px 26px" }}>
            <div style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 700, color: PALETTE.flame }}>PURANE MALIK EXIT</div>
            <div style={{ fontFamily: FONT_HEADING, fontSize: 42, fontWeight: 800, color: PALETTE.ink, marginTop: 4 }}>
              Offer For Sale (~47%)
            </div>
          </div>
        </div>

        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.muted }}>
          Source: Social Worth Technologies RHP
        </div>
      </EditorialCard>
    )}
  </WordRevealBox>
);
