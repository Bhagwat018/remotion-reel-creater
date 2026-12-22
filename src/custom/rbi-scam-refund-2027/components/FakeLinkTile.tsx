import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE, TYPE_SCALE } from "../theme";
import { ScheduledSfx, ShieldCardFrame, useWordTrigger } from "../motion";

export const FakeLinkTile: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 282,
  triggerFrame = 304,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const tx = interpolate(spr, [0, 1], [120, 0]);
  const blink = elapsed % 18 < 10 ? 1 : 0.4;

  return (
    <div
      data-el="FakeLinkTile"
      style={{
        position: "absolute",
        top: 520,
        right: 0,
        width: 472,
        transform: `translateX(${tx}px)`,
        opacity: spr,
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="click.mp3" />
      <ShieldCardFrame accent={PALETTE.tangerine} bg={PALETTE.bgApricot} style={{ height: 500, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <svg width={130} height={130} viewBox="0 0 130 130">
          <rect x="10" y="34" width="110" height="58" rx={16} fill="#FFFFFF" stroke={PALETTE.borderDark} strokeWidth={4} />
          <path d="M40 63 L56 63 M74 63 L90 63" stroke={PALETTE.tangerine} strokeWidth={7} strokeLinecap="round" />
          <path d="M58 51 L72 75 M72 51 L58 75" stroke={PALETTE.vermilion} strokeWidth={5} strokeLinecap="round" opacity={blink} />
        </svg>

        <div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 800, color: PALETTE.ink }}>
            Galat Link
          </div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.inkMuted, marginTop: 10, letterSpacing: TYPE_SCALE.tracking }}>
            Anjaan KYC link ya fake app click
          </div>
        </div>

        <div style={{ backgroundColor: PALETTE.tangerineSoft, color: PALETTE.tangerine, padding: "10px 20px", borderRadius: 14, fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, alignSelf: "flex-start" }}>
          SCAM TRAP #2
        </div>
      </ShieldCardFrame>
    </div>
  );
};
