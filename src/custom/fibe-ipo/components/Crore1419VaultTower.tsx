import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { useAnimatedCounter } from "../motion";
import { EditorialCard, WordRevealBox } from "./MotionPrimitives";

export const Crore1419VaultTower: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="Crore1419VaultTower"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="right"
    sfx="ding.mp3"
    style={{ top: 12, right: 0, width: 356, height: 836 }}
  >
    {({ elapsed }) => {
      const val = Math.round(useAnimatedCounter(elapsed, 0, 1419, 24));
      const fillH = interpolate(elapsed, [0, 26], [35, 360], { extrapolateRight: "clamp" });
      return (
        <EditorialCard accent={PALETTE.royal} bg={PALETTE.bgTint} style={{ height: "100%", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.royal }}>TOTAL POOL</div>

          <svg width="190" height="410" viewBox="0 0 190 410">
            <rect x="30" y="20" width="130" height="370" rx="24" fill={PALETTE.surface} stroke={PALETTE.borderInk} strokeWidth="5" />
            <rect x="38" y={382 - fillH} width="114" height={fillH} rx="16" fill={PALETTE.royal} />
            <rect x="38" y={382 - fillH} width="114" height={Math.min(fillH, 168)} rx="16" fill={PALETTE.flame} />
          </svg>

          <div style={{ textAlign: "center" }}>
            <div style={{ fontFamily: FONT_HEADING, fontSize: 56, fontWeight: 800, color: PALETTE.ink, fontVariantNumeric: "tabular-nums" }}>
              ~₹{val}
            </div>
            <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.muted }}>Crore</div>
          </div>
        </EditorialCard>
      );
    }}
  </WordRevealBox>
);
