import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { WordRevealBox } from "./MotionPrimitives";

export const DebtPressureWave: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="DebtPressureWave"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="bottom"
    sfx="none"
    style={{ top: 882, left: 0, width: 984, height: 186 }}
  >
    {({ elapsed }) => (
      <div
        style={{
          height: "100%",
          backgroundColor: PALETTE.ink,
          color: PALETTE.surface,
          borderRadius: 28,
          border: `4px solid ${PALETTE.borderInk}`,
          padding: "24px 40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          boxSizing: "border-box",
        }}
      >
        <div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 38, fontWeight: 800, color: PALETTE.flameSoft }}>
            +127% Debt Jump
          </div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 600 }}>
            Interest & borrowing cost matters
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 10, height: 64 }}>
          {[0.45, 0.7, 0.9, 1.0, 0.75, 0.95].map((m, idx) => {
            const h = 24 + Math.abs(Math.sin(elapsed * 0.18 + idx)) * 40 * m;
            return <div key={idx} style={{ width: 14, height: h, borderRadius: 6, backgroundColor: PALETTE.flame }} />;
          })}
        </div>
      </div>
    )}
  </WordRevealBox>
);
