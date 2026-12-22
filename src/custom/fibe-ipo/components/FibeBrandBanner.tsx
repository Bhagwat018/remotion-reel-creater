import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { EditorialCard, FitHeading, PillTag, PulsingOrbDot, WordRevealBox } from "./MotionPrimitives";

export const FibeBrandBanner: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="FibeBrandBanner"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    instantOnZero
    from="scale"
    sfx="none"
    style={{ top: 10, left: 0, width: 984, height: 454 }}
  >
    {({ elapsed }) => {
      const barPct = interpolate(elapsed, [0, 26], [62, 99], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      return (
        <EditorialCard
          accent={PALETTE.royal}
          shadowColor={PALETTE.royal}
          style={{ height: "100%", justifyContent: "space-between" }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
            <PillTag text="FIBE IPO • DEC 2026 FACT-CHECK" bg={PALETTE.royalSoft} color={PALETTE.royal} />
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <PulsingOrbDot color={PALETTE.flame} />
              <span style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 700, color: PALETTE.flame }}>
                RHP X-RAY
              </span>
            </div>
          </div>

          <FitHeading
            text="99% Bina Girvi Loan, Par Munafa Dugna?"
            maxWidth={880}
            maxSize={62}
            minSize={48}
          />

          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.muted }}>
              <span>Bina Girvi (Unsecured) Share</span>
              <span style={{ color: PALETTE.flame, fontVariantNumeric: "tabular-nums" }}>~{Math.round(barPct)}%</span>
            </div>
            <div style={{ height: 22, borderRadius: 999, backgroundColor: PALETTE.bgTint, overflow: "hidden", border: `2px solid ${PALETTE.borderInk}` }}>
              <div style={{ width: `${barPct}%`, height: "100%", background: `linear-gradient(90deg, ${PALETTE.royal}, ${PALETTE.flame})` }} />
            </div>
          </div>
        </EditorialCard>
      );
    }}
  </WordRevealBox>
);
