import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { BadgePill, CountUpNumber, PopWrap, SparkleBurst } from "./Primitives";

// SHOT 6: laser aur CNC machine banati hai (399 - 459)
export const LaserCutterSvg: React.FC<{ triggerFrame: number }> = ({ triggerFrame }) => {
  const frame = useCurrentFrame();
  const beamX = 120 + Math.sin(frame * 0.15) * 90;
  return (
    <PopWrap triggerFrame={triggerFrame} from="left" style={{ position: "absolute", top: 320, left: 48, right: 48 }}>
      <div style={{ backgroundColor: PALETTE.cardBg, border: `3px solid ${PALETTE.indigo}`, borderRadius: 32, padding: "36px 40px" }}>
        <BadgePill text="CORE PRODUCT" bg={PALETTE.indigoSoft} color={PALETTE.indigo} border={PALETTE.indigo} />
        <div style={{ fontFamily: FONT_HEADING, fontSize: 56, fontWeight: 800, color: PALETTE.ink, marginTop: 16 }}>
          Laser & CNC Machines
        </div>
        <svg width="100%" height="180" viewBox="0 0 800 180" style={{ marginTop: 18 }}>
          <rect x="40" y="20" width="720" height="24" rx="8" fill={PALETTE.indigoSoft} stroke={PALETTE.indigo} strokeWidth="3" />
          <rect x={beamX * 2} y="44" width="60" height="36" rx="6" fill={PALETTE.indigo} />
          <line x1={beamX * 2 + 30} y1="80" x2={beamX * 2 + 30} y2="155" stroke={PALETTE.coral} strokeWidth="6" />
          <rect x="60" y="155" width="680" height="16" rx="4" fill={PALETTE.ink} />
        </svg>
      </div>
    </PopWrap>
  );
};

export const CncGantryBadge: React.FC<{ triggerFrame: number }> = ({ triggerFrame }) => (
  <PopWrap triggerFrame={triggerFrame} from="bottom" style={{ position: "absolute", top: 820, left: 48, width: 520 }}>
    <div style={{ backgroundColor: PALETTE.tealSoft, border: `3px solid ${PALETTE.teal}`, borderRadius: 24, padding: "28px 32px" }}>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 40, fontWeight: 800, color: PALETTE.teal }}>Digital Printers</div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.ink, marginTop: 6 }}>
        Industrial Material Processing
      </div>
    </div>
  </PopWrap>
);

export const SparkParticleBurst: React.FC<{ triggerFrame: number }> = ({ triggerFrame }) => (
  <PopWrap triggerFrame={triggerFrame} from="right" style={{ position: "absolute", top: 820, right: 48, width: 420 }}>
    <div style={{ backgroundColor: PALETTE.cardBg, border: `3px solid ${PALETTE.border}`, borderRadius: 24, padding: "28px", display: "flex", alignItems: "center", gap: 18 }}>
      <SparkleBurst color={PALETTE.coral} size={52} />
      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.ink }}>Precision Tech</div>
    </div>
  </PopWrap>
);

// SHOT 7: Iski kamai 2 saal mein 195 crore se (459 - 567)
export const TwoYearTimelineBar: React.FC<{ triggerFrame: number }> = ({ triggerFrame }) => (
  <PopWrap triggerFrame={triggerFrame} from="left" style={{ position: "absolute", top: 320, left: 48, right: 48 }}>
    <div style={{ backgroundColor: PALETTE.cardBg, border: `3px solid ${PALETTE.teal}`, borderRadius: 32, padding: "40px" }}>
      <BadgePill text="2-YEAR REVENUE" bg={PALETTE.tealSoft} color={PALETTE.teal} border={PALETTE.teal} />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 58, fontWeight: 800, color: PALETTE.ink, marginTop: 18 }}>
        FY24 → FY26 Growth
      </div>
      <div style={{ marginTop: 20 }}>
        <CountUpNumber triggerFrame={triggerFrame} from={100} to={195} prefix="₹" suffix=" Cr" fontSize={86} color={PALETTE.teal} />
      </div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 600, color: PALETTE.inkMuted, marginTop: 8 }}>
        FY24 Base Revenue
      </div>
    </div>
  </PopWrap>
);

export const RevenueBase195Card: React.FC<{ triggerFrame: number }> = ({ triggerFrame }) => (
  <PopWrap triggerFrame={triggerFrame} from="bottom" style={{ position: "absolute", top: 760, left: 48, width: 480 }}>
    <div style={{ backgroundColor: PALETTE.tealSoft, border: `3px solid ${PALETTE.teal}`, borderRadius: 24, padding: "32px" }}>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 800, color: PALETTE.ink }}>2 Saal Mein</div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.teal, marginTop: 6 }}>
        Strong Topline Expansion
      </div>
    </div>
  </PopWrap>
);

export const GrowthSparkline: React.FC<{ triggerFrame: number }> = ({ triggerFrame }) => (
  <PopWrap triggerFrame={triggerFrame} from="right" style={{ position: "absolute", top: 760, right: 48, width: 460 }}>
    <div style={{ backgroundColor: PALETTE.cardBg, border: `3px solid ${PALETTE.border}`, borderRadius: 24, padding: "32px" }}>
      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.inkMuted }}>FY25: ₹256 Cr</div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.teal, marginTop: 10 }}>FY26: ₹329 Cr ↑</div>
    </div>
  </PopWrap>
);

// SHOT 8 (MIDPOINT): 329 crore ho gayi. Par pichle saal munafa (567 - 657)
export const RevenuePeak329Tower: React.FC<{ triggerFrame: number }> = ({ triggerFrame }) => (
  <PopWrap triggerFrame={triggerFrame} from="scale" style={{ position: "absolute", top: 310, left: 48, right: 48 }}>
    <div style={{ backgroundColor: PALETTE.indigo, borderRadius: 32, padding: "40px 44px", color: "#fff" }}>
      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, opacity: 0.9 }}>FY26 REVENUE PEAK</div>
      <div style={{ marginTop: 12 }}>
        <CountUpNumber triggerFrame={triggerFrame} from={195} to={329} prefix="₹" suffix=" Cr" fontSize={92} color="#FFFFFF" />
      </div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 600, marginTop: 10, opacity: 0.92 }}>
        Kamai 329 Crore ho gayi!
      </div>
    </div>
  </PopWrap>
);

export const MidpointFlashInvert: React.FC<{ triggerFrame: number }> = ({ triggerFrame }) => (
  <PopWrap triggerFrame={triggerFrame} from="bottom" style={{ position: "absolute", top: 730, left: 48, width: 520 }}>
    <div style={{ backgroundColor: PALETTE.coralSoft, border: `3px solid ${PALETTE.coral}`, borderRadius: 28, padding: "32px" }}>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 800, color: PALETTE.coral }}>PAR TWIST!</div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.ink, marginTop: 8 }}>
        Pichle saal munafa...
      </div>
    </div>
  </PopWrap>
);

export const PivotArrowDown: React.FC<{ triggerFrame: number }> = ({ triggerFrame }) => (
  <PopWrap triggerFrame={triggerFrame} from="right" style={{ position: "absolute", top: 730, right: 48, width: 420 }}>
    <div style={{ backgroundColor: PALETTE.cardBg, border: `3px solid ${PALETTE.coral}`, borderRadius: 28, padding: "32px", textAlign: "center" }}>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 72, fontWeight: 800, color: PALETTE.coral, lineHeight: 1 }}>↓</div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.ink, marginTop: 8 }}>Profit Pivot</div>
    </div>
  </PopWrap>
);

// SHOT 9: 18.5 crore se ghatkar 12 crore reh gaya (657 - 768)
export const ProfitCompareDualBar: React.FC<{ triggerFrame: number }> = ({ triggerFrame }) => (
  <PopWrap triggerFrame={triggerFrame} from="left" style={{ position: "absolute", top: 320, left: 48, right: 48 }}>
    <div style={{ backgroundColor: PALETTE.cardBg, border: `3px solid ${PALETTE.coral}`, borderRadius: 32, padding: "36px 40px" }}>
      <BadgePill text="PROFIT COMPARISON" bg={PALETTE.coralSoft} color={PALETTE.coral} border={PALETTE.coral} />
      <div style={{ display: "flex", gap: 32, marginTop: 28 }}>
        <div style={{ flex: 1, backgroundColor: PALETTE.indigoSoft, borderRadius: 24, padding: "28px" }}>
          <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.indigo }}>FY25</div>
          <CountUpNumber triggerFrame={triggerFrame} from={0} to={18.5} decimals={1} prefix="₹" suffix=" Cr" fontSize={68} color={PALETTE.ink} />
        </div>
        <div style={{ flex: 1, backgroundColor: PALETTE.coralSoft, borderRadius: 24, padding: "28px" }}>
          <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.coral }}>FY26</div>
          <CountUpNumber triggerFrame={triggerFrame} from={18.5} to={12} prefix="₹" suffix=" Cr" fontSize={68} color={PALETTE.coral} />
        </div>
      </div>
    </div>
  </PopWrap>
);

export const Drop35PercentBadge: React.FC<{ triggerFrame: number }> = ({ triggerFrame }) => (
  <PopWrap triggerFrame={triggerFrame} from="bottom" style={{ position: "absolute", top: 760, left: 48, width: 480 }}>
    <div style={{ backgroundColor: PALETTE.coral, borderRadius: 24, padding: "32px", color: "#fff" }}>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 52, fontWeight: 800 }}>-35% Drop</div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, marginTop: 6 }}>Net Profit (PAT)</div>
    </div>
  </PopWrap>
);

export const MarginShrinkGauge: React.FC<{ triggerFrame: number }> = ({ triggerFrame }) => (
  <PopWrap triggerFrame={triggerFrame} from="right" style={{ position: "absolute", top: 760, right: 48, width: 460 }}>
    <div style={{ backgroundColor: PALETTE.cardBg, border: `3px solid ${PALETTE.border}`, borderRadius: 24, padding: "32px" }}>
      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.inkMuted }}>NET MARGIN</div>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 800, color: PALETTE.coral, marginTop: 8 }}>11.8% → 6.0%</div>
    </div>
  </PopWrap>
);

// SHOT 10 (AHA): matlab kharch badha aur bachat kam hui. Achhi baat ye hai ki pura (768 - 849)
export const ExpenseVsSavingsScale: React.FC<{ triggerFrame: number }> = ({ triggerFrame }) => (
  <PopWrap triggerFrame={triggerFrame} from="left" style={{ position: "absolute", top: 320, left: 48, right: 48 }}>
    <div style={{ backgroundColor: PALETTE.cardBg, border: `3px solid ${PALETTE.amber}`, borderRadius: 28, padding: "36px" }}>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 52, fontWeight: 800, color: PALETTE.ink }}>
        Kharch Badha ↑ · Bachat Kam ↓
      </div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 600, color: PALETTE.inkMuted, marginTop: 10 }}>
        Raw material & import costs ne margin dabaya
      </div>
    </div>
  </PopWrap>
);

export const AhaRevealBurst: React.FC<{ triggerFrame: number }> = ({ triggerFrame }) => (
  <PopWrap triggerFrame={triggerFrame} from="scale" style={{ position: "absolute", top: 680, left: 48, right: 48 }}>
    <div style={{ backgroundColor: PALETTE.teal, borderRadius: 32, padding: "36px 40px", color: "#fff", boxShadow: "0 20px 44px rgba(13,148,136,0.25)" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700 }}>ACHHI BAAT (AHA!)</span>
        <SparkleBurst color="#FFFFFF" size={42} />
      </div>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 56, fontWeight: 800, marginTop: 12 }}>
        100% Fresh Issue!
      </div>
    </div>
  </PopWrap>
);

export const FreshIssue100Badge: React.FC<{ triggerFrame: number }> = ({ triggerFrame }) => (
  <PopWrap triggerFrame={triggerFrame} from="bottom" style={{ position: "absolute", top: 1020, left: 48, right: 48 }}>
    <div style={{ backgroundColor: PALETTE.tealSoft, border: `3px solid ${PALETTE.teal}`, borderRadius: 24, padding: "24px 32px" }}>
      <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 700, color: PALETTE.teal }}>
        Promoters apna hissa nahi bech rahe (₹0 OFS)
      </div>
    </div>
  </PopWrap>
);
