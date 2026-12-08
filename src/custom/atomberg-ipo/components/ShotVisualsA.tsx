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

/* ---------------- SHOT 1 (0 - 72) ---------------- */
export const Shot1Hook: React.FC<{ absFrame: number }> = ({ absFrame }) => {
  const frame = useCurrentFrame();
  const fanRot = frame * 18;
  return (
    <div style={{ position: "absolute", top: 310, left: 48, right: 48, height: 1040 }}>
      <PopIn triggerFrame={0} fromX={-40} fromY={0}>
        <div style={pillStyle(PALETTE.tealLight, PALETTE.teal)}>
          <span>⚡ ATOMBERG TECHNOLOGIES</span>
        </div>
      </PopIn>

      <PopIn triggerFrame={Math.max(0, 2 - absFrame)} fromY={30} style={{ marginTop: 28 }}>
        <div style={cardStyle(PALETTE.teal)}>
          <div style={{ fontFamily: HEADING_FONT, fontWeight: 700, fontSize: 64, lineHeight: 1.12, color: PALETTE.ink }}>
            Aapka Paisa <span style={{ color: PALETTE.crimson }}>Kisko</span> Ja Raha Hai?
          </div>
          <div style={{ fontFamily: BODY_FONT, fontWeight: 500, fontSize: 30, color: PALETTE.inkMuted, marginTop: 18 }}>
            Mainboard IPO Breakdown • Dec 11 – 15
          </div>
        </div>
      </PopIn>

      <div style={{ display: "flex", gap: 28, marginTop: 32, alignItems: "center" }}>
        <PopIn triggerFrame={Math.max(0, 32 - absFrame)} fromX={-30} style={{ flex: 1 }}>
          <div style={{ ...cardStyle(PALETTE.amber), display: "flex", alignItems: "center", gap: 24 }}>
            <svg width="96" height="96" viewBox="0 0 100 100" style={{ transform: `rotate(${fanRot}deg)`, flexShrink: 0 }}>
              <circle cx="50" cy="50" r="14" fill={PALETTE.teal} />
              <path d="M50 36 C42 12, 58 12, 50 36 Z" fill={PALETTE.teal} />
              <path d="M62 56 C86 58, 80 74, 62 56 Z" fill={PALETTE.teal} />
              <path d="M38 56 C14 58, 20 74, 38 56 Z" fill={PALETTE.teal} />
              <circle cx="50" cy="50" r="44" fill="none" stroke={PALETTE.amber} strokeWidth="4" strokeDasharray="10 8" />
            </svg>
            <div>
              <div style={{ fontFamily: HEADING_FONT, fontWeight: 700, fontSize: 36, color: PALETTE.ink }}>BLDC Leader</div>
              <div style={{ fontFamily: BODY_FONT, fontWeight: 600, fontSize: 26, color: PALETTE.inkMuted }}>Smart Fans & Appliances</div>
            </div>
          </div>
        </PopIn>

        <PopIn triggerFrame={Math.max(0, 42 - absFrame)} fromX={30}>
          <div style={{ ...cardStyle(PALETTE.crimson), textAlign: "center", minWidth: 260 }}>
            <div style={{ fontFamily: HEADING_FONT, fontWeight: 700, fontSize: 56, color: PALETTE.crimson }}>₹ → ?</div>
            <div style={{ fontFamily: BODY_FONT, fontWeight: 700, fontSize: 26, color: PALETTE.ink }}>Follow The Money</div>
          </div>
        </PopIn>
      </div>
    </div>
  );
};

/* ---------------- SHOT 2 (72 - 159) ---------------- */
export const Shot2Dates: React.FC<{ absFrame: number }> = ({ absFrame }) => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin(frame * 0.15) * 0.05;
  return (
    <div style={{ position: "absolute", top: 310, left: 48, right: 48, height: 1040 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <PopIn triggerFrame={Math.max(0, 72 - absFrame)} fromX={-40}>
          <div style={pillStyle(PALETTE.amberLight, PALETTE.amber)}>📅 MAINBOARD IPO</div>
        </PopIn>
        <PopIn triggerFrame={Math.max(0, 88 - absFrame)} fromX={40}>
          <div style={{ ...pillStyle(PALETTE.tealLight, PALETTE.teal), transform: `scale(${pulse})` }}>🔔 NSE & BSE</div>
        </PopIn>
      </div>

      <div style={{ display: "flex", gap: 28, marginTop: 36 }}>
        <PopIn triggerFrame={Math.max(0, 72 - absFrame)} fromY={30} style={{ flex: 1.2 }}>
          <div style={{ ...cardStyle(PALETTE.teal), textAlign: "center" }}>
            <div style={{ fontFamily: BODY_FONT, fontWeight: 700, fontSize: 28, color: PALETTE.teal, letterSpacing: "0.02em" }}>OPENING DATE</div>
            <div style={{ fontFamily: HEADING_FONT, fontWeight: 700, fontSize: 88, color: PALETTE.ink, lineHeight: 1.05, marginTop: 12 }}>
              11 DEC
            </div>
            <div style={{ fontFamily: BODY_FONT, fontWeight: 600, fontSize: 30, color: PALETTE.inkMuted, marginTop: 12 }}>
              Closes: 15 Dec 2026
            </div>
          </div>
        </PopIn>

        <PopIn triggerFrame={Math.max(0, 110 - absFrame)} fromX={40} style={{ flex: 0.8 }}>
          <div style={{ ...cardStyle(PALETTE.amber), height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
            <svg width="88" height="88" viewBox="0 0 80 80">
              <circle cx="40" cy="40" r="34" fill={PALETTE.amberLight} stroke={PALETTE.amber} strokeWidth="5" />
              <path d="M26 42 L36 52 L56 30" fill="none" stroke={PALETTE.amber} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div style={{ fontFamily: HEADING_FONT, fontWeight: 700, fontSize: 32, color: PALETTE.ink, marginTop: 16, textAlign: "center" }}>
              SEBI Cleared
            </div>
            <div style={{ fontFamily: BODY_FONT, fontWeight: 500, fontSize: 24, color: PALETTE.inkMuted, marginTop: 6 }}>
              RHP Filed
            </div>
          </div>
        </PopIn>
      </div>
    </div>
  );
};

/* ---------------- SHOT 3 (159 - 237) ---------------- */
export const Shot3PriceBand: React.FC<{ absFrame: number }> = ({ absFrame }) => {
  const frame = useCurrentFrame();
  const sliderPos = interpolate(frame, [0, 35], [0, 100], { extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", top: 320, left: 48, right: 48, height: 1020 }}>
      <PopIn triggerFrame={Math.max(0, 159 - absFrame)} fromY={-20}>
        <div style={pillStyle(PALETTE.tealLight, PALETTE.teal)}>🏷️ PRICE BAND PER SHARE</div>
      </PopIn>

      <PopIn triggerFrame={Math.max(0, 168 - absFrame)} fromY={30} style={{ marginTop: 32 }}>
        <div style={cardStyle(PALETTE.teal)}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <div>
              <div style={{ fontFamily: BODY_FONT, fontWeight: 600, fontSize: 28, color: PALETTE.inkMuted }}>Floor Price</div>
              <div style={{ fontFamily: HEADING_FONT, fontWeight: 700, fontSize: 80, color: PALETTE.ink }}>
                <CountUpNumber triggerFrame={Math.max(0, 168 - absFrame)} from={100} to={120} prefix="₹" />
              </div>
            </div>
            <div style={{ fontFamily: HEADING_FONT, fontWeight: 700, fontSize: 44, color: PALETTE.teal }}>→</div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontFamily: BODY_FONT, fontWeight: 600, fontSize: 28, color: PALETTE.inkMuted }}>Cap Price</div>
              <div style={{ fontFamily: HEADING_FONT, fontWeight: 700, fontSize: 80, color: PALETTE.teal }}>
                <CountUpNumber triggerFrame={Math.max(0, 180 - absFrame)} from={100} to={127} prefix="₹" />
              </div>
            </div>
          </div>

          <div style={{ marginTop: 36, height: 22, backgroundColor: "#E2E8F0", borderRadius: 999, overflow: "hidden", position: "relative" }}>
            <div style={{ width: `${sliderPos}%`, height: "100%", background: `linear-gradient(90deg, ${PALETTE.teal}, ${PALETTE.amber})`, borderRadius: 999 }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 14, fontFamily: BODY_FONT, fontWeight: 600, fontSize: 26, color: PALETTE.inkMuted }}>
            <span>Face Value: ₹10</span>
            <span>Mainboard Equity</span>
          </div>
        </div>
      </PopIn>
    </div>
  );
};

/* ---------------- SHOT 4 (237 - 321) ---------------- */
export const Shot4IssueSize: React.FC<{ absFrame: number }> = ({ absFrame }) => {
  return (
    <div style={{ position: "absolute", top: 320, left: 48, right: 48, height: 1020 }}>
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <PopIn triggerFrame={Math.max(0, 237 - absFrame)} fromX={40}>
          <div style={pillStyle(PALETTE.amberLight, PALETTE.amber)}>💰 TOTAL ISSUE SIZE</div>
        </PopIn>
      </div>

      <PopIn triggerFrame={Math.max(0, 250 - absFrame)} fromY={40} style={{ marginTop: 36 }}>
        <div style={{ ...cardStyle(PALETTE.amber), textAlign: "center" }}>
          <div style={{ fontFamily: BODY_FONT, fontWeight: 700, fontSize: 30, color: PALETTE.inkMuted }}>COMBINED IPO VALUE</div>
          <div style={{ fontFamily: HEADING_FONT, fontWeight: 700, fontSize: 88, color: PALETTE.ink, marginTop: 14 }}>
            <CountUpNumber triggerFrame={Math.max(0, 250 - absFrame)} from={0} to={1329.57} decimals={2} prefix="₹" suffix=" Cr" />
          </div>
          <div style={{ marginTop: 28, height: 26, backgroundColor: "#F1F5F9", borderRadius: 14, overflow: "hidden", display: "flex" }}>
            <div style={{ width: "68%", backgroundColor: PALETTE.crimson }} />
            <div style={{ width: "32%", backgroundColor: PALETTE.teal }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 14, fontFamily: BODY_FONT, fontWeight: 700, fontSize: 26 }}>
            <span style={{ color: PALETTE.crimson }}>OFS Component</span>
            <span style={{ color: PALETTE.teal }}>Fresh Issue</span>
          </div>
        </div>
      </PopIn>
    </div>
  );
};

/* ---------------- SHOT 5 (321 - 411) ---------------- */
export const Shot5OfsSplit: React.FC<{ absFrame: number }> = ({ absFrame }) => {
  const frame = useCurrentFrame();
  const dashOffset = interpolate(frame, [0, 35], [283, 90], { extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", top: 310, left: 48, right: 48, height: 1040 }}>
      <PopIn triggerFrame={Math.max(0, 321 - absFrame)} fromX={-30}>
        <div style={pillStyle(PALETTE.crimsonLight, PALETTE.crimson)}>🚨 OFFER FOR SALE (OFS)</div>
      </PopIn>

      <div style={{ display: "flex", gap: 28, marginTop: 32, alignItems: "stretch" }}>
        <PopIn triggerFrame={Math.max(0, 340 - absFrame)} fromX={-30} style={{ flex: 1 }}>
          <div style={{ ...cardStyle(PALETTE.crimson), display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%" }}>
            <svg width="220" height="220" viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="45" fill="none" stroke="#E2E8F0" strokeWidth="16" />
              <circle
                cx="60"
                cy="60"
                r="45"
                fill="none"
                stroke={PALETTE.crimson}
                strokeWidth="16"
                strokeDasharray="283"
                strokeDashoffset={dashOffset}
                strokeLinecap="round"
                transform="rotate(-90 60 60)"
              />
              <text x="60" y="68" textAnchor="middle" fontFamily={HEADING_FONT} fontWeight="700" fontSize="28" fill={PALETTE.ink}>
                OFS
              </text>
            </svg>
          </div>
        </PopIn>

        <PopIn triggerFrame={Math.max(0, 350 - absFrame)} fromX={30} style={{ flex: 1.2 }}>
          <div style={{ ...cardStyle(PALETTE.crimson), height: "100%", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div style={{ fontFamily: BODY_FONT, fontWeight: 700, fontSize: 28, color: PALETTE.crimson }}>EXISTING INVESTORS EXIT</div>
            <div style={{ fontFamily: HEADING_FONT, fontWeight: 700, fontSize: 74, color: PALETTE.ink, marginTop: 12 }}>
              <CountUpNumber triggerFrame={Math.max(0, 350 - absFrame)} from={0} to={904.57} decimals={2} prefix="₹" suffix=" Cr" />
            </div>
            <div style={{ fontFamily: BODY_FONT, fontWeight: 500, fontSize: 26, color: PALETTE.inkMuted, marginTop: 12 }}>
              Goes to selling shareholders
            </div>
          </div>
        </PopIn>
      </div>
    </div>
  );
};

/* ---------------- SHOT 6 (411 - 501) ---------------- */
export const Shot6SixtyEightPercent: React.FC<{ absFrame: number }> = ({ absFrame }) => {
  return (
    <div style={{ position: "absolute", top: 310, left: 48, right: 48, height: 1040 }}>
      <PopIn triggerFrame={Math.max(0, 411 - absFrame)} fromY={-20}>
        <div style={pillStyle(PALETTE.crimsonLight, PALETTE.crimson)}>⚠️ OUTFLOW REALITY</div>
      </PopIn>

      <PopIn triggerFrame={Math.max(0, 425 - absFrame)} fromY={30} style={{ marginTop: 30 }}>
        <div style={{ ...cardStyle(PALETTE.crimson), textAlign: "center" }}>
          <div style={{ fontFamily: HEADING_FONT, fontWeight: 700, fontSize: 92, color: PALETTE.crimson, lineHeight: 1 }}>
            <CountUpNumber triggerFrame={Math.max(0, 425 - absFrame)} from={0} to={68} suffix="%" />
          </div>
          <div style={{ fontFamily: HEADING_FONT, fontWeight: 700, fontSize: 48, color: PALETTE.ink, marginTop: 16 }}>
            Purane Investors Ko Jayega
          </div>
          <div style={{ fontFamily: BODY_FONT, fontWeight: 600, fontSize: 28, color: PALETTE.inkMuted, marginTop: 14 }}>
            ₹904.57 Cr out of ₹1,329.57 Cr
          </div>
        </div>
      </PopIn>
    </div>
  );
};

/* ---------------- SHOT 7 (501 - 594) ---------------- */
export const Shot7Revenue: React.FC<{ absFrame: number }> = ({ absFrame }) => {
  const frame = useCurrentFrame();
  const barH = interpolate(frame, [0, 30], [20, 180], { extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", top: 310, left: 48, right: 48, height: 1040 }}>
      <PopIn triggerFrame={Math.max(0, 501 - absFrame)} fromX={-30}>
        <div style={pillStyle(PALETTE.tealLight, PALETTE.teal)}>📈 FY26 REVENUE GROWTH</div>
      </PopIn>

      <PopIn triggerFrame={Math.max(0, 515 - absFrame)} fromY={30} style={{ marginTop: 30 }}>
        <div style={{ ...cardStyle(PALETTE.teal), display: "flex", alignItems: "center", gap: 32 }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: BODY_FONT, fontWeight: 700, fontSize: 28, color: PALETTE.teal }}>FY26 REVENUE</div>
            <div style={{ fontFamily: HEADING_FONT, fontWeight: 700, fontSize: 72, color: PALETTE.ink, marginTop: 10 }}>
              <CountUpNumber triggerFrame={Math.max(0, 515 - absFrame)} from={700} to={1293.77} decimals={2} prefix="₹" suffix=" Cr" />
            </div>
            <div style={{ fontFamily: BODY_FONT, fontWeight: 600, fontSize: 28, color: PALETTE.inkMuted, marginTop: 12 }}>
              Strong top-line expansion
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 14, height: 200, padding: "0 12px" }}>
            <div style={{ width: 42, height: 110, backgroundColor: "#CBD5E1", borderRadius: 10 }} />
            <div style={{ width: 42, height: 135, backgroundColor: "#94A3B8", borderRadius: 10 }} />
            <div style={{ width: 42, height: barH, backgroundColor: PALETTE.teal, borderRadius: 10 }} />
          </div>
        </div>
      </PopIn>
    </div>
  );
};
