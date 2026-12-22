import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY_FONT, HEADING_FONT, PALETTE, SAFE } from "../theme";

const cardStyle: React.CSSProperties = {
  backgroundColor: PALETTE.surface,
  border: `4px solid ${PALETTE.border}`,
  borderRadius: 28,
  boxShadow: "0 12px 0 rgba(24,24,27,0.14)",
  padding: "36px",
};

export const ShotContainer: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, 90], [1, 1.03], { extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        top: SAFE.top,
        left: SAFE.side,
        right: SAFE.side,
        height: 1080,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        transform: `scale(${zoom})`,
        transformOrigin: "center center",
      }}
    >
      {children}
    </div>
  );
};

export const TopBadge: React.FC<{ text: string; color?: string; bg?: string }> = ({
  text,
  color = PALETTE.surface,
  bg = PALETTE.ink,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  return (
    <div
      style={{
        alignSelf: "flex-start",
        backgroundColor: bg,
        color,
        fontFamily: HEADING_FONT,
        fontWeight: 700,
        fontSize: 28,
        padding: "10px 24px",
        borderRadius: 999,
        border: `3px solid ${PALETTE.border}`,
        transform: `scale(${s})`,
        letterSpacing: "0.02em",
      }}
    >
      {text}
    </div>
  );
};

export const HookThreeIpoHero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 12, stiffness: 150 } });
  const floatY = Math.sin(frame * 0.12) * 8;

  return (
    <div style={{ ...cardStyle, transform: `scale(${pop}) translateY(${floatY}px)` }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span
          style={{
            fontFamily: HEADING_FONT,
            fontWeight: 700,
            fontSize: 88,
            color: PALETTE.crimson,
            fontVariantNumeric: "tabular-nums",
            lineHeight: 1,
          }}
        >
          3 IPOs
        </span>
        <div
          style={{
            backgroundColor: PALETTE.amberLight,
            border: `3px solid ${PALETTE.border}`,
            borderRadius: 16,
            padding: "12px 20px",
            fontFamily: HEADING_FONT,
            fontWeight: 700,
            fontSize: 28,
            color: PALETTE.ink,
          }}
        >
          LAST DAY
        </div>
      </div>
      <div
        style={{
          marginTop: 24,
          fontFamily: HEADING_FONT,
          fontWeight: 700,
          fontSize: 58,
          color: PALETTE.ink,
          lineHeight: 1.15,
        }}
      >
        Aaj Band Ho Rahe Hain!
      </div>
      <div style={{ display: "flex", gap: 14, marginTop: 28, flexWrap: "wrap" }}>
        {["TMC Transformers", "Travelstack Tech", "Integris Medtech"].map((name, idx) => (
          <div
            key={name}
            style={{
              backgroundColor: idx === 0 ? PALETTE.tealLight : idx === 1 ? PALETTE.amberLight : PALETTE.crimsonLight,
              border: `2.5px solid ${PALETTE.border}`,
              borderRadius: 14,
              padding: "10px 18px",
              fontFamily: BODY_FONT,
              fontWeight: 700,
              fontSize: 26,
              color: PALETTE.ink,
            }}
          >
            {idx + 1}. {name}
          </div>
        ))}
      </div>
    </div>
  );
};

export const ProfitTrapMagnifier: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 12, stiffness: 140 } });
  const pulse = 1 + Math.sin(frame * 0.2) * 0.03;

  return (
    <div style={{ ...cardStyle, backgroundColor: PALETTE.crimsonLight, transform: `scale(${s})` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <svg width="92" height="92" viewBox="0 0 92 92" style={{ transform: `scale(${pulse})` }}>
          <circle cx="46" cy="46" r="42" fill={PALETTE.crimson} stroke={PALETTE.ink} strokeWidth="4" />
          <path d="M46 24V52" stroke="#FFF" strokeWidth="8" strokeLinecap="round" />
          <circle cx="46" cy="66" r="5" fill="#FFF" />
        </svg>
        <div>
          <div style={{ fontFamily: HEADING_FONT, fontWeight: 700, fontSize: 64, color: PALETTE.crimson }}>
            MUNAFA = PENCH!
          </div>
          <div style={{ fontFamily: BODY_FONT, fontWeight: 600, fontSize: 32, color: PALETTE.ink }}>
            Teeno ke numbers mein ek catch hai
          </div>
        </div>
      </div>
    </div>
  );
};

export const EntityIpoCard: React.FC<{
  num: string;
  name: string;
  sector: string;
  accent: string;
  iconType: "transformer" | "travel" | "medtech";
}> = ({ num, name, sector, accent, iconType }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 13, stiffness: 150 } });
  const rot = Math.sin(frame * 0.08) * 3;

  return (
    <div style={{ ...cardStyle, transform: `scale(${s})` }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div
          style={{
            backgroundColor: accent,
            color: "#FFF",
            fontFamily: HEADING_FONT,
            fontWeight: 700,
            fontSize: 40,
            padding: "10px 26px",
            borderRadius: 18,
            border: `3px solid ${PALETTE.border}`,
          }}
        >
          IPO #{num}
        </div>
        <svg width="96" height="96" viewBox="0 0 96 96" style={{ transform: `rotate(${rot}deg)` }}>
          <rect x="6" y="6" width="84" height="84" rx="22" fill={PALETTE.bgAlt} stroke={PALETTE.ink} strokeWidth="4" />
          {iconType === "transformer" && (
            <path d="M52 20L32 50H48L44 76L64 46H48L52 20Z" fill={accent} stroke={PALETTE.ink} strokeWidth="3" />
          )}
          {iconType === "travel" && (
            <path d="M24 54L72 28L56 72L46 54L24 54Z" fill={accent} stroke={PALETTE.ink} strokeWidth="3" />
          )}
          {iconType === "medtech" && (
            <path d="M40 24H56V40H72V56H56V72H40V56H24V40H40V24Z" fill={accent} stroke={PALETTE.ink} strokeWidth="3" />
          )}
        </svg>
      </div>
      <div style={{ marginTop: 28, fontFamily: HEADING_FONT, fontWeight: 700, fontSize: 64, color: PALETTE.ink }}>
        {name}
      </div>
      <div style={{ marginTop: 12, fontFamily: BODY_FONT, fontWeight: 600, fontSize: 32, color: PALETTE.muted }}>
        {sector}
      </div>
    </div>
  );
};

export const PriceBandRangeSlider: React.FC<{ low: number; high: number; lot: string; accent: string }> = ({
  low,
  high,
  lot,
  accent,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fill = spring({ frame, fps, config: { damping: 16, stiffness: 120 } });
  const val = Math.round(interpolate(fill, [0, 1], [low, high]));

  return (
    <div style={cardStyle}>
      <div style={{ fontFamily: BODY_FONT, fontWeight: 700, fontSize: 30, color: PALETTE.muted }}>
        PRICE BAND (1 SHARE)
      </div>
      <div
        style={{
          marginTop: 12,
          fontFamily: HEADING_FONT,
          fontWeight: 700,
          fontSize: 84,
          color: accent,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        ₹{low} – ₹{val}
      </div>
      <div
        style={{
          marginTop: 24,
          height: 24,
          backgroundColor: PALETTE.bgAlt,
          borderRadius: 999,
          border: `3px solid ${PALETTE.border}`,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${fill * 100}%`,
            height: "100%",
            backgroundColor: accent,
          }}
        />
      </div>
      <div
        style={{
          marginTop: 24,
          fontFamily: BODY_FONT,
          fontWeight: 700,
          fontSize: 32,
          color: PALETTE.ink,
        }}
      >
        {lot}
      </div>
    </div>
  );
};

export const ProfitSurgeBarChart: React.FC<{ profitCr: number; label: string; accent: string }> = ({
  profitCr,
  label,
  accent,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const prog = spring({ frame, fps, config: { damping: 14, stiffness: 130 } });
  const count = Math.round(prog * profitCr);

  return (
    <div style={cardStyle}>
      <div style={{ fontFamily: BODY_FONT, fontWeight: 700, fontSize: 30, color: PALETTE.muted }}>{label}</div>
      <div
        style={{
          fontFamily: HEADING_FONT,
          fontWeight: 700,
          fontSize: 88,
          color: accent,
          fontVariantNumeric: "tabular-nums",
          marginTop: 8,
        }}
      >
        ₹{count} Cr+
      </div>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 20, height: 180, marginTop: 24 }}>
        {[0.35, 0.6, 1.0].map((h, i) => (
          <div
            key={i}
            style={{
              flex: 1,
              height: `${h * prog * 100}%`,
              backgroundColor: i === 2 ? accent : PALETTE.bgAlt,
              border: `3px solid ${PALETTE.border}`,
              borderRadius: 16,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export const NegativeCashFlowGauge: React.FC<{ valueCr: number }> = ({ valueCr }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 12, stiffness: 140 } });

  return (
    <div style={{ ...cardStyle, backgroundColor: PALETTE.crimsonLight, transform: `scale(${s})` }}>
      <div style={{ fontFamily: HEADING_FONT, fontWeight: 700, fontSize: 30, color: PALETTE.crimson }}>
        OPERATING CASH FLOW
      </div>
      <div
        style={{
          marginTop: 12,
          fontFamily: HEADING_FONT,
          fontWeight: 700,
          fontSize: 88,
          color: PALETTE.crimson,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {valueCr} Cr
      </div>
      <div style={{ marginTop: 16, fontFamily: BODY_FONT, fontWeight: 700, fontSize: 34, color: PALETTE.ink }}>
        Haath mein cash MINUS mein hai!
      </div>
    </div>
  );
};

export const DebtJumpMeter: React.FC<{ fromCr: number; toCr: number }> = ({ fromCr, toCr }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const prog = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const current = Math.round(interpolate(prog, [0, 1], [fromCr, toCr]));

  return (
    <div style={cardStyle}>
      <div style={{ fontFamily: BODY_FONT, fontWeight: 700, fontSize: 30, color: PALETTE.muted }}>
        TOTAL KARZ (DEBT)
      </div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 20, marginTop: 12 }}>
        <span style={{ fontFamily: HEADING_FONT, fontWeight: 700, fontSize: 44, color: PALETTE.muted }}>
          ₹{fromCr} Cr →
        </span>
        <span
          style={{
            fontFamily: HEADING_FONT,
            fontWeight: 700,
            fontSize: 84,
            color: PALETTE.crimson,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          ₹{current} Cr
        </span>
      </div>
      <div
        style={{
          marginTop: 24,
          height: 28,
          backgroundColor: PALETTE.bgAlt,
          borderRadius: 999,
          border: `3px solid ${PALETTE.border}`,
          overflow: "hidden",
        }}
      >
        <div style={{ width: `${prog * 92}%`, height: "100%", backgroundColor: PALETTE.crimson }} />
      </div>
    </div>
  );
};

export const TaxCreditSliceRing: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const prog = spring({ frame, fps, config: { damping: 14, stiffness: 130 } });

  return (
    <div style={{ ...cardStyle, backgroundColor: PALETTE.amberLight }}>
      <div style={{ fontFamily: HEADING_FONT, fontWeight: 700, fontSize: 56, color: PALETTE.ink }}>
        Tax Chhoot Ka Bada Hissa!
      </div>
      <div style={{ marginTop: 16, fontFamily: BODY_FONT, fontWeight: 600, fontSize: 32, color: PALETTE.muted }}>
        Deferred tax credit se profit boost hua
      </div>
      <div
        style={{
          marginTop: 24,
          height: 26,
          backgroundColor: PALETTE.surface,
          borderRadius: 999,
          border: `3px solid ${PALETTE.border}`,
          overflow: "hidden",
        }}
      >
        <div style={{ width: `${prog * 80}%`, height: "100%", backgroundColor: PALETTE.amber }} />
      </div>
    </div>
  );
};

export const OfsMoneyFlow: React.FC<{ ofsCr: number }> = ({ ofsCr }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const prog = spring({ frame, fps, config: { damping: 14, stiffness: 130 } });
  const val = Math.round(prog * ofsCr);

  return (
    <div style={cardStyle}>
      <div style={{ fontFamily: BODY_FONT, fontWeight: 700, fontSize: 30, color: PALETTE.crimson }}>
        OFFER FOR SALE (OFS)
      </div>
      <div
        style={{
          marginTop: 8,
          fontFamily: HEADING_FONT,
          fontWeight: 700,
          fontSize: 88,
          color: PALETTE.crimson,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        ₹{val} Cr
      </div>
      <div style={{ marginTop: 16, fontFamily: BODY_FONT, fontWeight: 700, fontSize: 32, color: PALETTE.ink }}>
        Purane malikon ki jeb mein jayenge!
      </div>
    </div>
  );
};

export const OneTimeGainSplitBar: React.FC<{ totalCr: number; oneTimeCr: number }> = ({ totalCr, oneTimeCr }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const prog = spring({ frame, fps, config: { damping: 14, stiffness: 130 } });
  const totalVal = Math.round(prog * totalCr);
  const oneTimeVal = Math.round(prog * oneTimeCr);

  return (
    <div style={cardStyle}>
      <div style={{ fontFamily: BODY_FONT, fontWeight: 700, fontSize: 28, color: PALETTE.muted }}>
        REPORTED PROFIT vs EK BAAR KI KAMAI
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 16 }}>
        <div>
          <div style={{ fontFamily: HEADING_FONT, fontWeight: 700, fontSize: 64, color: PALETTE.ink }}>
            ₹{totalVal} Cr
          </div>
          <div style={{ fontFamily: BODY_FONT, fontWeight: 600, fontSize: 26, color: PALETTE.muted }}>Dikha</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontFamily: HEADING_FONT, fontWeight: 700, fontSize: 64, color: PALETTE.crimson }}>
            ₹{oneTimeVal} Cr
          </div>
          <div style={{ fontFamily: BODY_FONT, fontWeight: 600, fontSize: 26, color: PALETTE.crimson }}>1-Time Gain</div>
        </div>
      </div>
      <div
        style={{
          marginTop: 24,
          height: 30,
          backgroundColor: PALETTE.tealLight,
          borderRadius: 999,
          border: `3px solid ${PALETTE.border}`,
          overflow: "hidden",
        }}
      >
        <div style={{ width: `${(oneTimeCr / totalCr) * prog * 100}%`, height: "100%", backgroundColor: PALETTE.crimson }} />
      </div>
    </div>
  );
};

export const DebtRepaymentRing: React.FC<{ pct: number }> = ({ pct }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const prog = spring({ frame, fps, config: { damping: 12, stiffness: 140 } });
  const val = Math.round(prog * pct);

  return (
    <div style={{ ...cardStyle, backgroundColor: PALETTE.crimsonLight }}>
      <div style={{ fontFamily: HEADING_FONT, fontWeight: 700, fontSize: 92, color: PALETTE.crimson }}>
        {val}%
      </div>
      <div style={{ fontFamily: HEADING_FONT, fontWeight: 700, fontSize: 48, color: PALETTE.ink, marginTop: 8 }}>
        Naya Paisa Karz Chukane Mein!
      </div>
      <div style={{ fontFamily: BODY_FONT, fontWeight: 600, fontSize: 30, color: PALETTE.muted, marginTop: 12 }}>
        Fresh issue ka 85% hissa debt repayment ke liye
      </div>
    </div>
  );
};

export const ThreeLotSummaryGrid: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 13, stiffness: 140 } });

  return (
    <div style={{ ...cardStyle, transform: `scale(${s})` }}>
      <div style={{ fontFamily: HEADING_FONT, fontWeight: 700, fontSize: 56, color: PALETTE.ink }}>
        1 Lot ≈ ₹15,000
      </div>
      <div style={{ display: "flex", gap: 16, marginTop: 24 }}>
        {[
          { n: "TMC", p: "₹14,766" },
          { n: "Travel+", p: "₹14,875" },
          { n: "Integris", p: "₹14,663" },
        ].map((item) => (
          <div
            key={item.n}
            style={{
              flex: 1,
              backgroundColor: PALETTE.bgAlt,
              border: `3px solid ${PALETTE.border}`,
              borderRadius: 18,
              padding: "18px 12px",
              textAlign: "center",
            }}
          >
            <div style={{ fontFamily: BODY_FONT, fontWeight: 700, fontSize: 26, color: PALETTE.muted }}>{item.n}</div>
            <div style={{ fontFamily: HEADING_FONT, fontWeight: 700, fontSize: 36, color: PALETTE.teal, marginTop: 6 }}>
              {item.p}
            </div>
          </div>
        ))}
      </div>
      <div
        style={{
          marginTop: 24,
          backgroundColor: PALETTE.amberLight,
          border: `2.5px solid ${PALETTE.border}`,
          borderRadius: 14,
          padding: "12px 18px",
          fontFamily: BODY_FONT,
          fontWeight: 700,
          fontSize: 26,
          color: PALETTE.ink,
          textAlign: "center",
        }}
      >
        Ye sirf jaankari hai, koi salah nahi.
      </div>
    </div>
  );
};

export const FollowTechWithGenzCta: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 12, stiffness: 150 } });
  const pulse = 1 + Math.sin(frame * 0.2) * 0.04;

  return (
    <div style={{ ...cardStyle, backgroundColor: PALETTE.tealLight, transform: `scale(${s})` }}>
      <div style={{ fontFamily: HEADING_FONT, fontWeight: 700, fontSize: 52, color: PALETTE.ink }}>
        Kis Par Nazar Rakh Rahe Ho?
      </div>
      <div style={{ marginTop: 16, fontFamily: BODY_FONT, fontWeight: 600, fontSize: 32, color: PALETTE.muted }}>
        Us dost ko bhejo jo aaj IPO bharne wala hai!
      </div>
      <div
        style={{
          marginTop: 28,
          backgroundColor: PALETTE.teal,
          color: "#FFF",
          fontFamily: HEADING_FONT,
          fontWeight: 700,
          fontSize: 44,
          padding: "20px 32px",
          borderRadius: 20,
          border: `3px solid ${PALETTE.border}`,
          textAlign: "center",
          transform: `scale(${pulse})`,
        }}
      >
        FOLLOW @techwith.genz
      </div>
    </div>
  );
};
