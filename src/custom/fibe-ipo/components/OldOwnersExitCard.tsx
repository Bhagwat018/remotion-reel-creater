import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { EditorialCard, WordRevealBox } from "./MotionPrimitives";

export const OldOwnersExitCard: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="OldOwnersExitCard"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="right"
    sfx="pop.mp3"
    style={{ top: 12, right: 0, width: 384, height: 836 }}
  >
    {({ elapsed }) => {
      const floatY = Math.sin(elapsed * 0.16) * 8;
      return (
        <EditorialCard accent={PALETTE.ochre} bg={PALETTE.surfaceWarm} style={{ height: "100%", justifyContent: "space-between", alignItems: "center", textAlign: "center" }}>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 34, fontWeight: 800, color: PALETTE.flame }}>
            PURANE MALIK
          </div>

          <svg width="220" height="240" viewBox="0 0 220 240" style={{ transform: `translateY(${floatY}px)` }}>
            {/* Exit door + briefcases */}
            <rect x="28" y="30" width="90" height="160" rx="12" fill={PALETTE.bgTint} stroke={PALETTE.borderInk} strokeWidth="5" />
            <rect x="44" y="48" width="58" height="124" rx="6" fill={PALETTE.surface} stroke={PALETTE.flame} strokeWidth="3" />
            <rect x="114" y="100" width="84" height="62" rx="12" fill={PALETTE.flame} stroke={PALETTE.borderInk} strokeWidth="4" />
            <path d="M138 100 V84 H174 V100" fill="none" stroke={PALETTE.borderInk} strokeWidth="5" />
            <text x="156" y="140" textAnchor="middle" fontFamily={FONT_HEADING} fontSize="28" fontWeight="800" fill={PALETTE.surface}>
              ₹₹₹
            </text>
          </svg>

          <div style={{ display: "flex", flexDirection: "column", gap: 10, width: "100%" }}>
            {["PE Funds", "Early Backers", "Partial Exit"].map((tag) => (
              <div
                key={tag}
                style={{
                  backgroundColor: PALETTE.surface,
                  border: `2px solid ${PALETTE.flame}`,
                  borderRadius: 14,
                  padding: "12px 16px",
                  fontFamily: FONT_BODY,
                  fontSize: 24,
                  fontWeight: 700,
                  color: PALETTE.ink,
                }}
              >
                {tag}
              </div>
            ))}
          </div>
        </EditorialCard>
      );
    }}
  </WordRevealBox>
);
