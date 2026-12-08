import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { BadgePill, CountUpNumber, PopWrap } from "./Primitives";

// SHOT 11: 153 crore company ke naye karkhane mein jayega (849 - 912)
export const NewFactoryBlueprint: React.FC<{ triggerFrame: number }> = ({ triggerFrame }) => (
  <PopWrap triggerFrame={triggerFrame} from="left" style={{ position: "absolute", top: 320, left: 48, right: 48 }}>
    <div style={{ backgroundColor: PALETTE.cardBg, border: `3px solid ${PALETTE.indigo}`, borderRadius: 32, padding: "40px" }}>
      <BadgePill text="USE OF FUNDS" bg={PALETTE.indigoSoft} color={PALETTE.indigo} border={PALETTE.indigo} />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 56, fontWeight: 800, color: PALETTE.ink, marginTop: 18 }}>
        Naya Karkhana (Sanand)
      </div>
      <div style={{ marginTop: 14 }}>
        <CountUpNumber triggerFrame={triggerFrame} from={0} to={153} prefix="₹" suffix=" Cr" fontSize={84} color={PALETTE.indigo} />
      </div>
    </div>
  </PopWrap>
);

export const ZeroOfsShield: React.FC<{ triggerFrame: number }> = ({ triggerFrame }) => (
  <PopWrap triggerFrame={triggerFrame} from="bottom" style={{ position: "absolute", top: 760, left: 48, width: 480 }}>
    <div style={{ backgroundColor: PALETTE.tealSoft, border: `3px solid ${PALETTE.teal}`, borderRadius: 24, padding: "32px" }}>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 42, fontWeight: 800, color: PALETTE.teal }}>₹0 OFS</div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.ink, marginTop: 6 }}>
        Sara paisa company mein
      </div>
    </div>
  </PopWrap>
);

export const CapexFlowArrow: React.FC<{ triggerFrame: number }> = ({ triggerFrame }) => (
  <PopWrap triggerFrame={triggerFrame} from="right" style={{ position: "absolute", top: 760, right: 48, width: 460 }}>
    <div style={{ backgroundColor: PALETTE.indigoSoft, border: `3px solid ${PALETTE.indigo}`, borderRadius: 24, padding: "32px" }}>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 42, fontWeight: 800, color: PALETTE.indigo }}>CAPEX →</div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.ink, marginTop: 6 }}>
        Plant & Machinery
      </div>
    </div>
  </PopWrap>
);

// SHOT 12: Ye sirf jankari hai, koi salah nahi (912 - 975)
export const DisclaimerShieldCard: React.FC<{ triggerFrame: number }> = ({ triggerFrame }) => (
  <PopWrap triggerFrame={triggerFrame} from="scale" style={{ position: "absolute", top: 360, left: 48, right: 48 }}>
    <div style={{ backgroundColor: PALETTE.amberSoft, border: `3px solid ${PALETTE.amber}`, borderRadius: 32, padding: "44px" }}>
      <BadgePill text="EDUCATIONAL ONLY" bg="#FFFFFF" color={PALETTE.amber} border={PALETTE.amber} />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 58, fontWeight: 800, color: PALETTE.ink, marginTop: 22 }}>
        Ye Sirf Jankari Hai,
      </div>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 58, fontWeight: 800, color: PALETTE.amber, marginTop: 6 }}>
        Koi Salah Nahi.
      </div>
    </div>
  </PopWrap>
);

export const FactOnlyStamp: React.FC<{ triggerFrame: number }> = ({ triggerFrame }) => (
  <PopWrap triggerFrame={triggerFrame} from="bottom" style={{ position: "absolute", top: 820, left: 48, width: 480 }}>
    <div style={{ backgroundColor: PALETTE.cardBg, border: `3px solid ${PALETTE.border}`, borderRadius: 24, padding: "28px 32px" }}>
      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.ink }}>Source: RHP Filings</div>
    </div>
  </PopWrap>
);

export const EduBadgePill: React.FC<{ triggerFrame: number }> = ({ triggerFrame }) => (
  <PopWrap triggerFrame={triggerFrame} from="right" style={{ position: "absolute", top: 820, right: 48, width: 460 }}>
    <div style={{ backgroundColor: PALETTE.cardBg, border: `3px solid ${PALETTE.border}`, borderRadius: 24, padding: "28px 32px" }}>
      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.inkMuted }}>Dec 2026 Data</div>
    </div>
  </PopWrap>
);

// SHOT 13: Ye us dost ko bhejo jo naye share dekhta hai (975 - 1050)
export const SharePaperPlane: React.FC<{ triggerFrame: number }> = ({ triggerFrame }) => (
  <PopWrap triggerFrame={triggerFrame} from="left" style={{ position: "absolute", top: 340, left: 48, right: 48 }}>
    <div style={{ backgroundColor: PALETTE.indigo, borderRadius: 32, padding: "44px", color: "#fff" }}>
      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, opacity: 0.9 }}>SHARE THIS REEL</div>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 58, fontWeight: 800, marginTop: 14 }}>
        Us Dost Ko Bhejo
      </div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 32, fontWeight: 600, marginTop: 10, opacity: 0.95 }}>
        Jo naye share aur IPOs dekhta hai!
      </div>
    </div>
  </PopWrap>
);

export const FriendTagBubble: React.FC<{ triggerFrame: number }> = ({ triggerFrame }) => (
  <PopWrap triggerFrame={triggerFrame} from="bottom" style={{ position: "absolute", top: 780, left: 48, width: 520 }}>
    <div style={{ backgroundColor: PALETTE.cardBg, border: `3px solid ${PALETTE.indigo}`, borderRadius: 24, padding: "32px" }}>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 40, fontWeight: 800, color: PALETTE.indigo }}>@ Tag Friend</div>
    </div>
  </PopWrap>
);

export const ForwardPulseRing: React.FC<{ triggerFrame: number }> = ({ triggerFrame }) => (
  <PopWrap triggerFrame={triggerFrame} from="right" style={{ position: "absolute", top: 780, right: 48, width: 420 }}>
    <div style={{ backgroundColor: PALETTE.indigoSoft, border: `3px solid ${PALETTE.indigo}`, borderRadius: 24, padding: "32px", textAlign: "center" }}>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 40, fontWeight: 800, color: PALETTE.indigo }}>Save & Send ↗</div>
    </div>
  </PopWrap>
);

// SHOT 14: Aap kamai dekhoge ya munafa? (1050 - 1116)
export const KamaiVsMunafaPoll: React.FC<{ triggerFrame: number }> = ({ triggerFrame }) => (
  <PopWrap triggerFrame={triggerFrame} from="scale" style={{ position: "absolute", top: 320, left: 48, right: 48 }}>
    <div style={{ backgroundColor: PALETTE.cardBg, border: `3px solid ${PALETTE.ink}`, borderRadius: 32, padding: "40px" }}>
      <BadgePill text="COMMUNITY POLL" bg={PALETTE.indigoSoft} color={PALETTE.indigo} border={PALETTE.indigo} />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 56, fontWeight: 800, color: PALETTE.ink, marginTop: 18 }}>
        Aap Kya Dekhoge?
      </div>
    </div>
  </PopWrap>
);

export const VoteBarAnimated: React.FC<{ triggerFrame: number }> = ({ triggerFrame }) => {
  const frame = useCurrentFrame();
  const w1 = interpolate(Math.max(0, frame - triggerFrame), [0, 20], [0, 62], { extrapolateRight: "clamp" });
  const w2 = interpolate(Math.max(0, frame - triggerFrame), [0, 20], [0, 38], { extrapolateRight: "clamp" });
  return (
    <PopWrap triggerFrame={triggerFrame} from="bottom" style={{ position: "absolute", top: 680, left: 48, right: 48 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        <div style={{ backgroundColor: PALETTE.tealSoft, border: `3px solid ${PALETTE.teal}`, borderRadius: 24, padding: "28px 32px" }}>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 40, fontWeight: 800, color: PALETTE.teal }}>1. Kamai (Revenue)</div>
          <div style={{ height: 18, backgroundColor: "#fff", borderRadius: 99, marginTop: 14, overflow: "hidden" }}>
            <div style={{ width: `${w1}%`, height: "100%", backgroundColor: PALETTE.teal }} />
          </div>
        </div>
        <div style={{ backgroundColor: PALETTE.coralSoft, border: `3px solid ${PALETTE.coral}`, borderRadius: 24, padding: "28px 32px" }}>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 40, fontWeight: 800, color: PALETTE.coral }}>2. Munafa (Profit)</div>
          <div style={{ height: 18, backgroundColor: "#fff", borderRadius: 99, marginTop: 14, overflow: "hidden" }}>
            <div style={{ width: `${w2}%`, height: "100%", backgroundColor: PALETTE.coral }} />
          </div>
        </div>
      </div>
    </PopWrap>
  );
};

export const QuestionMarkBounce: React.FC<{ triggerFrame: number }> = ({ triggerFrame }) => (
  <PopWrap triggerFrame={triggerFrame} from="right" style={{ position: "absolute", top: 1080, left: 48, right: 48 }}>
    <div style={{ textAlign: "center", fontFamily: FONT_BODY, fontSize: 30, fontWeight: 700, color: PALETTE.inkMuted }}>
      Comment mein likho! 👇
    </div>
  </PopWrap>
);

// SHOT 15: Follow karo techwith genz! (1116 - 1200)
export const TechWithGenzFollowCard: React.FC<{ triggerFrame: number }> = ({ triggerFrame }) => (
  <PopWrap triggerFrame={triggerFrame} from="bottom" style={{ position: "absolute", top: 360, left: 48, right: 48 }}>
    <div style={{ backgroundColor: PALETTE.cardBg, border: `4px solid ${PALETTE.indigo}`, borderRadius: 36, padding: "48px", textAlign: "center", boxShadow: "0 24px 60px rgba(79,70,229,0.18)" }}>
      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.indigo }}>DAILY FINANCE FACT-CHECKS</div>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 68, fontWeight: 800, color: PALETTE.ink, marginTop: 14 }}>
        @techwith.genz
      </div>
      <div style={{ marginTop: 28, display: "inline-block", backgroundColor: PALETTE.indigo, color: "#fff", padding: "20px 54px", borderRadius: 999, fontFamily: FONT_HEADING, fontSize: 40, fontWeight: 800 }}>
        FOLLOW KARO ✓
      </div>
    </div>
  </PopWrap>
);

export const AnimatedCursorClick: React.FC<{ triggerFrame: number }> = ({ triggerFrame }) => {
  const frame = useCurrentFrame();
  const local = Math.max(0, frame - triggerFrame);
  const y = interpolate(local, [0, 18], [90, 0], { extrapolateRight: "clamp" });
  return (
    <PopWrap triggerFrame={triggerFrame} from="bottom" style={{ position: "absolute", top: 690, right: 260, transform: `translateY(${y}px)` }}>
      <svg width="64" height="64" viewBox="0 0 24 24" fill={PALETTE.ink} stroke="#fff" strokeWidth="1.5">
        <path d="M5 3l14 9-6 2-3 6-5-17z" />
      </svg>
    </PopWrap>
  );
};

export const LoopBackArc: React.FC<{ triggerFrame: number }> = ({ triggerFrame }) => (
  <PopWrap triggerFrame={triggerFrame} from="bottom" style={{ position: "absolute", top: 880, left: 48, right: 48 }}>
    <div style={{ textAlign: "center", fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.inkMuted }}>
      ↻ Mehta Hitech ki kamai badhi, par...
    </div>
  </PopWrap>
);
