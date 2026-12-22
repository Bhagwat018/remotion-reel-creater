import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { flip } from "@remotion/transitions/flip";
import { clockWipe } from "@remotion/transitions/clock-wipe";
import timelineData from "../../../reel-work/mehta-hitech-ipo/timeline.json";
import { BackgroundCanvas } from "./components/BackgroundCanvas";
import { AudioReactiveRing } from "./components/AudioReactiveRing";
import { WordSyncedCaptions, WordItem } from "./components/WordSyncedCaptions";
import {
  MehtaWordmarkHero,
  RevenueUpArrow,
  HookQuestionTag,
  ProfitDropMeter,
  QuestionPulseRing,
  RedAlertRibbon,
  IpoCalendarFlip,
  IssueSizeVault,
  LiveOpenBadge,
  SharePriceTag240,
  PriceBandSlider,
  RupeeCoinStack,
  MinLotCalculator,
  AhmedabadPinBadge,
  Lot60SharesChip,
} from "./components/ShotComponentsA";
import {
  LaserCutterSvg,
  CncGantryBadge,
  SparkParticleBurst,
  TwoYearTimelineBar,
  RevenueBase195Card,
  GrowthSparkline,
  RevenuePeak329Tower,
  MidpointFlashInvert,
  PivotArrowDown,
  ProfitCompareDualBar,
  Drop35PercentBadge,
  MarginShrinkGauge,
  ExpenseVsSavingsScale,
  AhaRevealBurst,
  FreshIssue100Badge,
} from "./components/ShotComponentsB";
import {
  NewFactoryBlueprint,
  ZeroOfsShield,
  CapexFlowArrow,
  DisclaimerShieldCard,
  FactOnlyStamp,
  EduBadgePill,
  SharePaperPlane,
  FriendTagBubble,
  ForwardPulseRing,
  KamaiVsMunafaPoll,
  VoteBarAnimated,
  QuestionMarkBounce,
  TechWithGenzFollowCard,
  AnimatedCursorClick,
  LoopBackArc,
} from "./components/ShotComponentsC";
import { PALETTE } from "./theme";

const words = timelineData as WordItem[];

export const MehtaHitechIpoReel: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgBase }}>
      <Audio src={staticFile("reels/mehta-hitech-ipo/voice.mp3")} />
      <BackgroundCanvas accent={PALETTE.indigo} />
      <AudioReactiveRing x={950} y={320} color={PALETTE.indigo} />

      <TransitionSeries>
        {/* Shot 1: 0 - 54 */}
        <TransitionSeries.Sequence durationInFrames={54}>
          <AbsoluteFill>
            <MehtaWordmarkHero triggerFrame={0} />
            <RevenueUpArrow triggerFrame={18} />
            <HookQuestionTag triggerFrame={34} />
          </AbsoluteFill>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />

        {/* Shot 2: 54 - 120 */}
        <TransitionSeries.Sequence durationInFrames={66}>
          <AbsoluteFill>
            <ProfitDropMeter triggerFrame={0} />
            <QuestionPulseRing triggerFrame={16} />
            <RedAlertRibbon triggerFrame={30} />
          </AbsoluteFill>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-left" })} timing={linearTiming({ durationInFrames: 6 })} />

        {/* Shot 3: 120 - 228 */}
        <TransitionSeries.Sequence durationInFrames={108}>
          <AbsoluteFill>
            <IpoCalendarFlip triggerFrame={0} />
            <IssueSizeVault triggerFrame={36} />
            <LiveOpenBadge triggerFrame={64} />
          </AbsoluteFill>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={flip()} timing={linearTiming({ durationInFrames: 6 })} />

        {/* Shot 4: 228 - 315 */}
        <TransitionSeries.Sequence durationInFrames={87}>
          <AbsoluteFill>
            <SharePriceTag240 triggerFrame={0} />
            <PriceBandSlider triggerFrame={22} />
            <RupeeCoinStack triggerFrame={44} />
          </AbsoluteFill>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={clockWipe({ width: 1080, height: 1920 })} timing={linearTiming({ durationInFrames: 6 })} />

        {/* Shot 5: 315 - 399 */}
        <TransitionSeries.Sequence durationInFrames={84}>
          <AbsoluteFill>
            <MinLotCalculator triggerFrame={0} />
            <AhmedabadPinBadge triggerFrame={30} />
            <Lot60SharesChip triggerFrame={50} />
          </AbsoluteFill>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />

        {/* Shot 6: 399 - 459 */}
        <TransitionSeries.Sequence durationInFrames={60}>
          <AbsoluteFill>
            <LaserCutterSvg triggerFrame={0} />
            <CncGantryBadge triggerFrame={18} />
            <SparkParticleBurst triggerFrame={32} />
          </AbsoluteFill>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />

        {/* Shot 7: 459 - 567 */}
        <TransitionSeries.Sequence durationInFrames={108}>
          <AbsoluteFill>
            <TwoYearTimelineBar triggerFrame={0} />
            <RevenueBase195Card triggerFrame={32} />
            <GrowthSparkline triggerFrame={60} />
          </AbsoluteFill>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={flip()} timing={linearTiming({ durationInFrames: 6 })} />

        {/* Shot 8 (Midpoint): 567 - 657 */}
        <TransitionSeries.Sequence durationInFrames={90}>
          <AbsoluteFill>
            <RevenuePeak329Tower triggerFrame={0} />
            <MidpointFlashInvert triggerFrame={32} />
            <PivotArrowDown triggerFrame={54} />
          </AbsoluteFill>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />

        {/* Shot 9: 657 - 768 */}
        <TransitionSeries.Sequence durationInFrames={111}>
          <AbsoluteFill>
            <ProfitCompareDualBar triggerFrame={0} />
            <Drop35PercentBadge triggerFrame={38} />
            <MarginShrinkGauge triggerFrame={64} />
          </AbsoluteFill>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-left" })} timing={linearTiming({ durationInFrames: 6 })} />

        {/* Shot 10 (AHA): 768 - 849 */}
        <TransitionSeries.Sequence durationInFrames={81}>
          <AbsoluteFill>
            <ExpenseVsSavingsScale triggerFrame={0} />
            <AhaRevealBurst triggerFrame={34} />
            <FreshIssue100Badge triggerFrame={50} />
          </AbsoluteFill>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={flip()} timing={linearTiming({ durationInFrames: 6 })} />

        {/* Shot 11: 849 - 912 */}
        <TransitionSeries.Sequence durationInFrames={63}>
          <AbsoluteFill>
            <NewFactoryBlueprint triggerFrame={0} />
            <ZeroOfsShield triggerFrame={18} />
            <CapexFlowArrow triggerFrame={34} />
          </AbsoluteFill>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-top" })} timing={linearTiming({ durationInFrames: 6 })} />

        {/* Shot 12: 912 - 975 */}
        <TransitionSeries.Sequence durationInFrames={63}>
          <AbsoluteFill>
            <DisclaimerShieldCard triggerFrame={0} />
            <FactOnlyStamp triggerFrame={18} />
            <EduBadgePill triggerFrame={32} />
          </AbsoluteFill>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />

        {/* Shot 13: 975 - 1050 */}
        <TransitionSeries.Sequence durationInFrames={75}>
          <AbsoluteFill>
            <SharePaperPlane triggerFrame={0} />
            <FriendTagBubble triggerFrame={24} />
            <ForwardPulseRing triggerFrame={42} />
          </AbsoluteFill>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-left" })} timing={linearTiming({ durationInFrames: 6 })} />

        {/* Shot 14: 1050 - 1116 */}
        <TransitionSeries.Sequence durationInFrames={66}>
          <AbsoluteFill>
            <KamaiVsMunafaPoll triggerFrame={0} />
            <VoteBarAnimated triggerFrame={18} />
            <QuestionMarkBounce triggerFrame={36} />
          </AbsoluteFill>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />

        {/* Shot 15: 1116 - 1284 (including transition overlap) */}
        <TransitionSeries.Sequence durationInFrames={168}>
          <AbsoluteFill>
            <TechWithGenzFollowCard triggerFrame={0} />
            <AnimatedCursorClick triggerFrame={22} />
            <LoopBackArc triggerFrame={42} />
          </AbsoluteFill>
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <Sequence from={0} durationInFrames={1200}>
        <WordSyncedCaptions words={words} />
      </Sequence>
    </AbsoluteFill>
  );
};
