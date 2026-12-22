import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { WordSyncPop } from "./MotionPrimitives";

export const Shot11Growth: React.FC = () => {
  const frame = useCurrentFrame();
  const pct = Math.round(interpolate(Math.min(frame, 30), [0, 30], [0, 100]));

  return (
    <div style={{ position: "absolute", inset: "100px 40px 520px 40px", display: "flex", flexDirection: "column", justifyContent: "space-around", alignItems: "center" }}>
      <WordSyncPop triggerFrame={0} direction="up">
        <div style={{ width: 920, backgroundColor: PALETTE.white, border: `6px solid ${PALETTE.emerald}`, borderRadius: 40, padding: 48, boxShadow: `16px 16px 0px ${PALETTE.emerald}`, textAlign: "center" }}>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 152, fontWeight: 900, color: PALETTE.emerald, lineHeight: 0.95 }}>{pct}%</div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 78, fontWeight: 900, color: PALETTE.ink, marginTop: 12 }}>GROWTH CAPITAL</div>
          <div style={{ marginTop: 28, height: 34, width: "100%", backgroundColor: PALETTE.emeraldSoft, borderRadius: 20, overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${pct}%`, backgroundColor: PALETTE.emerald, borderRadius: 20 }} />
          </div>
        </div>
      </WordSyncPop>
    </div>
  );
};

export const Shot12Turnaround: React.FC = () => {
  const frame = useCurrentFrame();
  const dashOffset = interpolate(Math.min(frame, 36), [0, 36], [520, 0]);

  return (
    <div style={{ position: "absolute", inset: "100px 40px 520px 40px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      <WordSyncPop triggerFrame={0} direction="left">
        <div style={{ fontFamily: FONT_HEADING, fontSize: 96, fontWeight: 900, color: PALETTE.emerald, lineHeight: 1.0 }}>
          PROFITABLE <span style={{ color: PALETTE.ink }}>TURNAROUND</span>
        </div>
      </WordSyncPop>

      <div style={{ backgroundColor: PALETTE.white, border: `5px solid ${PALETTE.ink}`, borderRadius: 36, padding: 36, boxShadow: `14px 14px 0px ${PALETTE.emerald}` }}>
        <svg width="880" height="280" viewBox="0 0 880 280">
          <path d="M 40 80 Q 280 260 460 180 T 830 40" fill="none" stroke={PALETTE.emeraldSoft} strokeWidth="22" strokeLinecap="round" />
          <path
            d="M 40 80 Q 280 260 460 180 T 830 40"
            fill="none"
            stroke={PALETTE.emerald}
            strokeWidth="16"
            strokeLinecap="round"
            strokeDasharray="520"
            strokeDashoffset={dashOffset}
          />
          <circle cx="830" cy="40" r="18" fill={PALETTE.emerald} />
        </svg>
      </div>
    </div>
  );
};

export const Shot13Listing: React.FC = () => {
  const frame = useCurrentFrame();
  const wiggle = Math.sin(frame * 0.45) * 8;

  return (
    <div style={{ position: "absolute", inset: "100px 40px 520px 40px", display: "flex", flexDirection: "column", justifyContent: "space-around", alignItems: "center" }}>
      <WordSyncPop triggerFrame={0} direction="down">
        <div style={{ backgroundColor: PALETTE.amberSoft, border: `5px solid ${PALETTE.amber}`, borderRadius: 32, padding: "24px 44px", fontFamily: FONT_HEADING, fontSize: 64, fontWeight: 900, color: PALETTE.ink }}>
          ASLI TEST ⚡
        </div>
      </WordSyncPop>

      <WordSyncPop triggerFrame={20} direction="scale">
        <div style={{ width: 920, backgroundColor: PALETTE.white, border: `6px solid ${PALETTE.ink}`, borderRadius: 40, padding: 48, boxShadow: `16px 16px 0px ${PALETTE.amber}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontFamily: FONT_HEADING, fontSize: 108, fontWeight: 900, color: PALETTE.ink, lineHeight: 0.95 }}>LISTING</div>
            <div style={{ fontFamily: FONT_HEADING, fontSize: 108, fontWeight: 900, color: PALETTE.amber, lineHeight: 1.0 }}>DAY!</div>
          </div>
          <svg width="150" height="150" viewBox="0 0 120 120" style={{ transform: `rotate(${wiggle}deg)` }}>
            <path d="M60 18 C40 18 28 34 28 56 L22 82 L98 82 L92 56 C92 34 80 18 60 18 Z" fill={PALETTE.amberSoft} stroke={PALETTE.ink} strokeWidth="6" />
            <circle cx="60" cy="94" r="10" fill={PALETTE.amber} />
          </svg>
        </div>
      </WordSyncPop>
    </div>
  );
};

export const Shot14Poll: React.FC = () => {
  const frame = useCurrentFrame();
  const applyW = interpolate(Math.min(frame, 35), [0, 35], [10, 68]);
  const avoidW = interpolate(Math.min(frame, 35), [0, 35], [10, 32]);

  return (
    <div style={{ position: "absolute", inset: "100px 40px 520px 40px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      <WordSyncPop triggerFrame={0} direction="down">
        <div style={{ fontFamily: FONT_HEADING, fontSize: 88, fontWeight: 900, color: PALETTE.ink, lineHeight: 1.05 }}>
          AAP <span style={{ color: PALETTE.indigo }}>APPLY</span> KAROGE?
        </div>
      </WordSyncPop>

      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ backgroundColor: PALETTE.white, border: `4px solid ${PALETTE.emerald}`, borderRadius: 28, padding: 28 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_HEADING, fontSize: 52, fontWeight: 900, color: PALETTE.ink }}>
            <span>👍 APPLY</span>
            <span style={{ color: PALETTE.emerald }}>{Math.round(applyW)}%</span>
          </div>
          <div style={{ marginTop: 14, height: 26, backgroundColor: PALETTE.emeraldSoft, borderRadius: 14, overflow: "hidden" }}>
            <div style={{ width: `${applyW}%`, height: "100%", backgroundColor: PALETTE.emerald }} />
          </div>
        </div>

        <div style={{ backgroundColor: PALETTE.white, border: `4px solid ${PALETTE.coral}`, borderRadius: 28, padding: 28 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_HEADING, fontSize: 52, fontWeight: 900, color: PALETTE.ink }}>
            <span>👎 AVOID</span>
            <span style={{ color: PALETTE.coral }}>{Math.round(avoidW)}%</span>
          </div>
          <div style={{ marginTop: 14, height: 26, backgroundColor: PALETTE.coralSoft, borderRadius: 14, overflow: "hidden" }}>
            <div style={{ width: `${avoidW}%`, height: "100%", backgroundColor: PALETTE.coral }} />
          </div>
        </div>
      </div>
    </div>
  );
};

export const Shot15Cta: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin(frame * 0.25) * 0.04;

  return (
    <div style={{ position: "absolute", inset: "100px 40px 220px 40px", display: "flex", flexDirection: "column", justifyContent: "space-between", alignItems: "center" }}>
      <WordSyncPop triggerFrame={0} direction="down">
        <div style={{ fontFamily: FONT_HEADING, fontSize: 82, fontWeight: 900, color: PALETTE.ink, textAlign: "center" }}>
          COMMENT MEIN BATAO 👇
        </div>
      </WordSyncPop>

      <WordSyncPop triggerFrame={15} direction="scale">
        <div
          style={{
            backgroundColor: PALETTE.indigo,
            color: PALETTE.white,
            border: `6px solid ${PALETTE.ink}`,
            borderRadius: 40,
            padding: "40px 64px",
            boxShadow: `16px 16px 0px ${PALETTE.ink}`,
            transform: `scale(${pulse})`,
            textAlign: "center",
          }}
        >
          <div style={{ fontFamily: FONT_HEADING, fontSize: 78, fontWeight: 900 }}>FOLLOW</div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 56, fontWeight: 800, marginTop: 8 }}>@techwith.genz</div>
        </div>
      </WordSyncPop>

      {/* Disclaimer in its own bottom window, never overlapping caption zone */}
      <div style={{ fontFamily: FONT_BODY, fontSize: 36, fontWeight: 600, color: PALETTE.inkMuted, textAlign: "center" }}>
        Educational purpose only. Not SEBI-registered advice.
      </div>
    </div>
  );
};
