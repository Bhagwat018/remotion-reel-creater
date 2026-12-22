import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { flip } from "@remotion/transitions/flip";
import { clockWipe } from "@remotion/transitions/clock-wipe";
import { HEADING_FONT, BODY_FONT, PALETTE, WordToken } from "./theme";
import {
  AudioReactiveStrip,
  BackgroundCanvas,
  ChamferCard,
  KineticCaption,
} from "./components/MotionPrimitives";
import {
  ApprovalStampSlam,
  BoatBrandClashCard,
  CalendarDelayRip,
  CroreCounterTower,
  FollowCursorCta,
  StartupComparisonMatrix,
  TimelineShift2027,
  TwoXRocketMultiplier,
  ValuationNeedleMeter,
  ZeptoBrandClashCard,
} from "./components/HeroComponents";
import timelineData from "../../../reel-work/zepto-vs-boat-ipo-delay/timeline.json";

const WORDS: WordToken[] = timelineData as WordToken[];

const ShotFrame: React.FC<{
  accent: string;
  headline: string;
  subline?: string;
  children: React.ReactNode;
}> = ({ accent, headline, subline, children }) => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, 90], [1.0, 1.06], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <BackgroundCanvas accent={accent} />
      <AbsoluteFill
        style={{
          padding: "100px 44px 220px 44px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "flex-start",
          transform: `scale(${zoom})`,
        }}
      >
        <div style={{ width: "100%", textAlign: "center", marginTop: 24 }}>
          <div
            style={{
              fontFamily: HEADING_FONT,
              fontWeight: 800,
              fontSize: 112,
              lineHeight: 0.98,
              color: PALETTE.ink,
              letterSpacing: "-0.02em",
            }}
          >
            {headline}
          </div>
          {subline && (
            <div
              style={{
                fontFamily: BODY_FONT,
                fontWeight: 700,
                fontSize: 44,
                color: accent,
                marginTop: 14,
              }}
            >
              {subline}
            </div>
          )}
        </div>
        <div
          style={{
            marginTop: 56,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 28,
            width: "100%",
          }}
        >
          {children}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const ZeptoVsBoatV2Reel: React.FC = () => {
  const T = 8; // 8-frame transition overlap

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgBase }}>
      <Audio src={staticFile("reels/zepto-vs-boat-ipo-delay/voice.mp3")} />

      <TransitionSeries>
        {/* Shot 1: 0 - 66 (66f) */}
        <TransitionSeries.Sequence durationInFrames={66 + T}>
          <ShotFrame
            accent={PALETTE.zepto}
            headline="ZEPTO vs boAt"
            subline="IPO LISTING DELAYED?"
          >
            <div style={{ display: "flex", gap: 24, justifyContent: "center" }}>
              <ZeptoBrandClashCard triggerFrame={1} />
              <BoatBrandClashCard triggerFrame={6} />
            </div>
          </ShotFrame>
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* Shot 2: 66 - 150 (84f) */}
        <TransitionSeries.Sequence durationInFrames={84 + T}>
          <ShotFrame
            accent={PALETTE.gold}
            headline="LISTING DAY 2X?"
            subline="Hype Charam Par Tha"
          >
            <TwoXRocketMultiplier triggerFrame={0} />
          </ShotFrame>
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-left" })}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* Shot 3: 150 - 216 (66f) */}
        <TransitionSeries.Sequence durationInFrames={66 + T}>
          <ShotFrame
            accent={PALETTE.boat}
            headline="LAUNCH KYUN?"
            subline="Dono Ne Taal Diya!"
          >
            <CalendarDelayRip triggerFrame={0} />
          </ShotFrame>
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={flip()}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* Shot 4: 216 - 267 (51f) */}
        <TransitionSeries.Sequence durationInFrames={51 + T}>
          <ShotFrame
            accent={PALETTE.zepto}
            headline="PEHLE ZEPTO"
            subline="Quick-Commerce Giant"
          >
            <ZeptoBrandClashCard triggerFrame={0} />
          </ShotFrame>
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={clockWipe({ width: 1080, height: 1920 })}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* Shot 5: 267 - 345 (78f) */}
        <TransitionSeries.Sequence durationInFrames={78 + T}>
          <ShotFrame
            accent={PALETTE.zepto}
            headline="₹8,010 CRORE"
            subline="Fresh Issue Size"
          >
            <CroreCounterTower triggerFrame={0} />
          </ShotFrame>
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* Shot 6: 345 - 429 (84f) */}
        <TransitionSeries.Sequence durationInFrames={84 + T}>
          <ShotFrame
            accent={PALETTE.sebi}
            headline="SEBI APPROVED"
            subline="Green Signal Mil Chuka"
          >
            <ApprovalStampSlam triggerFrame={0} />
          </ShotFrame>
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-top" })}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* Shot 7: 429 - 558 (129f) */}
        <TransitionSeries.Sequence durationInFrames={129 + T}>
          <ShotFrame
            accent={PALETTE.zepto}
            headline="SHIFT TO 2027"
            subline="Private Pre-IPO Funding"
          >
            <TimelineShift2027 triggerFrame={0} />
          </ShotFrame>
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={flip()}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* Shot 8: 558 - 633 (75f) */}
        <TransitionSeries.Sequence durationInFrames={75 + T}>
          <ShotFrame
            accent={PALETTE.boat}
            headline="WAHIN boAt"
            subline="Consumer Hardware Market"
          >
            <BoatBrandClashCard triggerFrame={0} />
          </ShotFrame>
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* Shot 9: 633 - 708 (75f) */}
        <TransitionSeries.Sequence durationInFrames={75 + T}>
          <ShotFrame
            accent={PALETTE.boat}
            headline="VALUATION GAP"
            subline="Sahi Price Nahi Mila"
          >
            <ValuationNeedleMeter triggerFrame={0} />
          </ShotFrame>
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={clockWipe({ width: 1080, height: 1920 })}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* Shot 10: 708 - 852 (144f) */}
        <TransitionSeries.Sequence durationInFrames={144 + T}>
          <ShotFrame
            accent={PALETTE.ink}
            headline="IPO ON HOLD"
            subline="Startups Jaldi Mein Nahi"
          >
            <StartupComparisonMatrix triggerFrame={0} />
          </ShotFrame>
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* Shot 11: 852 - 987 (135f) */}
        <TransitionSeries.Sequence durationInFrames={135}>
          <ShotFrame
            accent={PALETTE.accent}
            headline="SAVE & FOLLOW"
            subline="Smart Market Updates"
          >
            <ChamferCard bg={PALETTE.accentSoft} borderColor={PALETTE.accent}>
              <div
                style={{
                  fontFamily: HEADING_FONT,
                  fontSize: 58,
                  fontWeight: 800,
                  color: PALETTE.ink,
                  textAlign: "center",
                }}
              >
                Yeh Reel Save Karo!
              </div>
            </ChamferCard>
            <FollowCursorCta triggerFrame={30} />
          </ShotFrame>
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <AudioReactiveStrip />
      <KineticCaption words={WORDS} hideAfterFrame={925} />
    </AbsoluteFill>
  );
};
