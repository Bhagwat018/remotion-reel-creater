import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { ScheduledSfx, ShieldCardFrame, useWordTrigger } from "../motion";

export const PollVoteYesCard: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 1179,
  triggerFrame = 1186,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const fillW = interpolate(elapsed, [0, 20], [10, 62], { extrapolateRight: "clamp" });

  return (
    <div
      data-el="PollVoteYesCard"
      style={{
        position: "absolute",
        top: 614,
        left: 0,
        right: 0,
        transform: `translateX(${interpolate(spr, [0, 1], [-120, 0])}px)`,
        opacity: spr,
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="ding.mp3" />
      <ShieldCardFrame accent={PALETTE.jade} bg={PALETTE.jadeSoft} style={{ height: 310, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: FONT_HEADING, fontSize: 42, fontWeight: 800, color: PALETTE.ink }}>
            HAAN — HELP MILEGI 👍
          </span>
          <span style={{ fontFamily: FONT_BODY, fontSize: 32, fontWeight: 700, color: PALETTE.jade }}>
            OPTION A
          </span>
        </div>

        <div style={{ height: 34, borderRadius: 17, backgroundColor: "#FFFFFF", border: `3px solid ${PALETTE.borderDark}`, overflow: "hidden" }}>
          <div style={{ width: `${fillW}%`, height: "100%", backgroundColor: PALETTE.jade }} />
        </div>
      </ShieldCardFrame>
    </div>
  );
};
