import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { THEME } from "../theme";

export const ReasonTwoBadge: React.FC = () => (
  <div style={{ background: THEME.amber, color: "#FFF", fontFamily: THEME.fontHeading, fontSize: 48, fontWeight: 800, padding: "12px 32px", borderRadius: 20, border: `4px solid ${THEME.ink}` }}>
    REASON #2
  </div>
);

export const CentralBankVault: React.FC = () => (
  <div style={{ display: "flex", alignItems: "center", gap: 20, background: "#FFF", border: `4px solid ${THEME.ink}`, borderRadius: 24, padding: "18px 32px", boxShadow: "8px 8px 0 #D97706" }}>
    <svg width="80" height="80" viewBox="0 0 80 80">
      <rect x="10" y="14" width="60" height="52" rx="10" fill={THEME.amberBright} stroke={THEME.ink} strokeWidth="5" />
      <circle cx="40" cy="40" r="14" fill="#FFF" stroke={THEME.ink} strokeWidth="4" />
    </svg>
    <div style={{ fontFamily: THEME.fontHeading, fontSize: 48, fontWeight: 800, color: THEME.ink }}>CENTRAL BANKS</div>
  </div>
);

export const IngotStack321T: React.FC = () => {
  const frame = useCurrentFrame();
  const val = Math.round(interpolate(frame, [0, 26], [0, 321], { extrapolateRight: "clamp" }));
  return (
    <div style={{ width: "100%", background: "#FFF", border: `5px solid ${THEME.ink}`, borderRadius: 32, padding: "36px 40px", boxShadow: "12px 12px 0 #D97706" }}>
      <div style={{ fontFamily: THEME.fontBody, fontSize: 38, fontWeight: 800, color: THEME.amber }}>Q3 2026 NET BUYING</div>
      <div style={{ fontFamily: THEME.fontHeading, fontSize: 92, fontWeight: 800, color: THEME.ink, fontVariantNumeric: "tabular-nums" }}>{val} TONNE</div>
      <div style={{ fontFamily: THEME.fontBody, fontSize: 40, fontWeight: 700, color: THEME.inkMuted }}>Global Reserves Added</div>
    </div>
  );
};

export const Q3StampBadge: React.FC = () => (
  <div style={{ background: THEME.teal, color: "#FFF", fontFamily: THEME.fontHeading, fontSize: 44, fontWeight: 800, padding: "10px 28px", borderRadius: 16, border: `4px solid ${THEME.ink}` }}>
    Q3 RECORD
  </div>
);

export const DipAccumulationRadar: React.FC = () => {
  const frame = useCurrentFrame();
  const rot = (frame * 4) % 360;
  return (
    <div style={{ width: "100%", background: "#FFF", border: `5px solid ${THEME.ink}`, borderRadius: 32, padding: "32px 36px", display: "flex", alignItems: "center", gap: 28, boxShadow: "12px 12px 0 #0F766E" }}>
      <svg width="140" height="140" viewBox="0 0 120 120" style={{ transform: `rotate(${rot}deg)` }}>
        <circle cx="60" cy="60" r="52" fill={THEME.bgTealTint} stroke={THEME.teal} strokeWidth="6" strokeDasharray="16 10" />
        <circle cx="60" cy="60" r="18" fill={THEME.teal} />
      </svg>
      <div>
        <div style={{ fontFamily: THEME.fontHeading, fontSize: 56, fontWeight: 800, color: THEME.ink }}>BADE PLAYERS</div>
        <div style={{ fontFamily: THEME.fontBody, fontSize: 38, fontWeight: 700, color: THEME.teal }}>Girawat mein bhi buying</div>
      </div>
    </div>
  );
};

export const WhaleBadge: React.FC = () => (
  <div style={{ background: THEME.ink, color: THEME.amberBright, fontFamily: THEME.fontHeading, fontSize: 42, fontWeight: 800, padding: "12px 28px", borderRadius: 99 }}>
    SMART MONEY
  </div>
);

export const VaultLockIcon: React.FC = () => (
  <svg width="90" height="90" viewBox="0 0 80 80">
    <rect x="16" y="34" width="48" height="36" rx="8" fill={THEME.amber} stroke={THEME.ink} strokeWidth="4" />
    <path d="M26 34 V22 A14 14 0 0 1 54 22 V34" fill="none" stroke={THEME.ink} strokeWidth="6" />
  </svg>
);

export const ReasonThreeBadge: React.FC = () => (
  <div style={{ background: THEME.teal, color: "#FFF", fontFamily: THEME.fontHeading, fontSize: 48, fontWeight: 800, padding: "12px 32px", borderRadius: 20, border: `4px solid ${THEME.ink}` }}>
    REASON #3
  </div>
);

export const EtfVaultCard: React.FC = () => (
  <div style={{ background: "#FFF", border: `4px solid ${THEME.ink}`, borderRadius: 24, padding: "16px 32px", fontFamily: THEME.fontHeading, fontSize: 48, fontWeight: 800, color: THEME.teal }}>
    INDIAN GOLD ETFs
  </div>
);

export const CroreCounter49399: React.FC = () => {
  const frame = useCurrentFrame();
  const val = Math.round(interpolate(frame, [0, 28], [12000, 49399], { extrapolateRight: "clamp" }));
  return (
    <div style={{ width: "100%", background: "#FFF", border: `5px solid ${THEME.ink}`, borderRadius: 32, padding: "36px 40px", boxShadow: "12px 12px 0 #0F766E" }}>
      <div style={{ fontFamily: THEME.fontBody, fontSize: 38, fontWeight: 800, color: THEME.teal }}>JAN–OCT 2026 INFLOW</div>
      <div style={{ fontFamily: THEME.fontHeading, fontSize: 88, fontWeight: 800, color: THEME.ink, fontVariantNumeric: "tabular-nums" }}>₹{val.toLocaleString("en-IN")} Cr</div>
      <div style={{ fontFamily: THEME.fontBody, fontSize: 40, fontWeight: 700, color: THEME.inkMuted }}>AMFI Verified Data</div>
    </div>
  );
};

export const InflowBarChart: React.FC = () => {
  const frame = useCurrentFrame();
  const h1 = interpolate(frame, [0, 20], [20, 90], { extrapolateRight: "clamp" });
  const h2 = interpolate(frame, [4, 24], [20, 140], { extrapolateRight: "clamp" });
  const h3 = interpolate(frame, [8, 28], [20, 210], { extrapolateRight: "clamp" });
  return (
    <div style={{ width: "100%", background: "#FFF", border: `5px solid ${THEME.ink}`, borderRadius: 32, padding: "32px 40px", display: "flex", alignItems: "flex-end", justifyContent: "space-around", height: 300, boxShadow: "12px 12px 0 #D97706" }}>
      <div style={{ width: 120, height: h1, background: THEME.bgWarm, border: `4px solid ${THEME.ink}`, borderRadius: 16 }} />
      <div style={{ width: 120, height: h2, background: THEME.amberBright, border: `4px solid ${THEME.ink}`, borderRadius: 16 }} />
      <div style={{ width: 120, height: h3, background: THEME.teal, border: `4px solid ${THEME.ink}`, borderRadius: 16 }} />
    </div>
  );
};

export const DigitalGoldChip: React.FC = () => (
  <div style={{ background: THEME.amberBright, color: THEME.ink, fontFamily: THEME.fontHeading, fontSize: 42, fontWeight: 800, padding: "12px 28px", borderRadius: 16, border: `4px solid ${THEME.ink}` }}>
    PAPER GOLD BOOM
  </div>
);

export const PaperGoldVsJewellery: React.FC = () => (
  <div style={{ width: "100%", display: "flex", gap: 24 }}>
    <div style={{ flex: 1, background: "#FFF", border: `4px solid ${THEME.ink}`, borderRadius: 28, padding: 28 }}>
      <div style={{ fontFamily: THEME.fontHeading, fontSize: 48, fontWeight: 800, color: THEME.amber }}>JEWELLERY</div>
      <div style={{ fontFamily: THEME.fontBody, fontSize: 34, fontWeight: 700, color: THEME.inkMuted }}>Physical Gold</div>
    </div>
    <div style={{ flex: 1, background: THEME.teal, color: "#FFF", border: `4px solid ${THEME.ink}`, borderRadius: 28, padding: 28 }}>
      <div style={{ fontFamily: THEME.fontHeading, fontSize: 48, fontWeight: 800 }}>PAPER GOLD</div>
      <div style={{ fontFamily: THEME.fontBody, fontSize: 34, fontWeight: 700 }}>ETFs & Digital</div>
    </div>
  </div>
);

export const TrendArrowUp: React.FC = () => (
  <svg width="100" height="100" viewBox="0 0 80 80">
    <circle cx="40" cy="40" r="36" fill={THEME.teal} stroke={THEME.ink} strokeWidth="4" />
    <path d="M22 52 L38 34 L48 44 L62 24" stroke="#FFF" strokeWidth="7" strokeLinecap="round" fill="none" />
  </svg>
);
