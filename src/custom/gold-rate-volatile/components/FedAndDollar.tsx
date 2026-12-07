import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { THEME } from "../theme";

export const ReasonOneBadge: React.FC = () => (
  <div style={{ background: THEME.crimson, color: "#FFF", fontFamily: THEME.fontHeading, fontSize: 48, fontWeight: 800, padding: "12px 32px", borderRadius: 20, border: `4px solid ${THEME.ink}` }}>
    REASON #1
  </div>
);

export const UsFedBadge: React.FC = () => (
  <div style={{ display: "flex", alignItems: "center", gap: 20, background: "#FFF", border: `4px solid ${THEME.ink}`, borderRadius: 24, padding: "18px 32px", boxShadow: "8px 8px 0 #111827" }}>
    <svg width="80" height="80" viewBox="0 0 80 80">
      <polygon points="40,8 72,26 8,26" fill={THEME.ink} />
      <rect x="14" y="30" width="10" height="34" fill={THEME.teal} />
      <rect x="35" y="30" width="10" height="34" fill={THEME.teal} />
      <rect x="56" y="30" width="10" height="34" fill={THEME.teal} />
      <rect x="8" y="66" width="64" height="8" fill={THEME.ink} />
    </svg>
    <div style={{ fontFamily: THEME.fontHeading, fontSize: 56, fontWeight: 800, color: THEME.ink }}>US FED</div>
  </div>
);

export const RateHikeGauge: React.FC = () => {
  const frame = useCurrentFrame();
  const val = interpolate(frame, [0, 26], [0, 0.25], { extrapolateRight: "clamp" });
  const angle = interpolate(frame, [0, 26], [-70, 55], { extrapolateRight: "clamp" });
  return (
    <div style={{ width: "100%", background: "#FFF", border: `5px solid ${THEME.ink}`, borderRadius: 32, padding: "32px 36px", display: "flex", flexDirection: "column", alignItems: "center", boxShadow: "12px 12px 0 #DC2626" }}>
      <svg width="320" height="170" viewBox="0 0 240 130">
        <path d="M20 110 A100 100 0 0 1 220 110" fill="none" stroke="#E5E7EB" strokeWidth="22" strokeLinecap="round" />
        <path d="M20 110 A100 100 0 0 1 190 40" fill="none" stroke={THEME.crimson} strokeWidth="22" strokeLinecap="round" />
        <line x1="120" y1="110" x2={120 + Math.sin((angle * Math.PI) / 180) * 80} y2={110 - Math.cos((angle * Math.PI) / 180) * 80} stroke={THEME.ink} strokeWidth="8" strokeLinecap="round" />
        <circle cx="120" cy="110" r="12" fill={THEME.ink} />
      </svg>
      <div style={{ fontFamily: THEME.fontHeading, fontSize: 92, fontWeight: 800, color: THEME.crimson, fontVariantNumeric: "tabular-nums" }}>+{val.toFixed(2)}%</div>
      <div style={{ fontFamily: THEME.fontBody, fontSize: 40, fontWeight: 700, color: THEME.inkMuted }}>Interest Rate Hike</div>
    </div>
  );
};

export const FedSignalTag: React.FC = () => (
  <div style={{ background: THEME.bgWarm, border: `3px solid ${THEME.ink}`, borderRadius: 16, padding: "10px 24px", fontFamily: THEME.fontBody, fontSize: 36, fontWeight: 800, color: THEME.ink }}>
    RATE BADHANE WALA HAI
  </div>
);

export const RateArrowUp: React.FC = () => (
  <svg width="90" height="90" viewBox="0 0 80 80">
    <circle cx="40" cy="40" r="36" fill={THEME.crimson} stroke={THEME.ink} strokeWidth="4" />
    <path d="M40 58 V22 M24 36 L40 20 L56 36" stroke="#FFF" strokeWidth="7" strokeLinecap="round" fill="none" />
  </svg>
);

export const DollarVsGoldSeesaw: React.FC = () => {
  const frame = useCurrentFrame();
  const tilt = interpolate(frame, [0, 24], [0, -12], { extrapolateRight: "clamp" });
  return (
    <div style={{ width: "100%", background: "#FFF", border: `5px solid ${THEME.ink}`, borderRadius: 32, padding: "36px 32px", boxShadow: "12px 12px 0 #0F766E" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", transform: `rotate(${tilt}deg)` }}>
        <div style={{ background: THEME.teal, color: "#FFF", padding: "22px 32px", borderRadius: 22, border: `4px solid ${THEME.ink}` }}>
          <div style={{ fontFamily: THEME.fontHeading, fontSize: 64, fontWeight: 800 }}>USD ↑</div>
          <div style={{ fontFamily: THEME.fontBody, fontSize: 32, fontWeight: 700 }}>STRONG</div>
        </div>
        <div style={{ fontFamily: THEME.fontHeading, fontSize: 52, fontWeight: 800, color: THEME.ink }}>VS</div>
        <div style={{ background: THEME.amberBright, color: THEME.ink, padding: "22px 32px", borderRadius: 22, border: `4px solid ${THEME.ink}` }}>
          <div style={{ fontFamily: THEME.fontHeading, fontSize: 64, fontWeight: 800 }}>GOLD ↓</div>
          <div style={{ fontFamily: THEME.fontBody, fontSize: 32, fontWeight: 700 }}>PRESSURE</div>
        </div>
      </div>
    </div>
  );
};

export const PressureClamp: React.FC = () => (
  <div style={{ background: THEME.crimson, color: "#FFF", fontFamily: THEME.fontHeading, fontSize: 48, fontWeight: 800, padding: "14px 36px", borderRadius: 20, border: `4px solid ${THEME.ink}` }}>
    GOLD PAR PRESSURE
  </div>
);

export const DollarCoinIcon: React.FC = () => (
  <svg width="110" height="110" viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="44" fill={THEME.tealBright} stroke={THEME.ink} strokeWidth="5" />
    <text x="50" y="66" textAnchor="middle" fontFamily="sans-serif" fontWeight="900" fontSize="52" fill="#FFF">$</text>
  </svg>
);

export const CauseEffectArrow: React.FC = () => (
  <svg width="120" height="60" viewBox="0 0 120 60">
    <path d="M10 30 H96 M76 12 L100 30 L76 48" stroke={THEME.ink} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </svg>
);

export const MatlabPill: React.FC = () => (
  <div style={{ background: THEME.ink, color: "#FFF", fontFamily: THEME.fontHeading, fontSize: 42, fontWeight: 800, padding: "10px 28px", borderRadius: 99 }}>
    SIMPLE MATLAB
  </div>
);
