import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { EditorialCard, FitHeading, PillTag, WordRevealBox } from "./MotionPrimitives";

export const SingleLotTicketCard: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="SingleLotTicketCard"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="left"
    sfx="page-turn.wav"
    style={{ top: 12, left: 0, width: 616, height: 836 }}
  >
    {() => (
      <EditorialCard accent={PALETTE.royal} shadowColor={PALETTE.royal} style={{ height: "100%", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <PillTag text="RETAIL APPLICATION" bg={PALETTE.royalSoft} color={PALETTE.royal} maxWidth={340} />
          <span style={{ fontFamily: FONT_HEADING, fontSize: 32, fontWeight: 800, color: PALETTE.royal }}>1 LOT</span>
        </div>

        <FitHeading text="Kam Se Kam Investment" maxWidth={520} maxSize={58} minSize={42} />

        <div
          style={{
            backgroundColor: PALETTE.bgTint,
            border: `3px dashed ${PALETTE.royal}`,
            borderRadius: 24,
            padding: "28px 30px",
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.ink }}>
            <span>Shares in 1 Lot</span>
            <span style={{ color: PALETTE.royal }}>83 Shares</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.ink }}>
            <span>Cut-Off Price</span>
            <span style={{ color: PALETTE.emerald }}>₹179 / share</span>
          </div>
          <div style={{ height: 3, backgroundColor: PALETTE.border }} />
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_HEADING, fontSize: 34, fontWeight: 800, color: PALETTE.ink }}>
            <span>Total Cost</span>
            <span style={{ color: PALETTE.royal, fontVariantNumeric: "tabular-nums" }}>₹14,857</span>
          </div>
        </div>

        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.muted }}>
          Retail Investor Minimum Bid (83 × ₹179)
        </div>
      </EditorialCard>
    )}
  </WordRevealBox>
);
