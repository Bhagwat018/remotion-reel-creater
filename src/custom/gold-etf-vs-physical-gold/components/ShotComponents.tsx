import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

const usePop = (delay = 0) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 14, stiffness: 150 },
  });
};

const useFloat = (amp = 8, speed = 0.08) => {
  const frame = useCurrentFrame();
  return Math.sin(frame * speed) * amp;
};

const SafeStage: React.FC<{
  children: React.ReactNode;
  zoomEnd?: number;
}> = ({ children, zoomEnd = 1.05 }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const scale = interpolate(frame, [0, durationInFrames], [1, zoomEnd], {
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        position: "absolute",
        top: SAFE.top + 10,
        left: SAFE.left,
        right: SAFE.right,
        height: 1080,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        transform: `scale(${scale})`,
        transformOrigin: "center center",
      }}
    >
      {children}
    </div>
  );
};

const TagPill: React.FC<{
  text: string;
  bg: string;
  color: string;
  delay?: number;
}> = ({ text, bg, color, delay = 0 }) => {
  const p = usePop(delay);
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        alignSelf: "flex-start",
        backgroundColor: bg,
        color,
        border: `2px solid ${color}33`,
        borderRadius: 999,
        padding: "10px 24px",
        fontFamily: FONT_BODY,
        fontSize: 28,
        fontWeight: 700,
        transform: `scale(${p})`,
      }}
    >
      {text}
    </div>
  );
};

/* SHOT 1: HOOK (0 - 4.06s) */
export const Shot1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const p1 = usePop(0);
  const p2 = usePop(12);
  const floatY = useFloat(8, 0.1);
  const lossVal = Math.round(
    interpolate(frame, [10, 48], [0, 15000], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  return (
    <SafeStage zoomEnd={1.06}>
      <TagPill text="GOLD REALITY CHECK" bg={PALETTE.crimsonSoft} color={PALETTE.crimson} />
      <div
        style={{
          fontFamily: FONT_HEADING,
          fontSize: 68,
          fontWeight: 700,
          lineHeight: 1.12,
          color: PALETTE.ink,
          transform: `translateY(${(1 - p1) * 30}px)`,
        }}
      >
        Gold kharidte hi{" "}
        <span style={{ color: PALETTE.crimson }}>seedha nuksaan?</span>
      </div>
      <div
        style={{
          backgroundColor: PALETTE.cardBg,
          border: `3px solid ${PALETTE.crimson}`,
          borderRadius: 36,
          padding: 44,
          boxShadow: "0 20px 50px rgba(217, 56, 58, 0.14)",
          transform: `scale(${p2}) translateY(${floatY}px)`,
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 700, color: PALETTE.muted }}>
            ₹1,00,000 PURCHASE
          </span>
          <span style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.crimson }}>
            INSTANT DROP
          </span>
        </div>
        <div
          style={{
            fontFamily: FONT_HEADING,
            fontSize: 92,
            fontWeight: 700,
            color: PALETTE.crimson,
            fontVariantNumeric: "tabular-nums",
            lineHeight: 1.05,
          }}
        >
          -₹{lossVal.toLocaleString("en-IN")}
        </div>
        <div style={{ height: 18, backgroundColor: PALETTE.crimsonSoft, borderRadius: 99, overflow: "hidden" }}>
          <div
            style={{
              width: `${interpolate(frame, [10, 48], [0, 82], { extrapolateRight: "clamp" })}%`,
              height: "100%",
              backgroundColor: PALETTE.crimson,
              borderRadius: 99,
            }}
          />
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 600, color: PALETTE.ink }}>
          Making Charges + GST seedha gayab!
        </div>
      </div>
    </SafeStage>
  );
};

/* SHOT 2: WHY IT MATTERS (4.06 - 9.10s) */
export const Shot2Problem: React.FC = () => {
  const p1 = usePop(0);
  const p2 = usePop(14);
  const p3 = usePop(28);
  const formats = [
    { name: "Physical Jewellery", tag: "High Charges", color: PALETTE.crimson, p: p1 },
    { name: "Digital Gold", tag: "GST + Spread", color: PALETTE.amber, p: p2 },
    { name: "Gold ETF", tag: "Low Cost", color: PALETTE.emerald, p: p3 },
  ];

  return (
    <SafeStage zoomEnd={1.05}>
      <TagPill text="3 GOLD FORMATS" bg={PALETTE.amberSoft} color={PALETTE.amber} />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 62, fontWeight: 700, lineHeight: 1.12, color: PALETTE.ink }}>
        Galat format aapka{" "}
        <span style={{ color: PALETTE.crimson }}>profit kha jaata hai</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        {formats.map((f, idx) => (
          <div
            key={f.name}
            style={{
              backgroundColor: PALETTE.cardBg,
              border: `2px solid ${f.color}55`,
              borderLeft: `10px solid ${f.color}`,
              borderRadius: 24,
              padding: "30px 36px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              transform: `translateX(${(1 - f.p) * (idx % 2 === 0 ? -80 : 80)}px)`,
              opacity: f.p,
              boxShadow: "0 10px 28px rgba(22,27,38,0.06)",
            }}
          >
            <span style={{ fontFamily: FONT_HEADING, fontSize: 38, fontWeight: 700, color: PALETTE.ink }}>
              {f.name}
            </span>
            <span
              style={{
                fontFamily: FONT_BODY,
                fontSize: 28,
                fontWeight: 700,
                color: f.color,
                backgroundColor: `${f.color}18`,
                padding: "10px 20px",
                borderRadius: 14,
              }}
            >
              {f.tag}
            </span>
          </div>
        ))}
      </div>
    </SafeStage>
  );
};

/* SHOT 3: PHYSICAL GOLD MAKING CHARGES (9.10 - 14.17s) */
export const Shot3PhysicalMaking: React.FC = () => {
  const frame = useCurrentFrame();
  const p = usePop(4);
  const pct = Math.round(
    interpolate(frame, [10, 45], [0, 15], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );

  return (
    <SafeStage zoomEnd={1.06}>
      <TagPill text="1. PHYSICAL JEWELLERY" bg={PALETTE.crimsonSoft} color={PALETTE.crimson} />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 64, fontWeight: 700, color: PALETTE.ink, lineHeight: 1.12 }}>
        Making Charges{" "}
        <span style={{ color: PALETTE.crimson }}>15% tak</span>
      </div>
      <div
        style={{
          backgroundColor: PALETTE.cardBg,
          borderRadius: 36,
          padding: 44,
          border: `3px solid ${PALETTE.cardBorder}`,
          transform: `scale(${p})`,
          display: "flex",
          flexDirection: "column",
          gap: 28,
          boxShadow: "0 16px 40px rgba(22,27,38,0.08)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 600, color: PALETTE.muted }}>
              AVG MAKING CHARGE
            </div>
            <div
              style={{
                fontFamily: FONT_HEADING,
                fontSize: 92,
                fontWeight: 700,
                color: PALETTE.crimson,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {pct}%
            </div>
          </div>
          <svg width="150" height="150" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="48" fill="none" stroke={PALETTE.crimsonSoft} strokeWidth="14" />
            <circle
              cx="60"
              cy="60"
              r="48"
              fill="none"
              stroke={PALETTE.crimson}
              strokeWidth="14"
              strokeDasharray="301"
              strokeDashoffset={301 - (301 * pct) / 25}
              strokeLinecap="round"
              transform="rotate(-90 60 60)"
            />
          </svg>
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 32, fontWeight: 600, color: PALETTE.ink }}>
          ₹1,00,000 par lagbhag ₹15,000 sirf banayi mein!
        </div>
      </div>
    </SafeStage>
  );
};

/* SHOT 4: PHYSICAL GOLD GST (14.17 - 18.45s) */
export const Shot4PhysicalGst: React.FC = () => {
  const p1 = usePop(0);
  const p2 = usePop(18);
  return (
    <SafeStage zoomEnd={1.06}>
      <TagPill text="TAX ON TOP" bg={PALETTE.amberSoft} color={PALETTE.amber} />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 64, fontWeight: 700, color: PALETTE.ink, lineHeight: 1.12 }}>
        Saath mein{" "}
        <span style={{ color: PALETTE.crimson }}>3% GST</span> bhi judta hai
      </div>
      <div
        style={{
          backgroundColor: PALETTE.cardBg,
          borderRadius: 36,
          padding: 44,
          border: `3px dashed ${PALETTE.crimson}`,
          transform: `scale(${p1})`,
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_BODY, fontSize: 32, fontWeight: 600 }}>
          <span>Gold Value GST</span>
          <span style={{ color: PALETTE.crimson, fontWeight: 700 }}>+3%</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_BODY, fontSize: 32, fontWeight: 600 }}>
          <span>Making Charge GST</span>
          <span style={{ color: PALETTE.crimson, fontWeight: 700 }}>+5%</span>
        </div>
        <div
          style={{
            marginTop: 12,
            backgroundColor: PALETTE.crimson,
            color: "#FFFFFF",
            borderRadius: 20,
            padding: "22px 32px",
            fontFamily: FONT_HEADING,
            fontSize: 40,
            fontWeight: 700,
            textAlign: "center",
            transform: `scale(${p2}) rotate(-2deg)`,
          }}
        >
          TOTAL UPFRONT DRAG: ~15%+
        </div>
      </div>
    </SafeStage>
  );
};

/* SHOT 5: DIGITAL GOLD GST (18.45 - 22.87s) */
export const Shot5DigitalGst: React.FC = () => {
  const p = usePop(6);
  return (
    <SafeStage zoomEnd={1.05}>
      <TagPill text="2. DIGITAL GOLD" bg={PALETTE.amberSoft} color={PALETTE.amber} />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 64, fontWeight: 700, color: PALETTE.ink, lineHeight: 1.12 }}>
        Digital Gold mein bhi{" "}
        <span style={{ color: PALETTE.amber }}>3% GST</span>
      </div>
      <div
        style={{
          backgroundColor: PALETTE.cardBg,
          borderRadius: 36,
          padding: 44,
          border: `3px solid ${PALETTE.amber}`,
          transform: `scale(${p})`,
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        <div style={{ fontFamily: FONT_BODY, fontSize: 32, fontWeight: 700, color: PALETTE.muted }}>
          APP VAULT PURCHASE
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 88, fontWeight: 700, color: PALETTE.amber }}>
          -3% GST
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 32, fontWeight: 600, color: PALETTE.ink }}>
          ₹1,00,000 dene par ₹97,087 ka gold milta hai
        </div>
      </div>
    </SafeStage>
  );
};

/* SHOT 6: DIGITAL GOLD SPREAD - MIDPOINT INTERRUPT (22.87 - 26.91s) */
export const Shot6DigitalSpread: React.FC = () => {
  const frame = useCurrentFrame();
  const p = usePop(4);
  const spread = Math.round(
    interpolate(frame, [8, 36], [0, 4], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );
  return (
    <SafeStage zoomEnd={1.07}>
      <TagPill text="HIDDEN COST ALERT" bg={PALETTE.crimsonSoft} color={PALETTE.crimson} />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 62, fontWeight: 700, color: PALETTE.ink, lineHeight: 1.12 }}>
        Bechte waqt{" "}
        <span style={{ color: PALETTE.crimson }}>4% Spread</span> kat-ta hai
      </div>
      <div
        style={{
          backgroundColor: PALETTE.cardBg,
          borderRadius: 36,
          padding: 44,
          border: `3px solid ${PALETTE.crimson}`,
          transform: `scale(${p})`,
          display: "flex",
          flexDirection: "column",
          gap: 26,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: FONT_BODY, fontSize: 32, fontWeight: 700, color: PALETTE.ink }}>Buy Price</span>
          <span style={{ fontFamily: FONT_HEADING, fontSize: 40, fontWeight: 700, color: PALETTE.crimson }}>Higher</span>
        </div>
        <div style={{ height: 22, backgroundColor: PALETTE.crimsonSoft, borderRadius: 99, overflow: "hidden" }}>
          <div style={{ width: `${spread * 20}%`, height: "100%", backgroundColor: PALETTE.crimson }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: FONT_BODY, fontSize: 32, fontWeight: 700, color: PALETTE.ink }}>Sell Price</span>
          <span style={{ fontFamily: FONT_HEADING, fontSize: 40, fontWeight: 700, color: PALETTE.amber }}>-{spread}% Gap</span>
        </div>
      </div>
    </SafeStage>
  );
};

/* SHOT 7: GOLD ETF ZERO COST (26.91 - 32.15s) */
export const Shot7EtfZero: React.FC = () => {
  const p1 = usePop(4);
  const p2 = usePop(16);
  return (
    <SafeStage zoomEnd={1.06}>
      <TagPill text="3. GOLD ETF (EXCHANGE)" bg={PALETTE.emeraldSoft} color={PALETTE.emerald} />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 64, fontWeight: 700, color: PALETTE.ink, lineHeight: 1.12 }}>
        Gold ETF mein{" "}
        <span style={{ color: PALETTE.emerald }}>Zero Charges</span>
      </div>
      <div style={{ display: "flex", gap: 24 }}>
        <div
          style={{
            flex: 1,
            backgroundColor: PALETTE.cardBg,
            border: `3px solid ${PALETTE.emerald}`,
            borderRadius: 32,
            padding: 36,
            transform: `scale(${p1})`,
            textAlign: "center",
          }}
        >
          <div style={{ fontFamily: FONT_HEADING, fontSize: 84, fontWeight: 700, color: PALETTE.emerald }}>0%</div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 700, color: PALETTE.ink }}>Making Charge</div>
        </div>
        <div
          style={{
            flex: 1,
            backgroundColor: PALETTE.cardBg,
            border: `3px solid ${PALETTE.emerald}`,
            borderRadius: 32,
            padding: 36,
            transform: `scale(${p2})`,
            textAlign: "center",
          }}
        >
          <div style={{ fontFamily: FONT_HEADING, fontSize: 84, fontWeight: 700, color: PALETTE.emerald }}>0%</div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 700, color: PALETTE.ink }}>GST on Buy</div>
        </div>
      </div>
    </SafeStage>
  );
};

/* SHOT 8: GOLD ETF 0.5% EXPENSE (32.15 - 36.07s) */
export const Shot8EtfExpense: React.FC = () => {
  const p = usePop(4);
  return (
    <SafeStage zoomEnd={1.05}>
      <TagPill text="ANNUAL EXPENSE RATIO" bg={PALETTE.emeraldSoft} color={PALETTE.emerald} />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 64, fontWeight: 700, color: PALETTE.ink, lineHeight: 1.12 }}>
        Sirf <span style={{ color: PALETTE.emerald }}>0.5%</span> saalana kharch
      </div>
      <div
        style={{
          backgroundColor: PALETTE.cardBg,
          borderRadius: 36,
          padding: 44,
          border: `3px solid ${PALETTE.emerald}`,
          transform: `scale(${p})`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 92, fontWeight: 700, color: PALETTE.emerald }}>
            0.5%
          </div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 32, fontWeight: 600, color: PALETTE.ink }}>
            ₹1,00,000 par sirf ~₹500/year
          </div>
        </div>
      </div>
    </SafeStage>
  );
};

/* SHOT 9: AHA PAYOFF - ₹1 LAKH LEADERBOARD (36.07 - 41.07s) */
export const Shot9AhaPayoff: React.FC = () => {
  const p1 = usePop(2);
  const p2 = usePop(12);
  const p3 = usePop(22);
  const rows = [
    { label: "Physical Jewellery", loss: "-₹15,000+", w: "88%", color: PALETTE.crimson, p: p1 },
    { label: "Digital Gold", loss: "-₹7,000", w: "48%", color: PALETTE.amber, p: p2 },
    { label: "Gold ETF", loss: "-₹500 / yr", w: "12%", color: PALETTE.emerald, p: p3 },
  ];
  return (
    <SafeStage zoomEnd={1.08}>
      <TagPill text="₹1 LAKH COST COMPARISON" bg={PALETTE.emeraldSoft} color={PALETTE.emerald} />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 60, fontWeight: 700, color: PALETTE.ink, lineHeight: 1.12 }}>
        Sabse kam kharch{" "}
        <span style={{ color: PALETTE.emerald }}>Gold ETF</span> mein!
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        {rows.map((r) => (
          <div
            key={r.label}
            style={{
              backgroundColor: PALETTE.cardBg,
              borderRadius: 24,
              padding: "26px 32px",
              border: `2px solid ${r.color}`,
              transform: `scale(${r.p})`,
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_HEADING, fontSize: 34, fontWeight: 700 }}>
              <span style={{ color: PALETTE.ink }}>{r.label}</span>
              <span style={{ color: r.color }}>{r.loss}</span>
            </div>
            <div style={{ height: 14, backgroundColor: `${r.color}20`, borderRadius: 99 }}>
              <div style={{ width: r.w, height: "100%", backgroundColor: r.color, borderRadius: 99 }} />
            </div>
          </div>
        ))}
      </div>
    </SafeStage>
  );
};

/* SHOT 10: SHARE LINE (41.07 - 45.51s) */
export const Shot10Share: React.FC = () => {
  const p = usePop(4);
  const floatY = useFloat(10, 0.09);
  return (
    <SafeStage zoomEnd={1.04}>
      <TagPill text="SHARE WITH A FRIEND" bg={PALETTE.amberSoft} color={PALETTE.amber} />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 64, fontWeight: 700, color: PALETTE.ink, lineHeight: 1.15 }}>
        Ye reel us dost ko bhejo jo{" "}
        <span style={{ color: PALETTE.amber }}>gold lene wala hai</span>
      </div>
      <div
        style={{
          backgroundColor: PALETTE.cardBg,
          borderRadius: 36,
          padding: 44,
          border: `3px solid ${PALETTE.amber}`,
          transform: `scale(${p}) translateY(${floatY}px)`,
          textAlign: "center",
          fontFamily: FONT_HEADING,
          fontSize: 44,
          fontWeight: 700,
          color: PALETTE.ink,
        }}
      >
        Save ₹15,000 before buying!
      </div>
    </SafeStage>
  );
};

/* SHOT 11: OPEN POLL QUESTION (45.51 - 48.47s) */
export const Shot11Poll: React.FC = () => {
  const p = usePop(4);
  return (
    <SafeStage zoomEnd={1.05}>
      <TagPill text="COMMUNITY POLL" bg={PALETTE.emeraldSoft} color={PALETTE.emerald} />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 64, fontWeight: 700, color: PALETTE.ink, lineHeight: 1.15 }}>
        Aap kaunsa gold{" "}
        <span style={{ color: PALETTE.emerald }}>pasand karte ho?</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20, transform: `scale(${p})` }}>
        {["1. Physical Jewellery", "2. Digital Gold", "3. Gold ETF"].map((opt) => (
          <div
            key={opt}
            style={{
              backgroundColor: PALETTE.cardBg,
              border: `2px solid ${PALETTE.cardBorder}`,
              borderRadius: 22,
              padding: "24px 32px",
              fontFamily: FONT_HEADING,
              fontSize: 36,
              fontWeight: 700,
              color: PALETTE.ink,
            }}
          >
            {opt}
          </div>
        ))}
      </div>
    </SafeStage>
  );
};

/* SHOT 12: DISCLAIMER (48.47 - 51.91s) */
export const Shot12Disclaimer: React.FC = () => {
  const p = usePop(4);
  return (
    <SafeStage zoomEnd={1.03}>
      <TagPill text="EDUCATIONAL ONLY" bg={PALETTE.amberSoft} color={PALETTE.amber} />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 62, fontWeight: 700, color: PALETTE.ink, lineHeight: 1.15 }}>
        Yeh sirf education hai,{" "}
        <span style={{ color: PALETTE.amber }}>investment advice nahi</span>
      </div>
      <div
        style={{
          backgroundColor: PALETTE.cardBg,
          borderRadius: 32,
          padding: 40,
          border: `2px solid ${PALETTE.cardBorder}`,
          transform: `scale(${p})`,
          fontFamily: FONT_BODY,
          fontSize: 30,
          fontWeight: 600,
          color: PALETTE.muted,
          lineHeight: 1.4,
        }}
      >
        Consult a SEBI-registered advisor before making investment decisions.
      </div>
    </SafeStage>
  );
};

/* SHOT 13: FOLLOW CTA + LOOP (51.91 - 56.47s) */
export const Shot13Cta: React.FC = () => {
  const p = usePop(4);
  const floatY = useFloat(8, 0.1);
  return (
    <SafeStage zoomEnd={1.05}>
      <TagPill text="SMART FINANCE MATH" bg={PALETTE.emeraldSoft} color={PALETTE.emerald} />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 64, fontWeight: 700, color: PALETTE.ink, lineHeight: 1.15 }}>
        Follow karo{" "}
        <span style={{ color: PALETTE.emerald }}>@techwith.genz</span>
      </div>
      <div
        style={{
          backgroundColor: PALETTE.emerald,
          color: "#FFFFFF",
          borderRadius: 36,
          padding: "42px 36px",
          transform: `scale(${p}) translateY(${floatY}px)`,
          textAlign: "center",
          fontFamily: FONT_HEADING,
          fontSize: 48,
          fontWeight: 700,
          boxShadow: "0 20px 50px rgba(13, 122, 95, 0.25)",
        }}
      >
        FOLLOW @techwith.genz
      </div>
    </SafeStage>
  );
};
