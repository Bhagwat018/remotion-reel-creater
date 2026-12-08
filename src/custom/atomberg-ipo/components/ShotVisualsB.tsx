import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { BODY_FONT, HEADING_FONT, PALETTE } from "../theme";
import { CountUpNumber, PopIn } from "./Primitives";

const cardStyle = (borderColor = PALETTE.teal): React.CSSProperties => ({
  backgroundColor: PALETTE.cardBg,
  borderRadius: 28,
  border: `3px solid ${borderColor}`,
  padding: 40,
  boxShadow: "0 18px 40px rgba(15, 23, 42, 0.08)",
});

const pillStyle = (bg: string, color: string): React.CSSProperties => ({
  display: "inline-flex",
  alignItems: "center",
  gap: 10,
  backgroundColor: bg,
  color,
  fontFamily: BODY_FONT,
  fontWeight: 700,
  fontSize: 28,
  padding: "12px 24px",
  borderRadius: 999,
  border: `2px solid ${color}40`,
});

/* ---------------- SHOT 8 (594 - 690) ---------------- */
export const Shot8NetLoss: React.FC<{ absFrame: number }> = ({ absFrame }) => {
  const frame = useCurrentFrame();
  const shakeX = frame < 15 ? Math.sin(frame * 2.2) * 8 : 0;
  return (
    <div style={{ position: "absolute", top: 310, left: 48, right: 48, height: 1040, transform: `translateX(${shakeX}px)` }}>
      <PopIn triggerFrame={Math.max(0, 594 - absFrame)} fromX={30}>
        <div style={pillStyle(PALETTE.crimsonLight, PALETTE.crimson)}>📉 LEKIN NET LOSS</div>
      </PopIn>

      <PopIn triggerFrame={Math.max(0, 608 - absFrame)} fromY={30} style={{ marginTop: 30 }}>
        <div style={cardStyle(PALETTE.crimson)}>
          <div style={{ fontFamily: BODY_FONT, fontWeight: 700, fontSize: 28, color: PALETTE.crimson }}>FY26 NET LOSS (PAT)</div>
          <div style={{ fontFamily: HEADING_FONT, fontWeight: 700, fontSize: 84, color: PALETTE.crimson, marginTop: 12 }}>
            <CountUpNumber triggerFrame={Math.max(0, 608 - absFrame)} from={117} to={148.88} decimals={2} prefix="-₹" suffix=" Cr" />
          </div>
          <div style={{ fontFamily: BODY_FONT, fontWeight: 600, fontSize: 30, color: PALETTE.ink, marginTop: 16 }}>
            Revenue badha, par loss bhi badh gaya
          </div>
        </div>
      </PopIn>
    </div>
  );
};

/* ---------------- SHOT 9 (690 - 789) ---------------- */
export const Shot9FreshIssue: React.FC<{ absFrame: number }> = ({ absFrame }) => {
  return (
    <div style={{ position: "absolute", top: 310, left: 48, right: 48, height: 1040 }}>
      <PopIn triggerFrame={Math.max(0, 690 - absFrame)} fromX={-30}>
        <div style={pillStyle(PALETTE.tealLight, PALETTE.teal)}>🌱 COMPANY GROWTH FUND</div>
      </PopIn>

      <PopIn triggerFrame={Math.max(0, 705 - absFrame)} fromY={30} style={{ marginTop: 28 }}>
        <div style={cardStyle(PALETTE.teal)}>
          <div style={{ fontFamily: BODY_FONT, fontWeight: 700, fontSize: 28, color: PALETTE.teal }}>FRESH ISSUE (ONLY 32%)</div>
          <div style={{ fontFamily: HEADING_FONT, fontWeight: 700, fontSize: 82, color: PALETTE.ink, marginTop: 8 }}>
            <CountUpNumber triggerFrame={Math.max(0, 705 - absFrame)} from={0} to={425} prefix="₹" suffix=" Cr" />
          </div>
          <div style={{ display: "flex", gap: 16, marginTop: 24, flexWrap: "wrap" }}>
            <span style={pillStyle(PALETTE.amberLight, PALETTE.amber)}>Marketing</span>
            <span style={pillStyle(PALETTE.tealLight, PALETTE.teal)}>R&D</span>
            <span style={pillStyle("#E2E8F0", PALETTE.ink)}>Debt Repay</span>
          </div>
        </div>
      </PopIn>
    </div>
  );
};

/* ---------------- SHOT 10 (789 - 885) - AHA PEAK ---------------- */
export const Shot10AhaPayoff: React.FC<{ absFrame: number }> = ({ absFrame }) => {
  const frame = useCurrentFrame();
  const stampScale = interpolate(frame, [20, 32], [1.6, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", top: 310, left: 48, right: 48, height: 1040 }}>
      <PopIn triggerFrame={Math.max(0, 789 - absFrame)} fromY={-20}>
        <div style={pillStyle(PALETTE.amberLight, PALETTE.amber)}>💡 THE REALITY CHECK</div>
      </PopIn>

      <PopIn triggerFrame={Math.max(0, 800 - absFrame)} fromY={30} style={{ marginTop: 32 }}>
        <div style={{ ...cardStyle(PALETTE.crimson), textAlign: "center" }}>
          <div style={{ fontFamily: HEADING_FONT, fontWeight: 700, fontSize: 58, color: PALETTE.ink, lineHeight: 1.15 }}>
            Zyada Paisa Investors Ke
          </div>
          <div
            style={{
              display: "inline-block",
              marginTop: 24,
              padding: "16px 40px",
              borderRadius: 20,
              border: `5px solid ${PALETTE.crimson}`,
              backgroundColor: PALETTE.crimsonLight,
              fontFamily: HEADING_FONT,
              fontWeight: 700,
              fontSize: 72,
              color: PALETTE.crimson,
              transform: `scale(${stampScale}) rotate(-3deg)`,
            }}
          >
            EXIT MEIN!
          </div>
        </div>
      </PopIn>
    </div>
  );
};

/* ---------------- SHOT 11 (885 - 984) ---------------- */
export const Shot11Share: React.FC<{ absFrame: number }> = ({ absFrame }) => {
  return (
    <div style={{ position: "absolute", top: 320, left: 48, right: 48, height: 1020 }}>
      <PopIn triggerFrame={Math.max(0, 885 - absFrame)} fromX={-30}>
        <div style={pillStyle(PALETTE.amberLight, PALETTE.amber)}>📤 SHARE WITH A FRIEND</div>
      </PopIn>

      <PopIn triggerFrame={Math.max(0, 900 - absFrame)} fromY={30} style={{ marginTop: 32 }}>
        <div style={cardStyle(PALETTE.amber)}>
          <div style={{ fontFamily: HEADING_FONT, fontWeight: 700, fontSize: 56, color: PALETTE.ink, lineHeight: 1.18 }}>
            Sirf Brand Dekhkar IPO Lagane Wale Dost Ko Bhejo!
          </div>
          <div style={{ fontFamily: BODY_FONT, fontWeight: 600, fontSize: 28, color: PALETTE.inkMuted, marginTop: 20 }}>
            Numbers &gt; Hype
          </div>
        </div>
      </PopIn>
    </div>
  );
};

/* ---------------- SHOT 12 (984 - 1074) ---------------- */
export const Shot12Disclaimer: React.FC<{ absFrame: number }> = ({ absFrame }) => {
  return (
    <div style={{ position: "absolute", top: 340, left: 48, right: 48, height: 980 }}>
      <PopIn triggerFrame={Math.max(0, 984 - absFrame)} fromY={20}>
        <div style={{ ...cardStyle(PALETTE.inkMuted), textAlign: "center" }}>
          <div style={{ fontFamily: HEADING_FONT, fontWeight: 700, fontSize: 44, color: PALETTE.ink }}>
            🛡️ Educational Jaankari Only
          </div>
          <div style={{ fontFamily: BODY_FONT, fontWeight: 600, fontSize: 32, color: PALETTE.inkMuted, marginTop: 18 }}>
            Koi investment advice nahi hai.
          </div>
        </div>
      </PopIn>
    </div>
  );
};

/* ---------------- SHOT 13 (1074 - 1155) ---------------- */
export const Shot13Comment: React.FC<{ absFrame: number }> = ({ absFrame }) => {
  return (
    <div style={{ position: "absolute", top: 320, left: 48, right: 48, height: 1020 }}>
      <PopIn triggerFrame={Math.max(0, 1074 - absFrame)} fromY={25}>
        <div style={cardStyle(PALETTE.teal)}>
          <div style={{ fontFamily: HEADING_FONT, fontWeight: 700, fontSize: 58, color: PALETTE.ink, lineHeight: 1.15 }}>
            Aapka Kya Opinion Hai?
          </div>
          <div style={{ display: "flex", gap: 18, marginTop: 28 }}>
            <span style={pillStyle(PALETTE.tealLight, PALETTE.teal)}>💬 Comment Karein</span>
            <span style={pillStyle(PALETTE.amberLight, PALETTE.amber)}>📊 OFS vs Growth</span>
          </div>
        </div>
      </PopIn>
    </div>
  );
};

/* ---------------- SHOT 14 (1155 - 1215) ---------------- */
export const Shot14Cta: React.FC<{ absFrame: number }> = ({ absFrame }) => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin(frame * 0.2) * 0.05;
  return (
    <div style={{ position: "absolute", top: 330, left: 48, right: 48, height: 1000, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <PopIn triggerFrame={Math.max(0, 1155 - absFrame)} fromY={20}>
        <div style={{ ...cardStyle(PALETTE.teal), textAlign: "center", transform: `scale(${pulse})` }}>
          <div style={{ fontFamily: BODY_FONT, fontWeight: 700, fontSize: 30, color: PALETTE.teal }}>FOLLOW FOR MORE</div>
          <div style={{ fontFamily: HEADING_FONT, fontWeight: 700, fontSize: 68, color: PALETTE.ink, marginTop: 12 }}>
            @techwith.genz
          </div>
          <div style={{ fontFamily: BODY_FONT, fontWeight: 600, fontSize: 28, color: PALETTE.inkMuted, marginTop: 14 }}>
            ↻ Loop back to start
          </div>
        </div>
      </PopIn>
    </div>
  );
};
