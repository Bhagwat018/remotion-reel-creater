import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE, SPRING_SLAM } from "../theme";
import { WordSyncPop } from "./MotionPrimitives";

export const Shot01Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin(frame * 0.25) * 0.04;

  return (
    <div style={{ position: "absolute", inset: "100px 40px 520px 40px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 16, backgroundColor: PALETTE.coralSoft, border: `4px solid ${PALETTE.coral}`, borderRadius: 24, padding: "14px 28px" }}>
        <svg width="44" height="44" viewBox="0 0 24 24" fill="none">
          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill={PALETTE.coral} />
        </svg>
        <span style={{ fontFamily: FONT_HEADING, fontSize: 52, fontWeight: 900, color: PALETTE.coral }}>OYO IPO SHOCKER</span>
      </div>

      <div
        style={{
          backgroundColor: PALETTE.white,
          border: `5px solid ${PALETTE.ink}`,
          borderRadius: 36,
          padding: 42,
          boxShadow: `14px 14px 0px ${PALETTE.coral}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 24,
        }}
      >
        <div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 132, fontWeight: 900, color: PALETTE.coral, lineHeight: 0.95 }}>OYO</div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 54, fontWeight: 800, color: PALETTE.ink, marginTop: 12 }}>KABHI PROFIT?</div>
        </div>
        <svg width="150" height="150" viewBox="0 0 120 120" style={{ transform: `scale(${pulse})` }}>
          <rect x="12" y="20" width="96" height="80" rx="18" fill={PALETTE.coralSoft} stroke={PALETTE.coral} strokeWidth="6" />
          <circle cx="42" cy="52" r="10" fill={PALETTE.coral} />
          <path d="M36 82 L84 82" stroke={PALETTE.coral} strokeWidth="8" strokeLinecap="round" />
          <path d="M72 40 L92 60 M92 40 L72 60" stroke={PALETTE.ink} strokeWidth="8" strokeLinecap="round" />
        </svg>
      </div>

      <WordSyncPop triggerFrame={22} direction="up">
        <div style={{ alignSelf: "flex-end", backgroundColor: PALETTE.ink, color: PALETTE.white, padding: "18px 34px", borderRadius: 24, fontFamily: FONT_HEADING, fontSize: 56, fontWeight: 900, transform: "rotate(-2deg)" }}>
          SAB GALAT THE!
        </div>
      </WordSyncPop>
    </div>
  );
};

export const Shot02Myth: React.FC = () => {
  const frame = useCurrentFrame();
  const needleRot = interpolate(Math.min(frame, 35), [0, 35], [-10, -70]);

  return (
    <div style={{ position: "absolute", inset: "100px 40px 520px 40px", display: "flex", flexDirection: "column", justifyContent: "center", gap: 36 }}>
      <WordSyncPop triggerFrame={0} direction="left">
        <div style={{ fontFamily: FONT_HEADING, fontSize: 112, fontWeight: 900, color: PALETTE.ink, lineHeight: 1.0 }}>
          "NO PROFIT" <span style={{ color: PALETTE.coral }}>MYTH</span>
        </div>
      </WordSyncPop>

      <WordSyncPop triggerFrame={8} direction="scale">
        <div style={{ backgroundColor: PALETTE.white, border: `5px solid ${PALETTE.coral}`, borderRadius: 36, padding: 40, boxShadow: `0 20px 50px ${PALETTE.coral}25`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <svg width="240" height="160" viewBox="0 0 200 130">
            <path d="M 20 110 A 80 80 0 0 1 180 110" fill="none" stroke={PALETTE.coralSoft} strokeWidth="22" strokeLinecap="round" />
            <path d="M 20 110 A 80 80 0 0 1 90 32" fill="none" stroke={PALETTE.coral} strokeWidth="22" strokeLinecap="round" />
            <g transform={`translate(100,110) rotate(${needleRot})`}>
              <line x1="0" y1="0" x2="0" y2="-65" stroke={PALETTE.ink} strokeWidth="8" strokeLinecap="round" />
              <circle cx="0" cy="0" r="12" fill={PALETTE.ink} />
            </g>
          </svg>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontFamily: FONT_HEADING, fontSize: 96, fontWeight: 900, color: PALETTE.coral }}>LOSS?</div>
            <div style={{ fontFamily: FONT_BODY, fontSize: 52, fontWeight: 700, color: PALETTE.inkMuted }}>Market Doubt</div>
          </div>
        </div>
      </WordSyncPop>
    </div>
  );
};

export const Shot03Twist: React.FC = () => {
  const frame = useCurrentFrame();
  const ringScale = 1 + (frame % 30) * 0.03;

  return (
    <div style={{ position: "absolute", inset: "100px 40px 520px 40px", display: "flex", flexDirection: "column", justifyContent: "space-around", alignItems: "center" }}>
      <WordSyncPop triggerFrame={0} direction="down">
        <div style={{ backgroundColor: PALETTE.amberSoft, border: `4px solid ${PALETTE.amber}`, borderRadius: 24, padding: "16px 36px", fontFamily: FONT_HEADING, fontSize: 56, fontWeight: 900, color: PALETTE.ink }}>
          PLOT TWIST ⚡
        </div>
      </WordSyncPop>

      <WordSyncPop triggerFrame={45} direction="scale">
        <div style={{ position: "relative", width: 880, backgroundColor: PALETTE.white, border: `6px solid ${PALETTE.ink}`, borderRadius: 40, padding: "54px 40px", textAlign: "center", boxShadow: `16px 16px 0px ${PALETTE.amber}` }}>
          <div style={{ position: "absolute", inset: -18, border: `4px dashed ${PALETTE.amber}`, borderRadius: 50, transform: `scale(${ringScale})`, opacity: 0.45 }} />
          <div style={{ fontFamily: FONT_HEADING, fontSize: 124, fontWeight: 900, color: PALETTE.amber, lineHeight: 1 }}>CHAUNK</div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 108, fontWeight: 900, color: PALETTE.ink, lineHeight: 1.05 }}>JAOGE!</div>
        </div>
      </WordSyncPop>
    </div>
  );
};

export const Shot04Prism: React.FC = () => {
  const frame = useCurrentFrame();
  const rot = Math.sin(frame * 0.08) * 6;

  return (
    <div style={{ position: "absolute", inset: "100px 40px 520px 40px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      <WordSyncPop triggerFrame={0} direction="left">
        <div style={{ fontFamily: FONT_BODY, fontSize: 52, fontWeight: 800, color: PALETTE.indigo }}>PARENT COMPANY</div>
      </WordSyncPop>

      <WordSyncPop triggerFrame={18} direction="scale">
        <div style={{ backgroundColor: PALETTE.white, border: `5px solid ${PALETTE.indigo}`, borderRadius: 36, padding: 40, display: "flex", alignItems: "center", gap: 32, boxShadow: `14px 14px 0px ${PALETTE.indigo}` }}>
          <svg width="150" height="150" viewBox="0 0 120 120" style={{ transform: `rotate(${rot}deg)` }}>
            <polygon points="60,10 110,95 10,95" fill={PALETTE.indigoSoft} stroke={PALETTE.indigo} strokeWidth="6" />
            <polygon points="60,10 60,95 110,95" fill={PALETTE.indigo} opacity="0.35" />
          </svg>
          <div>
            <div style={{ fontFamily: FONT_HEADING, fontSize: 120, fontWeight: 900, color: PALETTE.indigo, lineHeight: 0.95 }}>PRISM</div>
            <div style={{ fontFamily: FONT_BODY, fontSize: 52, fontWeight: 700, color: PALETTE.ink, marginTop: 10 }}>OYO Parent</div>
          </div>
        </div>
      </WordSyncPop>

      <WordSyncPop triggerFrame={40} direction="right">
        <div style={{ backgroundColor: PALETTE.emeraldSoft, border: `4px solid ${PALETTE.emerald}`, borderRadius: 28, padding: "24px 34px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontFamily: FONT_HEADING, fontSize: 64, fontWeight: 900, color: PALETTE.ink }}>SEBI</span>
          <span style={{ fontFamily: FONT_BODY, fontSize: 52, fontWeight: 800, color: PALETTE.emerald }}>IPO NOD ✓</span>
        </div>
      </WordSyncPop>
    </div>
  );
};

export const Shot05Sebi: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const slam = spring({ frame, fps, config: SPRING_SLAM });
  const stampScale = interpolate(slam, [0, 1], [2.2, 1]);

  return (
    <div style={{ position: "absolute", inset: "100px 40px 520px 40px", display: "flex", flexDirection: "column", justifyContent: "space-around", alignItems: "center" }}>
      <div
        style={{
          transform: `scale(${stampScale}) rotate(-6deg)`,
          backgroundColor: PALETTE.emeraldSoft,
          border: `8px solid ${PALETTE.emerald}`,
          borderRadius: 32,
          padding: "32px 56px",
          boxShadow: `0 20px 50px ${PALETTE.emerald}40`,
        }}
      >
        <div style={{ fontFamily: FONT_HEADING, fontSize: 112, fontWeight: 900, color: PALETTE.emerald, letterSpacing: 4 }}>APPROVED ✓</div>
      </div>

      <WordSyncPop triggerFrame={45} direction="left">
        <div style={{ width: 920, backgroundColor: PALETTE.white, border: `5px solid ${PALETTE.ink}`, borderRadius: 32, padding: "30px 40px", display: "flex", alignItems: "center", justifyContent: "space-between", boxShadow: `12px 12px 0px ${PALETTE.ink}` }}>
          <div>
            <div style={{ fontFamily: FONT_HEADING, fontSize: 72, fontWeight: 900, color: PALETTE.ink }}>FAST-TRACK</div>
            <div style={{ fontFamily: FONT_BODY, fontSize: 52, fontWeight: 700, color: PALETTE.emerald }}>IPO Launch</div>
          </div>
          <svg width="130" height="130" viewBox="0 0 100 100">
            <path d="M50 10 C68 30 72 58 66 78 L34 78 C28 58 32 30 50 10 Z" fill={PALETTE.emerald} />
            <circle cx="50" cy="42" r="10" fill={PALETTE.white} />
            <path d="M34 65 L18 82 L34 78 Z" fill={PALETTE.ink} />
            <path d="M66 65 L82 82 L66 78 Z" fill={PALETTE.ink} />
          </svg>
        </div>
      </WordSyncPop>
    </div>
  );
};
