import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { THEME } from "../theme";

export const PeakCrashHero: React.FC = () => {
  const frame = useCurrentFrame();
  const val = interpolate(frame, [0, 32], [1.75, 1.28], { extrapolateRight: "clamp" });
  return (
    <div style={{ width: "100%", background: "#FFF", border: `5px solid ${THEME.ink}`, borderRadius: 32, padding: "36px 40px", boxShadow: "12px 12px 0px #111827" }}>
      <div style={{ fontFamily: THEME.fontBody, fontSize: 38, fontWeight: 800, color: THEME.crimson, letterSpacing: 2 }}>24K GOLD CRASH</div>
      <div style={{ fontFamily: THEME.fontHeading, fontSize: 92, fontWeight: 800, color: THEME.ink, lineHeight: 1.0, fontVariantNumeric: "tabular-nums" }}>₹{val.toFixed(2)}L</div>
      <div style={{ fontFamily: THEME.fontBody, fontSize: 42, fontWeight: 700, color: THEME.inkMuted, marginTop: 8 }}>Per 10g • Peak ₹1.75L se drop</div>
    </div>
  );
};

export const PriceDropArrow: React.FC = () => {
  const frame = useCurrentFrame();
  const y = Math.sin(frame * 0.25) * 10;
  return (
    <svg width="160" height="160" viewBox="0 0 120 120" style={{ transform: `translateY(${y}px)` }}>
      <circle cx="60" cy="60" r="54" fill={THEME.crimson} stroke={THEME.ink} strokeWidth="5" />
      <path d="M60 28 V86 M36 64 L60 88 L84 64" stroke="#FFF" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
};

export const HookQuestionTag: React.FC = () => (
  <div style={{ background: THEME.amber, color: "#FFF", fontFamily: THEME.fontHeading, fontSize: 54, fontWeight: 800, padding: "14px 32px", borderRadius: 20, border: `4px solid ${THEME.ink}`, boxShadow: "6px 6px 0 #111827" }}>
    ITNA KYUN GIRA?
  </div>
);

export const BullionBarIcon: React.FC = () => (
  <svg width="150" height="100" viewBox="0 0 150 100">
    <polygon points="25,20 125,20 145,80 5,80" fill={THEME.amberBright} stroke={THEME.ink} strokeWidth="5" />
    <text x="75" y="60" textAnchor="middle" fontFamily="sans-serif" fontWeight="900" fontSize="24" fill={THEME.ink}>999.9</text>
  </svg>
);

export const SparkleAccent: React.FC<{ color?: string }> = ({ color = THEME.amber }) => {
  const frame = useCurrentFrame();
  const sc = 0.85 + Math.sin(frame * 0.25) * 0.2;
  return (
    <svg width="70" height="70" viewBox="0 0 60 60" style={{ transform: `scale(${sc})` }}>
      <path d="M30 4 L36 24 L56 30 L36 36 L30 56 L24 36 L4 30 L24 24 Z" fill={color} stroke={THEME.ink} strokeWidth="3" />
    </svg>
  );
};

export const ShaadiRingCard: React.FC = () => (
  <div style={{ flex: 1, background: "#FFF", border: `4px solid ${THEME.ink}`, borderRadius: 28, padding: 28, boxShadow: "8px 8px 0 #D97706" }}>
    <svg width="120" height="120" viewBox="0 0 100 100">
      <circle cx="50" cy="60" r="28" fill="none" stroke={THEME.amber} strokeWidth="10" />
      <polygon points="50,12 64,28 50,40 36,28" fill={THEME.tealBright} stroke={THEME.ink} strokeWidth="3" />
    </svg>
    <div style={{ fontFamily: THEME.fontHeading, fontSize: 52, fontWeight: 800, color: THEME.ink }}>SHAADI</div>
    <div style={{ fontFamily: THEME.fontBody, fontSize: 36, fontWeight: 700, color: THEME.inkMuted }}>Jewellery Budget</div>
  </div>
);

export const InvestChartCard: React.FC = () => (
  <div style={{ flex: 1, background: "#FFF", border: `4px solid ${THEME.ink}`, borderRadius: 28, padding: 28, boxShadow: "8px 8px 0 #0F766E" }}>
    <svg width="120" height="120" viewBox="0 0 100 100">
      <polyline points="10,80 35,55 58,68 90,22" fill="none" stroke={THEME.teal} strokeWidth="9" strokeLinecap="round" />
      <circle cx="90" cy="22" r="8" fill={THEME.crimson} />
    </svg>
    <div style={{ fontFamily: THEME.fontHeading, fontSize: 52, fontWeight: 800, color: THEME.ink }}>INVEST</div>
    <div style={{ fontFamily: THEME.fontBody, fontSize: 36, fontWeight: 700, color: THEME.inkMuted }}>Portfolio Value</div>
  </div>
);

export const ShockwaveBadge: React.FC = () => (
  <div style={{ background: THEME.crimson, color: "#FFF", fontFamily: THEME.fontHeading, fontSize: 56, fontWeight: 800, padding: "14px 36px", borderRadius: 99, border: `4px solid ${THEME.ink}` }}>
    BADA JHATKA!
  </div>
);

export const ImpactTagStrip: React.FC = () => (
  <div style={{ background: THEME.bgWarm, border: `3px solid ${THEME.ink}`, borderRadius: 16, padding: "10px 24px", fontFamily: THEME.fontBody, fontSize: 36, fontWeight: 800, color: THEME.ink }}>
    DONO PAR ASAR
  </div>
);

export const SpotPriceTicker: React.FC = () => {
  const frame = useCurrentFrame();
  const val = interpolate(frame, [0, 28], [1.10, 1.28], { extrapolateRight: "clamp" });
  return (
    <div style={{ width: "100%", background: "#FFF", border: `5px solid ${THEME.ink}`, borderRadius: 32, padding: "36px 40px", boxShadow: "12px 12px 0 #0F766E" }}>
      <div style={{ fontFamily: THEME.fontBody, fontSize: 38, fontWeight: 800, color: THEME.teal }}>CURRENT SPOT RATE</div>
      <div style={{ fontFamily: THEME.fontHeading, fontSize: 92, fontWeight: 800, color: THEME.ink, fontVariantNumeric: "tabular-nums" }}>₹{val.toFixed(2)}L</div>
      <div style={{ fontFamily: THEME.fontBody, fontSize: 40, fontWeight: 700, color: THEME.inkMuted }}>24K Pure Gold • 10 Grams</div>
    </div>
  );
};

export const Purity24KSeal: React.FC = () => (
  <div style={{ width: 150, height: 150, borderRadius: "50%", background: THEME.amberBright, border: `5px solid ${THEME.ink}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
    <span style={{ fontFamily: THEME.fontHeading, fontSize: 48, fontWeight: 800, color: THEME.ink }}>24K</span>
    <span style={{ fontFamily: THEME.fontBody, fontSize: 24, fontWeight: 800, color: THEME.ink }}>PURE</span>
  </div>
);

export const LiveDotPulse: React.FC = () => {
  const frame = useCurrentFrame();
  const op = 0.5 + Math.sin(frame * 0.3) * 0.5;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, background: "#FFF", border: `3px solid ${THEME.ink}`, borderRadius: 99, padding: "8px 22px" }}>
      <div style={{ width: 22, height: 22, borderRadius: "50%", background: THEME.crimson, opacity: op }} />
      <span style={{ fontFamily: THEME.fontBody, fontSize: 34, fontWeight: 800, color: THEME.ink }}>LIVE MARKET</span>
    </div>
  );
};

export const RangeBandPill: React.FC = () => (
  <div style={{ background: THEME.teal, color: "#FFF", fontFamily: THEME.fontBody, fontSize: 36, fontWeight: 800, padding: "10px 26px", borderRadius: 16, border: `3px solid ${THEME.ink}` }}>
    AAS-PAAS TRADE
  </div>
);

export const CornerBracketDecor: React.FC = () => (
  <svg width="80" height="80" viewBox="0 0 80 80">
    <path d="M10 40 V10 H40" fill="none" stroke={THEME.amber} strokeWidth="8" strokeLinecap="round" />
  </svg>
);
