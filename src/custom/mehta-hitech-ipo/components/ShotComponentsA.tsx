import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { BadgePill, CountUpNumber, PopWrap, PulseRing, SparkleBurst } from "./Primitives";

// SHOT 1: Mehta Hitech ki kamai badhi (0 - 54)
export const MehtaWordmarkHero: React.FC<{ triggerFrame: number }> = ({ triggerFrame }) => (
  <PopWrap triggerFrame={triggerFrame} from="left" style={{ position: "absolute", top: 310, left: 48, right: 48 }}>
    <div
      style={{
        backgroundColor: PALETTE.cardBg,
        border: `3px solid ${PALETTE.indigo}`,
        borderRadius: 28,
        padding: "36px 40px",
        boxShadow: "0 18px 40px rgba(79,70,229,0.12)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
        <BadgePill text="MAINBOARD IPO" bg={PALETTE.indigoSoft} color={PALETTE.indigo} border={PALETTE.indigo} />
        <SparkleBurst color={PALETTE.indigo} size={38} />
      </div>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 64, fontWeight: 800, color: PALETTE.ink, lineHeight: 1.08 }}>
        Mehta Hitech Industries
      </div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 600, color: PALETTE.inkMuted, marginTop: 10 }}>
        Kamai tezi se badhi, par...
      </div>
    </div>
  </PopWrap>
);

export const RevenueUpArrow: React.FC<{ triggerFrame: number }> = ({ triggerFrame }) => {
  const frame = useCurrentFrame();
  const dash = interpolate(Math.max(0, frame - triggerFrame), [0, 20], [180, 0], { extrapolateRight: "clamp" });
  return (
    <PopWrap triggerFrame={triggerFrame} from="bottom" style={{ position: "absolute", top: 720, left: 48, width: 520 }}>
      <div
        style={{
          backgroundColor: PALETTE.tealSoft,
          border: `3px solid ${PALETTE.teal}`,
          borderRadius: 28,
          padding: "32px 36px",
        }}
      >
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.teal }}>REVENUE TREND</div>
        <svg width="420" height="140" viewBox="0 0 420 140" style={{ marginTop: 12 }}>
          <path
            d="M 20 120 L 140 90 L 250 55 L 380 18"
            fill="none"
            stroke={PALETTE.teal}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray="180"
            strokeDashoffset={dash}
          />
          <polygon points="380,18 352,18 372,42" fill={PALETTE.teal} />
        </svg>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 800, color: PALETTE.ink }}>+69% Jump</div>
      </div>
    </PopWrap>
  );
};

export const HookQuestionTag: React.FC<{ triggerFrame: number }> = ({ triggerFrame }) => (
  <PopWrap triggerFrame={triggerFrame} from="right" style={{ position: "absolute", top: 760, right: 48, width: 420 }}>
    <div
      style={{
        backgroundColor: PALETTE.amberSoft,
        border: `3px solid ${PALETTE.amber}`,
        borderRadius: 28,
        padding: "36px 32px",
        textAlign: "center",
      }}
    >
      <div style={{ fontFamily: FONT_HEADING, fontSize: 84, fontWeight: 800, color: PALETTE.amber, lineHeight: 1 }}>?</div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 700, color: PALETTE.ink, marginTop: 10 }}>
        Toh Munafa Kyun Gira?
      </div>
    </div>
  </PopWrap>
);

// SHOT 2: par munafa kyun gira? (54 - 120)
export const ProfitDropMeter: React.FC<{ triggerFrame: number }> = ({ triggerFrame }) => (
  <PopWrap triggerFrame={triggerFrame} from="scale" style={{ position: "absolute", top: 320, left: 48, right: 48 }}>
    <div
      style={{
        backgroundColor: PALETTE.cardBg,
        border: `3px solid ${PALETTE.coral}`,
        borderRadius: 32,
        padding: "40px 44px",
        boxShadow: "0 20px 44px rgba(225,29,72,0.14)",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <BadgePill text="PROFIT ALERT" bg={PALETTE.coralSoft} color={PALETTE.coral} border={PALETTE.coral} />
        <PulseRing color={PALETTE.coral} size={56} />
      </div>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 64, fontWeight: 800, color: PALETTE.ink, marginTop: 18 }}>
        Munafa Kyun Gira?
      </div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 20, marginTop: 16 }}>
        <CountUpNumber triggerFrame={triggerFrame} from={0} to={-35} suffix="%" fontSize={88} color={PALETTE.coral} />
        <span style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 600, color: PALETTE.inkMuted }}>
          Net Profit Drop
        </span>
      </div>
    </div>
  </PopWrap>
);

export const QuestionPulseRing: React.FC<{ triggerFrame: number }> = ({ triggerFrame }) => (
  <PopWrap triggerFrame={triggerFrame} from="bottom" style={{ position: "absolute", top: 820, left: 48, width: 460 }}>
    <div
      style={{
        backgroundColor: PALETTE.coralSoft,
        border: `3px solid ${PALETTE.coral}`,
        borderRadius: 28,
        padding: "32px",
      }}
    >
      <div style={{ fontFamily: FONT_HEADING, fontSize: 42, fontWeight: 800, color: PALETTE.coral }}>
        18.5 Cr → 12 Cr
      </div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.ink, marginTop: 8 }}>
        Pichle saal profit kam hua
      </div>
    </div>
  </PopWrap>
);

export const RedAlertRibbon: React.FC<{ triggerFrame: number }> = ({ triggerFrame }) => (
  <PopWrap triggerFrame={triggerFrame} from="right" style={{ position: "absolute", top: 820, right: 48, width: 480 }}>
    <div
      style={{
        backgroundColor: PALETTE.cardBg,
        border: `3px solid ${PALETTE.ink}`,
        borderRadius: 28,
        padding: "32px",
      }}
    >
      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.ink }}>
        FACT CHECK
      </div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 600, color: PALETTE.inkMuted, marginTop: 8 }}>
        RHP ke numbers ke hisaab se
      </div>
    </div>
  </PopWrap>
);

// SHOT 3: Aaj se 10 December tak ye 153 crore ka naya share bik raha hai (120 - 228)
export const IpoCalendarFlip: React.FC<{ triggerFrame: number }> = ({ triggerFrame }) => (
  <PopWrap triggerFrame={triggerFrame} from="left" style={{ position: "absolute", top: 320, left: 48, width: 460 }}>
    <div
      style={{
        backgroundColor: PALETTE.cardBg,
        border: `3px solid ${PALETTE.indigo}`,
        borderRadius: 28,
        padding: "36px",
        boxShadow: "0 16px 36px rgba(79,70,229,0.12)",
      }}
    >
      <BadgePill text="IPO WINDOW" bg={PALETTE.indigoSoft} color={PALETTE.indigo} border={PALETTE.indigo} />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 64, fontWeight: 800, color: PALETTE.ink, marginTop: 20 }}>
        8 – 10 Dec
      </div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 600, color: PALETTE.inkMuted, marginTop: 8 }}>
        2026 Bidding Dates
      </div>
    </div>
  </PopWrap>
);

export const IssueSizeVault: React.FC<{ triggerFrame: number }> = ({ triggerFrame }) => (
  <PopWrap triggerFrame={triggerFrame} from="right" style={{ position: "absolute", top: 360, right: 48, width: 480 }}>
    <div
      style={{
        backgroundColor: PALETTE.tealSoft,
        border: `3px solid ${PALETTE.teal}`,
        borderRadius: 28,
        padding: "36px",
      }}
    >
      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.teal }}>ISSUE SIZE</div>
      <div style={{ marginTop: 12 }}>
        <CountUpNumber triggerFrame={triggerFrame} from={0} to={153} prefix="₹" suffix=" Cr" fontSize={82} color={PALETTE.ink} />
      </div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.inkMuted, marginTop: 8 }}>
        100% Naya Share (Fresh)
      </div>
    </div>
  </PopWrap>
);

export const LiveOpenBadge: React.FC<{ triggerFrame: number }> = ({ triggerFrame }) => (
  <PopWrap triggerFrame={triggerFrame} from="bottom" style={{ position: "absolute", top: 760, left: 48, right: 48 }}>
    <div
      style={{
        backgroundColor: PALETTE.cardBg,
        border: `3px solid ${PALETTE.border}`,
        borderRadius: 24,
        padding: "28px 36px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <span style={{ fontFamily: FONT_HEADING, fontSize: 40, fontWeight: 700, color: PALETTE.ink }}>
        NSE & BSE Mainboard Listing
      </span>
      <BadgePill text="LIVE NOW" bg={PALETTE.tealSoft} color={PALETTE.teal} border={PALETTE.teal} />
    </div>
  </PopWrap>
);

// SHOT 4: Ek share 240 rupaye ka hai, matlab kam se kam (228 - 315)
export const SharePriceTag240: React.FC<{ triggerFrame: number }> = ({ triggerFrame }) => (
  <PopWrap triggerFrame={triggerFrame} from="left" style={{ position: "absolute", top: 320, left: 48, right: 48 }}>
    <div
      style={{
        backgroundColor: PALETTE.cardBg,
        border: `3px solid ${PALETTE.indigo}`,
        borderRadius: 32,
        padding: "40px 44px",
      }}
    >
      <BadgePill text="PRICE BAND" bg={PALETTE.indigoSoft} color={PALETTE.indigo} border={PALETTE.indigo} />
      <div style={{ marginTop: 20 }}>
        <CountUpNumber triggerFrame={triggerFrame} from={200} to={240} prefix="₹" fontSize={92} color={PALETTE.indigo} />
      </div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 32, fontWeight: 600, color: PALETTE.inkMuted, marginTop: 8 }}>
        Ek share ki keemat (₹225 – ₹240)
      </div>
    </div>
  </PopWrap>
);

export const PriceBandSlider: React.FC<{ triggerFrame: number }> = ({ triggerFrame }) => (
  <PopWrap triggerFrame={triggerFrame} from="bottom" style={{ position: "absolute", top: 740, left: 48, width: 520 }}>
    <div style={{ backgroundColor: PALETTE.indigoSoft, borderRadius: 24, padding: "32px", border: `3px solid ${PALETTE.indigo}` }}>
      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.indigo }}>UPPER BAND</div>
      <div style={{ height: 18, backgroundColor: "#fff", borderRadius: 99, marginTop: 18, overflow: "hidden" }}>
        <div style={{ width: "88%", height: "100%", backgroundColor: PALETTE.indigo, borderRadius: 99 }} />
      </div>
    </div>
  </PopWrap>
);

export const RupeeCoinStack: React.FC<{ triggerFrame: number }> = ({ triggerFrame }) => (
  <PopWrap triggerFrame={triggerFrame} from="right" style={{ position: "absolute", top: 740, right: 48, width: 420 }}>
    <div style={{ backgroundColor: PALETTE.amberSoft, borderRadius: 24, padding: "32px", border: `3px solid ${PALETTE.amber}`, textAlign: "center" }}>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 56, fontWeight: 800, color: PALETTE.amber }}>₹</div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.ink }}>Per Equity Share</div>
    </div>
  </PopWrap>
);

// SHOT 5: 14,400 rupaye lagenge. Ahmedabad ki ye company (315 - 399)
export const MinLotCalculator: React.FC<{ triggerFrame: number }> = ({ triggerFrame }) => (
  <PopWrap triggerFrame={triggerFrame} from="scale" style={{ position: "absolute", top: 320, left: 48, right: 48 }}>
    <div
      style={{
        backgroundColor: PALETTE.cardBg,
        border: `3px solid ${PALETTE.teal}`,
        borderRadius: 32,
        padding: "40px 44px",
      }}
    >
      <BadgePill text="MINIMUM INVESTMENT" bg={PALETTE.tealSoft} color={PALETTE.teal} border={PALETTE.teal} />
      <div style={{ marginTop: 20 }}>
        <CountUpNumber triggerFrame={triggerFrame} from={10000} to={14400} prefix="₹" fontSize={90} color={PALETTE.ink} />
      </div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 600, color: PALETTE.inkMuted, marginTop: 10 }}>
        60 Shares × ₹240 = 1 Retail Lot
      </div>
    </div>
  </PopWrap>
);

export const AhmedabadPinBadge: React.FC<{ triggerFrame: number }> = ({ triggerFrame }) => (
  <PopWrap triggerFrame={triggerFrame} from="left" style={{ position: "absolute", top: 740, left: 48, width: 520 }}>
    <div style={{ backgroundColor: PALETTE.indigoSoft, border: `3px solid ${PALETTE.indigo}`, borderRadius: 28, padding: "32px" }}>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 48, fontWeight: 800, color: PALETTE.indigo }}>Ahmedabad</div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.ink, marginTop: 6 }}>
        Gujarat Manufacturing Hub
      </div>
    </div>
  </PopWrap>
);

export const Lot60SharesChip: React.FC<{ triggerFrame: number }> = ({ triggerFrame }) => (
  <PopWrap triggerFrame={triggerFrame} from="right" style={{ position: "absolute", top: 740, right: 48, width: 420 }}>
    <div style={{ backgroundColor: PALETTE.cardBg, border: `3px solid ${PALETTE.border}`, borderRadius: 28, padding: "32px", textAlign: "center" }}>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 56, fontWeight: 800, color: PALETTE.ink }}>60</div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.inkMuted }}>Shares / Lot</div>
    </div>
  </PopWrap>
);
