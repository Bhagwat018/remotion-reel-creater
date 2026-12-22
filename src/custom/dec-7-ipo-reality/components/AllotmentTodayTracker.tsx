import React from "react";
import { SfxHit, useWordTrigger } from "../motion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

export const AllotmentTodayTracker: React.FC<{ shotStart: number }> = ({ shotStart }) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, 789);
  if (!visible) return null;

  const pulse = 1 + Math.sin(elapsed * 0.28) * 0.05;

  const steps = [
    { d: "DEC 8", lbl: "Closed", active: false },
    { d: "DEC 9", lbl: "ALLOTMENT AAJ", active: true },
    { d: "DEC 11", lbl: "Listing", active: false },
  ];

  return (
    <div
      data-el="AllotmentTodayTracker"
      style={{
        position: "absolute",
        top: 726,
        left: SAFE.left,
        right: SAFE.right,
        padding: "40px 40px",
        borderRadius: 30,
        backgroundColor: PALETTE.indigoSoft,
        border: `3px solid ${PALETTE.indigo}`,
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxHit file="ding.mp3" volume={0.14} />
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        {steps.map((s) => (
          <div
            key={s.d}
            style={{
              flex: 1,
              padding: "24px 16px",
              borderRadius: 22,
              backgroundColor: s.active ? PALETTE.indigo : PALETTE.surface,
              border: `2.5px solid ${s.active ? PALETTE.borderDark : PALETTE.border}`,
              textAlign: "center",
              transform: s.active ? `scale(${pulse})` : "none",
            }}
          >
            <div style={{ fontFamily: FONT_HEADING, fontSize: 34, fontWeight: 800, color: s.active ? "#FFFFFF" : PALETTE.ink }}>
              {s.d}
            </div>
            <div style={{ marginTop: 6, fontFamily: FONT_BODY, fontSize: 24, fontWeight: 700, color: s.active ? PALETTE.saffronSoft : PALETTE.inkMuted }}>
              {s.lbl}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
