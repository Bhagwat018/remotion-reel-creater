import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { EditorialCard, FitHeading, PillTag, WordRevealBox } from "./MotionPrimitives";

export const TechWithGenzCtaCard: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="TechWithGenzCtaCard"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="bottom"
    sfx="ding.mp3"
    style={{ top: 12, left: 0, width: 984, height: 780 }}
  >
    {({ elapsed }) => {
      const pulse = 1 + Math.sin(elapsed * 0.2) * 0.03;
      return (
        <EditorialCard accent={PALETTE.royal} shadowColor={PALETTE.emerald} style={{ height: "100%", justifyContent: "space-between", alignItems: "center", textAlign: "center" }}>
          <PillTag text="DAILY FINANCE FACT-CHECKS" bg={PALETTE.royalSoft} color={PALETTE.royal} />

          <div>
            <FitHeading text="Tech With GenZ" maxWidth={860} maxSize={72} minSize={54} />
            <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 600, color: PALETTE.muted, marginTop: 14 }}>
              Har bade IPO aur market rule ka seedha sach
            </div>
          </div>

          <div
            style={{
              backgroundColor: PALETTE.royal,
              color: PALETTE.surface,
              border: `4px solid ${PALETTE.borderInk}`,
              borderRadius: 999,
              padding: "24px 64px",
              fontFamily: FONT_HEADING,
              fontSize: 44,
              fontWeight: 800,
              transform: `scale(${pulse})`,
              boxShadow: `0 12px 28px ${PALETTE.royal}44`,
            }}
          >
            Follow Tech With GenZ
          </div>
        </EditorialCard>
      );
    }}
  </WordRevealBox>
);
