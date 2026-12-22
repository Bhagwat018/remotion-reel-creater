import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { THEME } from "../theme";

export const VolatilityWaveMeter: React.FC = () => {
  const frame = useCurrentFrame();
  const points = Array.from({ length: 9 }, (_, i) => {
    const x = 30 + i * 70;
    const y = 110 + Math.sin(frame * 0.25 + i * 1.1) * 55;
    return `${x},${y}`;
  }).join(" ");
  return (
    <div style={{ width: "100%", background: "#FFF", border: `5px solid ${THEME.ink}`, borderRadius: 32, padding: "32px 36px", boxShadow: "12px 12px 0 #D97706" }}>
      <div style={{ fontFamily: THEME.fontBody, fontSize: 38, fontWeight: 800, color: THEME.crimson }}>DAILY VOLATILITY</div>
      <svg width="100%" height="200" viewBox="0 0 620 220">
        <polyline points={points} fill="none" stroke={THEME.amber} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div style={{ fontFamily: THEME.fontHeading, fontSize: 56, fontWeight: 800, color: THEME.ink }}>UPAR-NEECHE SWING</div>
    </div>
  );
};

export const AhaBurstRing: React.FC = () => {
  const frame = useCurrentFrame();
  const sc = 0.9 + Math.sin(frame * 0.3) * 0.12;
  return (
    <div style={{ transform: `scale(${sc})`, background: THEME.amber, color: "#FFF", fontFamily: THEME.fontHeading, fontSize: 48, fontWeight: 800, padding: "12px 34px", borderRadius: 99, border: `4px solid ${THEME.ink}` }}>
      YEHI ASLI WAJAH HAI!
    </div>
  );
};

export const ShareForwardCard: React.FC = () => (
  <div style={{ width: "100%", background: "#FFF", border: `5px solid ${THEME.ink}`, borderRadius: 32, padding: "36px 40px", boxShadow: "12px 12px 0 #0F766E" }}>
    <div style={{ fontFamily: THEME.fontHeading, fontSize: 64, fontWeight: 800, color: THEME.ink }}>DOST KO BHEJO</div>
    <div style={{ fontFamily: THEME.fontBody, fontSize: 42, fontWeight: 700, color: THEME.teal, marginTop: 10 }}>Jo Gold Kharidne Wala Hai!</div>
  </div>
);

export const FriendPingBadge: React.FC = () => (
  <div style={{ background: THEME.amberBright, color: THEME.ink, fontFamily: THEME.fontHeading, fontSize: 44, fontWeight: 800, padding: "12px 30px", borderRadius: 20, border: `4px solid ${THEME.ink}` }}>
    SHARE NOW ↗
  </div>
);

export const EducationalShield: React.FC = () => (
  <div style={{ width: "100%", background: "#FFF", border: `5px solid ${THEME.ink}`, borderRadius: 32, padding: "36px 40px", display: "flex", alignItems: "center", gap: 28, boxShadow: "12px 12px 0 #111827" }}>
    <svg width="110" height="110" viewBox="0 0 100 100">
      <path d="M50 10 L86 24 V52 C86 74 50 92 50 92 C50 92 14 74 14 52 V24 Z" fill={THEME.teal} stroke={THEME.ink} strokeWidth="5" />
      <path d="M34 50 L46 62 L68 38" fill="none" stroke="#FFF" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    <div>
      <div style={{ fontFamily: THEME.fontHeading, fontSize: 52, fontWeight: 800, color: THEME.ink }}>EDUCATIONAL ONLY</div>
      <div style={{ fontFamily: THEME.fontBody, fontSize: 38, fontWeight: 700, color: THEME.crimson }}>Koi Buying Advice Nahi</div>
    </div>
  </div>
);

export const DisclaimerBanner: React.FC = () => (
  <div style={{ background: THEME.bgWarm, border: `3px solid ${THEME.ink}`, borderRadius: 16, padding: "12px 28px", fontFamily: THEME.fontBody, fontSize: 36, fontWeight: 800, color: THEME.ink }}>
    RESEARCH BEFORE INVESTING
  </div>
);

export const PollVoteSplit: React.FC = () => {
  const frame = useCurrentFrame();
  const w1 = interpolate(frame, [0, 20], [10, 58], { extrapolateRight: "clamp" });
  const w2 = interpolate(frame, [0, 20], [10, 42], { extrapolateRight: "clamp" });
  return (
    <div style={{ width: "100%", background: "#FFF", border: `5px solid ${THEME.ink}`, borderRadius: 32, padding: "32px 36px", boxShadow: "12px 12px 0 #D97706" }}>
      <div style={{ fontFamily: THEME.fontHeading, fontSize: 52, fontWeight: 800, color: THEME.ink, marginBottom: 20 }}>AAP KYA KAROGE?</div>
      <div style={{ marginBottom: 18 }}>
        <div style={{ fontFamily: THEME.fontBody, fontSize: 38, fontWeight: 800, color: THEME.teal }}>WAIT KARUNGA ({Math.round(w1)}%)</div>
        <div style={{ height: 28, width: `${w1}%`, background: THEME.teal, borderRadius: 12, border: `3px solid ${THEME.ink}`, marginTop: 6 }} />
      </div>
      <div>
        <div style={{ fontFamily: THEME.fontBody, fontSize: 38, fontWeight: 800, color: THEME.amber }}>DIP PAR KHARIDUNGA ({Math.round(w2)}%)</div>
        <div style={{ height: 28, width: `${w2}%`, background: THEME.amberBright, borderRadius: 12, border: `3px solid ${THEME.ink}`, marginTop: 6 }} />
      </div>
    </div>
  );
};

export const TechWithGenzFollow: React.FC = () => {
  const frame = useCurrentFrame();
  const sc = 1 + Math.sin(frame * 0.25) * 0.04;
  return (
    <div style={{ transform: `scale(${sc})`, background: THEME.ink, color: "#FFF", border: `5px solid ${THEME.amberBright}`, borderRadius: 99, padding: "20px 44px", display: "flex", alignItems: "center", gap: 20, boxShadow: "0 12px 30px rgba(0,0,0,0.22)" }}>
      <span style={{ fontFamily: THEME.fontHeading, fontSize: 52, fontWeight: 800 }}>FOLLOW @techwith.genz</span>
    </div>
  );
};

export const LoopArrowBadge: React.FC = () => (
  <div style={{ background: THEME.amber, color: "#FFF", fontFamily: THEME.fontBody, fontSize: 36, fontWeight: 800, padding: "10px 26px", borderRadius: 99, border: `3px solid ${THEME.ink}` }}>
    ↻ COMMENT BELOW
  </div>
);
