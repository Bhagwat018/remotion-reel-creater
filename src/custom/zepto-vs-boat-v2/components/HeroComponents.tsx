import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY_FONT, HEADING_FONT, PALETTE } from "../theme";
import { AnimatedCounter, ChamferCard } from "./MotionPrimitives";

export const usePopIn = (triggerFrame: number, delay = 0) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - (triggerFrame + delay);
  if (local < 0) return { visible: false, s: 0, opacity: 0 };
  const s = spring({
    frame: local,
    fps,
    config: { damping: 12, stiffness: 170, mass: 0.8 },
  });
  return { visible: true, s, opacity: Math.min(1, local / 4) };
};

// 1. Zepto Brand Clash Card
export const ZeptoBrandClashCard: React.FC<{ triggerFrame: number }> = ({
  triggerFrame,
}) => {
  const frame = useCurrentFrame();
  const { visible, s } = usePopIn(triggerFrame);
  if (!visible) return null;
  const floatY = Math.sin(frame * 0.08) * 8;

  return (
    <ChamferCard
      bg={PALETTE.zeptoSoft}
      borderColor={PALETTE.zepto}
      style={{
        width: 440,
        transform: `translateX(${interpolate(s, [0, 1], [-180, 0])}px) translateY(${floatY}px) rotate(-2deg) scale(${s})`,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <svg width="84" height="84" viewBox="0 0 84 84">
          <rect width="84" height="84" rx="22" fill={PALETTE.zepto} />
          <path
            d="M48 16L24 46H42L36 68L60 38H42L48 16Z"
            fill={PALETTE.white}
          />
        </svg>
        <div>
          <div
            style={{
              fontFamily: HEADING_FONT,
              fontSize: 64,
              fontWeight: 800,
              color: PALETTE.zepto,
              lineHeight: 1,
            }}
          >
            Zepto
          </div>
          <div
            style={{
              fontFamily: BODY_FONT,
              fontSize: 32,
              fontWeight: 700,
              color: PALETTE.ink,
              marginTop: 6,
            }}
          >
            10-Min Quick Commerce
          </div>
        </div>
      </div>
    </ChamferCard>
  );
};

// 2. boAt Brand Clash Card
export const BoatBrandClashCard: React.FC<{ triggerFrame: number }> = ({
  triggerFrame,
}) => {
  const frame = useCurrentFrame();
  const { visible, s } = usePopIn(triggerFrame);
  if (!visible) return null;
  const floatY = Math.cos(frame * 0.08) * 8;

  return (
    <ChamferCard
      bg={PALETTE.boatSoft}
      borderColor={PALETTE.boat}
      style={{
        width: 440,
        transform: `translateX(${interpolate(s, [0, 1], [180, 0])}px) translateY(${floatY}px) rotate(2deg) scale(${s})`,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <svg width="84" height="84" viewBox="0 0 84 84">
          <rect width="84" height="84" rx="22" fill={PALETTE.boat} />
          <path
            d="M22 46C22 33.8 31 24 42 24C53 24 62 33.8 62 46V58C62 61.3 59.3 64 56 64H52V44H58C57 35.5 50.2 29 42 29C33.8 29 27 35.5 26 44H32V64H28C24.7 64 22 61.3 22 58V46Z"
            fill={PALETTE.white}
          />
        </svg>
        <div>
          <div
            style={{
              fontFamily: HEADING_FONT,
              fontSize: 64,
              fontWeight: 800,
              color: PALETTE.boat,
              lineHeight: 1,
            }}
          >
            boAt
          </div>
          <div
            style={{
              fontFamily: BODY_FONT,
              fontSize: 32,
              fontWeight: 700,
              color: PALETTE.ink,
              marginTop: 6,
            }}
          >
            Consumer Audio Giant
          </div>
        </div>
      </div>
    </ChamferCard>
  );
};

// 3. 2X Rocket Multiplier
export const TwoXRocketMultiplier: React.FC<{ triggerFrame: number }> = ({
  triggerFrame,
}) => {
  const frame = useCurrentFrame();
  const { visible, s } = usePopIn(triggerFrame);
  if (!visible) return null;
  const pulse = 1 + Math.sin(frame * 0.15) * 0.04;

  return (
    <ChamferCard
      bg={PALETTE.goldSoft}
      borderColor={PALETTE.ink}
      style={{
        width: 920,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        transform: `scale(${s * pulse})`,
      }}
    >
      <div>
        <div
          style={{
            fontFamily: BODY_FONT,
            fontSize: 40,
            fontWeight: 800,
            color: PALETTE.gold,
            textTransform: "uppercase",
          }}
        >
          Listing Day Hype
        </div>
        <div
          style={{
            fontFamily: HEADING_FONT,
            fontSize: 136,
            fontWeight: 800,
            color: PALETTE.ink,
            lineHeight: 0.95,
          }}
        >
          2X DOUBLE
        </div>
      </div>
      <svg width="160" height="160" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r="54" fill={PALETTE.accent} />
        <path
          d="M36 78L56 58L70 68L88 38M88 38H70M88 38V56"
          stroke={PALETTE.white}
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    </ChamferCard>
  );
};

// 4. Calendar Delay Rip
export const CalendarDelayRip: React.FC<{ triggerFrame: number }> = ({
  triggerFrame,
}) => {
  const frame = useCurrentFrame();
  const { visible, s } = usePopIn(triggerFrame);
  if (!visible) return null;
  const wobble = Math.sin(frame * 0.2) * 2.5;

  return (
    <ChamferCard
      bg={PALETTE.white}
      borderColor={PALETTE.boat}
      style={{
        width: 880,
        textAlign: "center",
        transform: `scale(${s}) rotate(${wobble}deg)`,
      }}
    >
      <div
        style={{
          display: "inline-block",
          backgroundColor: PALETTE.boat,
          color: PALETTE.white,
          fontFamily: HEADING_FONT,
          fontSize: 88,
          fontWeight: 800,
          padding: "14px 44px",
          borderRadius: 20,
          border: `4px solid ${PALETTE.ink}`,
          transform: "rotate(-3deg)",
        }}
      >
        IPO DELAYED!
      </div>
      <div
        style={{
          fontFamily: BODY_FONT,
          fontSize: 46,
          fontWeight: 700,
          color: PALETTE.ink,
          marginTop: 22,
        }}
      >
        Dono ne launch kyun taal diya?
      </div>
    </ChamferCard>
  );
};

// 5. 8,010 Crore Counter Tower
export const CroreCounterTower: React.FC<{ triggerFrame: number }> = ({
  triggerFrame,
}) => {
  const { visible, s } = usePopIn(triggerFrame);
  if (!visible) return null;

  return (
    <ChamferCard
      bg={PALETTE.zeptoSoft}
      borderColor={PALETTE.ink}
      style={{
        width: 920,
        transform: `scale(${s})`,
      }}
    >
      <div
        style={{
          fontFamily: BODY_FONT,
          fontSize: 40,
          fontWeight: 800,
          color: PALETTE.zepto,
        }}
      >
        ZEPTO FRESH ISSUE SIZE
      </div>
      <div style={{ marginTop: 12 }}>
        <AnimatedCounter
          from={0}
          to={8010}
          startFrame={triggerFrame}
          durationFrames={42}
          prefix="₹"
          suffix=" Cr"
          color={PALETTE.ink}
          fontSize={124}
        />
      </div>
      <div
        style={{
          marginTop: 20,
          height: 22,
          borderRadius: 12,
          backgroundColor: `${PALETTE.zepto}30`,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${Math.min(100, s * 100)}%`,
            height: "100%",
            backgroundColor: PALETTE.zepto,
          }}
        />
      </div>
    </ChamferCard>
  );
};

// 6. SEBI Approval Stamp Slam
export const ApprovalStampSlam: React.FC<{ triggerFrame: number }> = ({
  triggerFrame,
}) => {
  const { visible, s } = usePopIn(triggerFrame);
  if (!visible) return null;

  return (
    <ChamferCard
      bg={PALETTE.sebiSoft}
      borderColor={PALETTE.sebi}
      style={{
        width: 880,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        transform: `scale(${s})`,
      }}
    >
      <div>
        <div
          style={{
            fontFamily: HEADING_FONT,
            fontSize: 64,
            fontWeight: 800,
            color: PALETTE.sebi,
          }}
        >
          SEBI
        </div>
        <div
          style={{
            fontFamily: BODY_FONT,
            fontSize: 44,
            fontWeight: 700,
            color: PALETTE.ink,
          }}
        >
          Green Signal Mil Chuka!
        </div>
      </div>
      <div
        style={{
          border: `6px solid ${PALETTE.sebi}`,
          borderRadius: 20,
          padding: "16px 28px",
          fontFamily: HEADING_FONT,
          fontSize: 54,
          fontWeight: 800,
          color: PALETTE.sebi,
          transform: "rotate(-8deg)",
        }}
      >
        APPROVED
      </div>
    </ChamferCard>
  );
};

// 7. Timeline Shift 2027
export const TimelineShift2027: React.FC<{ triggerFrame: number }> = ({
  triggerFrame,
}) => {
  const frame = useCurrentFrame();
  const { visible, s } = usePopIn(triggerFrame);
  if (!visible) return null;
  const arrowX = Math.sin(frame * 0.15) * 10;

  return (
    <ChamferCard
      bg={PALETTE.white}
      borderColor={PALETTE.ink}
      style={{
        width: 920,
        transform: `scale(${s})`,
      }}
    >
      <div
        style={{
          fontFamily: BODY_FONT,
          fontSize: 38,
          fontWeight: 800,
          color: PALETTE.zepto,
          marginBottom: 16,
        }}
      >
        PRE-IPO FUNDING UTHA KAR
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            fontFamily: HEADING_FONT,
            fontSize: 76,
            fontWeight: 800,
            color: PALETTE.inkMuted,
            textDecoration: "line-through",
          }}
        >
          NOW
        </div>
        <div
          style={{
            fontFamily: HEADING_FONT,
            fontSize: 76,
            fontWeight: 800,
            color: PALETTE.accent,
            transform: `translateX(${arrowX}px)`,
          }}
        >
          ───▶
        </div>
        <div
          style={{
            fontFamily: HEADING_FONT,
            fontSize: 110,
            fontWeight: 800,
            color: PALETTE.zepto,
            backgroundColor: PALETTE.zeptoSoft,
            padding: "8px 28px",
            borderRadius: 20,
            border: `4px solid ${PALETTE.zepto}`,
          }}
        >
          2027
        </div>
      </div>
    </ChamferCard>
  );
};

// 8. Valuation Needle Meter (boAt)
export const ValuationNeedleMeter: React.FC<{ triggerFrame: number }> = ({
  triggerFrame,
}) => {
  const frame = useCurrentFrame();
  const { visible, s } = usePopIn(triggerFrame);
  if (!visible) return null;
  const needleDeg = interpolate(s, [0, 1], [-80, -35]) + Math.sin(frame * 0.2) * 4;

  return (
    <ChamferCard
      bg={PALETTE.boatSoft}
      borderColor={PALETTE.boat}
      style={{
        width: 920,
        textAlign: "center",
        transform: `scale(${s})`,
      }}
    >
      <div
        style={{
          fontFamily: BODY_FONT,
          fontSize: 40,
          fontWeight: 800,
          color: PALETTE.boat,
        }}
      >
        boAt: CONSUMER HARDWARE MARKET
      </div>
      <svg width="360" height="190" viewBox="0 0 360 190" style={{ marginTop: 10 }}>
        <path
          d="M 40 170 A 140 140 0 0 1 320 170"
          fill="none"
          stroke="#E4E4E7"
          strokeWidth="28"
          strokeLinecap="round"
        />
        <path
          d="M 40 170 A 140 140 0 0 1 130 48"
          fill="none"
          stroke={PALETTE.boat}
          strokeWidth="28"
          strokeLinecap="round"
        />
        <g transform={`translate(180, 170) rotate(${needleDeg})`}>
          <line x1="0" y1="0" x2="0" y2="-115" stroke={PALETTE.ink} strokeWidth="10" strokeLinecap="round" />
          <circle cx="0" cy="0" r="16" fill={PALETTE.ink} />
        </g>
      </svg>
      <div
        style={{
          fontFamily: HEADING_FONT,
          fontSize: 58,
          fontWeight: 800,
          color: PALETTE.ink,
          marginTop: 8,
        }}
      >
        Sahi Valuation Nahi Mili!
      </div>
    </ChamferCard>
  );
};

// 9. Pause Freeze & Comparison Matrix
export const StartupComparisonMatrix: React.FC<{ triggerFrame: number }> = ({
  triggerFrame,
}) => {
  const { visible, s } = usePopIn(triggerFrame);
  if (!visible) return null;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 24,
        width: 940,
        transform: `scale(${s})`,
      }}
    >
      <ChamferCard bg={PALETTE.zeptoSoft} borderColor={PALETTE.zepto}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: HEADING_FONT, fontSize: 54, fontWeight: 800, color: PALETTE.zepto }}>
            Zepto
          </span>
          <span style={{ fontFamily: BODY_FONT, fontSize: 40, fontWeight: 800, color: PALETTE.ink }}>
            Pre-IPO Cash → 2027
          </span>
        </div>
      </ChamferCard>
      <ChamferCard bg={PALETTE.boatSoft} borderColor={PALETTE.boat}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: HEADING_FONT, fontSize: 54, fontWeight: 800, color: PALETTE.boat }}>
            boAt
          </span>
          <span style={{ fontFamily: BODY_FONT, fontSize: 40, fontWeight: 800, color: PALETTE.ink }}>
            Valuation Hold → Wait
          </span>
        </div>
      </ChamferCard>
    </div>
  );
};

// 10. Follow & Save CTA + Disclaimer
export const FollowCursorCta: React.FC<{ triggerFrame: number }> = ({
  triggerFrame,
}) => {
  const frame = useCurrentFrame();
  const { visible, s } = usePopIn(triggerFrame);
  if (!visible) return null;
  const pulse = 1 + Math.sin(frame * 0.2) * 0.05;

  return (
    <div style={{ textAlign: "center", transform: `scale(${s})` }}>
      <div
        style={{
          display: "inline-block",
          backgroundColor: PALETTE.accent,
          color: PALETTE.white,
          fontFamily: HEADING_FONT,
          fontSize: 64,
          fontWeight: 800,
          padding: "26px 58px",
          borderRadius: 999,
          border: `5px solid ${PALETTE.ink}`,
          boxShadow: `10px 10px 0px ${PALETTE.ink}`,
          transform: `scale(${pulse})`,
        }}
      >
        FOLLOW @techwith.genz
      </div>
      <div
        style={{
          fontFamily: BODY_FONT,
          fontSize: 38,
          fontWeight: 700,
          color: PALETTE.inkMuted,
          marginTop: 28,
        }}
      >
        Educational only. Not SEBI-registered investment advice.
      </div>
    </div>
  );
};
