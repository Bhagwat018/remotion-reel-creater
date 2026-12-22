import React from "react";
import { FONT_BODY, PALETTE } from "../theme";
import { EditorialCard, FitHeading, PillTag, WordRevealBox } from "./MotionPrimitives";

export const FibeLendingEntityCard: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="FibeLendingEntityCard"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="right"
    sfx="pop.mp3"
    style={{ top: 12, right: 0, width: 504, height: 552 }}
  >
    {() => (
      <EditorialCard
        accent={PALETTE.emerald}
        shadowColor={PALETTE.emerald}
        style={{ height: "100%", justifyContent: "space-between" }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <PillTag text="BRAND" bg={PALETTE.emeraldSoft} color={PALETTE.emerald} maxWidth={220} />
          <svg width="72" height="72" viewBox="0 0 72 72">
            <rect x="18" y="8" width="36" height="56" rx="8" fill={PALETTE.royalSoft} stroke={PALETTE.royal} strokeWidth="4" />
            <circle cx="36" cy="54" r="3.5" fill={PALETTE.royal} />
            <path d="M27 28 L34 35 L46 21" fill="none" stroke={PALETTE.emerald} strokeWidth="5" strokeLinecap="round" />
          </svg>
        </div>

        <div>
          <FitHeading text="FIBE" maxWidth={410} maxSize={84} minSize={64} color={PALETTE.royal} />
          <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.ink, marginTop: 8 }}>
            Social Worth Technologies
          </div>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          {["Personal Loan", "Health", "Education", "Solar"].map((t) => (
            <span
              key={t}
              style={{
                backgroundColor: PALETTE.bgTint,
                border: `2px solid ${PALETTE.border}`,
                borderRadius: 12,
                padding: "8px 16px",
                fontFamily: FONT_BODY,
                fontSize: 24,
                fontWeight: 600,
                color: PALETTE.ink,
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </EditorialCard>
    )}
  </WordRevealBox>
);
