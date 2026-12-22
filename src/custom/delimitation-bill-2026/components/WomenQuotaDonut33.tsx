import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxHit, useCountUpValue, useWordTrigger } from "../motion";

export const WomenQuotaDonut33: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const pct = useCountUpValue(elapsed, 0, 33, 24);
  const circ = 2 * Math.PI * 102;
  const dash = interpolate(elapsed, [0, 24], [0, circ * 0.333], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div
      data-el="WomenQuotaDonut33"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 820,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        gap: 24,
        transform: `scale(${spr})`,
        opacity: spr,
      }}
    >
      <SfxHit file="whoosh.mp3" volume={0.14} />

      <div style={{ display: "flex", gap: 24 }}>
        <div
          style={{
            width: 480,
            height: 530,
            backgroundColor: PALETTE.surface,
            borderRadius: 30,
            border: `4px solid ${PALETTE.borderDark}`,
            boxShadow: `8px 8px 0px ${PALETTE.forest}`,
            padding: 36,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.forest }}>
            WOMEN RESERVATION
          </div>

          <svg width="260" height="260" viewBox="0 0 260 260">
            <circle cx="130" cy="130" r="102" fill="none" stroke={PALETTE.bgAlt} strokeWidth="32" />
            <circle
              cx="130"
              cy="130"
              r="102"
              fill="none"
              stroke={PALETTE.forest}
              strokeWidth="32"
              strokeDasharray={`${dash} ${circ}`}
              strokeLinecap="round"
              transform="rotate(-90 130 130)"
            />
            <text
              x="130"
              y="146"
              textAnchor="middle"
              fontFamily={FONT_HEADING}
              fontWeight="700"
              fontSize="74"
              fill={PALETTE.ink}
              style={{ fontVariantNumeric: "tabular-nums" }}
            >
              {pct}%
            </text>
          </svg>

          <div style={{ fontFamily: FONT_HEADING, fontSize: 38, fontWeight: 700, color: PALETTE.ink }}>
            Mahilaon Ko Seats
          </div>
        </div>

        {/* Right teaser card covered cleanly when WomenSeatIconGrid pops */}
        <div
          style={{
            flex: 1,
            height: 530,
            backgroundColor: PALETTE.forestSoft,
            borderRadius: 30,
            border: `3.5px solid ${PALETTE.forest}`,
            padding: 36,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 14,
          }}
        >
          <div style={{ fontFamily: FONT_HEADING, fontSize: 54, fontWeight: 700, color: PALETTE.forest }}>
            1 / 3 Seats
          </div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.ink }}>
            Lok Sabha aur Assemblies mein reserve
          </div>
        </div>
      </div>

      {/* Bottom teaser covered by QuotaUnlockRibbon */}
      <div
        style={{
          flex: 1,
          backgroundColor: PALETTE.marigoldSoft,
          borderRadius: 28,
          border: `3.5px solid ${PALETTE.marigold}`,
          padding: 36,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ fontFamily: FONT_HEADING, fontSize: 46, fontWeight: 700, color: PALETTE.ink }}>
          33% Mahila Reservation Laagu Hoga
        </div>
      </div>
    </div>
  );
};
