import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { WordSyncPop } from "./MotionPrimitives";

export const Shot06SmartMove: React.FC = () => {
  return (
    <div style={{ position: "absolute", inset: "100px 40px 520px 40px", display: "flex", flexDirection: "column", justifyContent: "space-around" }}>
      <WordSyncPop triggerFrame={0} direction="down">
        <div style={{ backgroundColor: PALETTE.indigoSoft, border: `4px solid ${PALETTE.indigo}`, borderRadius: 24, padding: "18px 32px", alignSelf: "flex-start", fontFamily: FONT_HEADING, fontSize: 54, fontWeight: 900, color: PALETTE.indigo }}>
          STRATEGY SHIFT 💡
        </div>
      </WordSyncPop>

      <WordSyncPop triggerFrame={24} direction="scale">
        <div style={{ backgroundColor: PALETTE.white, border: `6px solid ${PALETTE.ink}`, borderRadius: 38, padding: 48, boxShadow: `16px 16px 0px ${PALETTE.indigo}` }}>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 118, fontWeight: 900, color: PALETTE.indigo, lineHeight: 0.95 }}>SMART</div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 118, fontWeight: 900, color: PALETTE.ink, lineHeight: 1.0 }}>MOVE!</div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 52, fontWeight: 700, color: PALETTE.inkMuted, marginTop: 16 }}>Issue Size Reset</div>
        </div>
      </WordSyncPop>
    </div>
  );
};

export const Shot07OldSize: React.FC = () => {
  const frame = useCurrentFrame();
  const count = Math.round(interpolate(Math.min(frame, 36), [0, 36], [0, 6650]));
  const barH = interpolate(Math.min(frame, 36), [0, 36], [60, 420]);

  return (
    <div style={{ position: "absolute", inset: "100px 40px 520px 40px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 28 }}>
      <div style={{ flex: 1 }}>
        <WordSyncPop triggerFrame={0} direction="left">
          <div style={{ fontFamily: FONT_BODY, fontSize: 52, fontWeight: 800, color: PALETTE.coral }}>PEHLE DEMAND</div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 136, fontWeight: 900, color: PALETTE.ink, lineHeight: 1.0, marginTop: 14 }}>
            ₹{count.toLocaleString("en-IN")}
          </div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 82, fontWeight: 900, color: PALETTE.coral }}>CRORE</div>
        </WordSyncPop>
      </div>

      <div style={{ width: 220, height: 460, backgroundColor: PALETTE.coralSoft, border: `5px solid ${PALETTE.coral}`, borderRadius: 32, display: "flex", alignItems: "flex-end", padding: 18 }}>
        <div style={{ width: "100%", height: barH, backgroundColor: PALETTE.coral, borderRadius: 20 }} />
      </div>
    </div>
  );
};

export const Shot08HalfCut: React.FC = () => {
  const frame = useCurrentFrame();
  const count = Math.round(interpolate(Math.min(frame, 55), [15, 55], [6650, 3350], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));

  return (
    <div style={{ position: "absolute", inset: "100px 40px 520px 40px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      <WordSyncPop triggerFrame={10} direction="down">
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", backgroundColor: PALETTE.coralSoft, border: `4px solid ${PALETTE.coral}`, borderRadius: 28, padding: "20px 32px" }}>
          <span style={{ fontFamily: FONT_HEADING, fontSize: 64, fontWeight: 900, color: PALETTE.coral, textDecoration: "line-through" }}>₹6,650 Cr</span>
          <span style={{ fontFamily: FONT_HEADING, fontSize: 58, fontWeight: 900, color: PALETTE.white, backgroundColor: PALETTE.coral, padding: "8px 24px", borderRadius: 18 }}>50% CUT ✂️</span>
        </div>
      </WordSyncPop>

      <WordSyncPop triggerFrame={45} direction="scale">
        <div style={{ backgroundColor: PALETTE.white, border: `6px solid ${PALETTE.emerald}`, borderRadius: 38, padding: 44, boxShadow: `16px 16px 0px ${PALETTE.emerald}`, textAlign: "center" }}>
          <div style={{ fontFamily: FONT_BODY, fontSize: 52, fontWeight: 800, color: PALETTE.emerald }}>NEW ISSUE SIZE</div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 138, fontWeight: 900, color: PALETTE.ink, lineHeight: 1.0, marginTop: 10 }}>
            ₹{count.toLocaleString("en-IN")} Cr
          </div>
        </div>
      </WordSyncPop>
    </div>
  );
};

export const Shot09AhaOfs: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin(frame * 0.3) * 0.05;

  return (
    <div style={{ position: "absolute", inset: "100px 40px 520px 40px", display: "flex", flexDirection: "column", justifyContent: "space-around", alignItems: "center" }}>
      <WordSyncPop triggerFrame={0} direction="down">
        <div style={{ backgroundColor: PALETTE.amber, color: PALETTE.white, padding: "14px 36px", borderRadius: 24, fontFamily: FONT_HEADING, fontSize: 54, fontWeight: 900 }}>
          BIGGEST GREEN FLAG 🔥
        </div>
      </WordSyncPop>

      <WordSyncPop triggerFrame={6} direction="scale">
        <div style={{ width: 920, backgroundColor: PALETTE.white, border: `6px solid ${PALETTE.ink}`, borderRadius: 42, padding: 48, boxShadow: `18px 18px 0px ${PALETTE.amber}`, display: "flex", alignItems: "center", justifyContent: "space-between", transform: `scale(${pulse})` }}>
          <div>
            <div style={{ fontFamily: FONT_HEADING, fontSize: 148, fontWeight: 900, color: PALETTE.amber, lineHeight: 0.9 }}>₹0</div>
            <div style={{ fontFamily: FONT_HEADING, fontSize: 96, fontWeight: 900, color: PALETTE.ink, lineHeight: 1.05 }}>OFS!</div>
          </div>
          <svg width="160" height="160" viewBox="0 0 120 120">
            <rect x="15" y="45" width="90" height="65" rx="16" fill={PALETTE.amberSoft} stroke={PALETTE.ink} strokeWidth="6" />
            <path d="M35 45 V32 A25 25 0 0 1 85 32 V45" fill="none" stroke={PALETTE.ink} strokeWidth="8" strokeLinecap="round" />
            <circle cx="60" cy="77" r="10" fill={PALETTE.amber} />
          </svg>
        </div>
      </WordSyncPop>
    </div>
  );
};

export const Shot10Promoters: React.FC = () => {
  return (
    <div style={{ position: "absolute", inset: "100px 40px 520px 40px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      <WordSyncPop triggerFrame={0} direction="left">
        <div style={{ backgroundColor: PALETTE.white, border: `5px solid ${PALETTE.indigo}`, borderRadius: 34, padding: 38, boxShadow: `12px 12px 0px ${PALETTE.indigo}` }}>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 78, fontWeight: 900, color: PALETTE.indigo }}>PROMOTERS</div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 54, fontWeight: 800, color: PALETTE.ink, marginTop: 8 }}>0% Share Sale 🔒</div>
        </div>
      </WordSyncPop>

      <WordSyncPop triggerFrame={30} direction="right">
        <div style={{ backgroundColor: PALETTE.emeraldSoft, border: `5px solid ${PALETTE.emerald}`, borderRadius: 34, padding: 38, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontFamily: FONT_HEADING, fontSize: 64, fontWeight: 900, color: PALETTE.ink }}>NO EXIT!</span>
          <span style={{ fontFamily: FONT_HEADING, fontSize: 72, fontWeight: 900, color: PALETTE.emerald }}>✓ TRUST</span>
        </div>
      </WordSyncPop>
    </div>
  );
};
