import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { flip } from "@remotion/transitions/flip";
import { clockWipe } from "@remotion/transitions/clock-wipe";

import { SunriseCanvasBackdrop } from "./components/SunriseCanvasBackdrop";
import { MorningAudioPulseRail } from "./components/MorningAudioPulseRail";
import { MorningWordCaptions } from "./components/MorningWordCaptions";
import { ShotCameraRig, cornerUnfold, sunriseLouvers } from "./components/SunriseTransitionDeck";

import { NineFifteenClockHero } from "./components/NineFifteenClockHero";
import { PreMarketBellBadge } from "./components/PreMarketBellBadge";
import { SmartDeskQuestionCard } from "./components/SmartDeskQuestionCard";
import { CuriosityEyeSpark } from "./components/CuriosityEyeSpark";

import { MorningWindowRibbon } from "./components/MorningWindowRibbon";
import { PreOpenTimelineStrip } from "./components/PreOpenTimelineStrip";
import { FifteenMinSweepGauge } from "./components/FifteenMinSweepGauge";

import { FourSignalsHubBadge } from "./components/FourSignalsHubBadge";
import { SignalQuadrantGrid } from "./components/SignalQuadrantGrid";
import { MoodRadarPulseChip } from "./components/MoodRadarPulseChip";

import { StepOneCuePill } from "./components/StepOneCuePill";
import { NasdaqTechTower } from "./components/NasdaqTechTower";
import { WallStreetBellChip } from "./components/WallStreetBellChip";
import { DowJonesBluechipTower } from "./components/DowJonesBluechipTower";

import { GlobalMoodCompass } from "./components/GlobalMoodCompass";
import { RiskOnOffSplitBar } from "./components/RiskOnOffSplitBar";
import { OvernightCueArrowChain } from "./components/OvernightCueArrowChain";

import { StepTwoCueBadge } from "./components/StepTwoCueBadge";
import { SgxLegacyStrikeCard } from "./components/SgxLegacyStrikeCard";
import { GiftCityBeaconTag } from "./components/GiftCityBeaconTag";
import { GiftNiftyHeroBadge } from "./components/GiftNiftyHeroBadge";

import { Year2023FlipCalendar } from "./components/Year2023FlipCalendar";
import { SingaporeToGujaratArc } from "./components/SingaporeToGujaratArc";
import { NseIxHubStamp } from "./components/NseIxHubStamp";

import { MidpointDawnInterruptBanner } from "./components/MidpointDawnInterruptBanner";
import { SixThirtySunriseDial } from "./components/SixThirtySunriseDial";
import { MorningCueWaveCard } from "./components/MorningCueWaveCard";

import { StepThreeVixPill } from "./components/StepThreeVixPill";
import { IndiaVixSpeedometer } from "./components/IndiaVixSpeedometer";

import { FearPulseWaveformCard } from "./components/FearPulseWaveformCard";
import { FearGaugeNeedleSpark } from "./components/FearGaugeNeedleSpark";
import { ThirtyDayWindowTag } from "./components/ThirtyDayWindowTag";

import { VixFifteenThresholdBar } from "./components/VixFifteenThresholdBar";
import { WideSwingVolatilityCard } from "./components/WideSwingVolatilityCard";
import { NoDirectionCompassSeal } from "./components/NoDirectionCompassSeal";

import { StepFourNsePill } from "./components/StepFourNsePill";
import { NineTenMatchClock } from "./components/NineTenMatchClock";
import { NseBrowserPortalCard } from "./components/NseBrowserPortalCard";

import { HeavyweightTrapCrossCard } from "./components/HeavyweightTrapCrossCard";
import { NiftyHeavyweightPills } from "./components/NiftyHeavyweightPills";
import { BreadthVsDivider } from "./components/BreadthVsDivider";
import { AdvancesDeclinesCounter } from "./components/AdvancesDeclinesCounter";

import { RallyPayoffSunburst } from "./components/RallyPayoffSunburst";
import { GreenBreadthMomentumTower } from "./components/GreenBreadthMomentumTower";
import { RealMoveVerifiedSeal } from "./components/RealMoveVerifiedSeal";
import { BreadthRatioMeter } from "./components/BreadthRatioMeter";

import { SharePlaneTrajectoryCard } from "./components/SharePlaneTrajectoryCard";
import { DostAhaPingCard } from "./components/DostAhaPingCard";
import { ForwardChecklistChip } from "./components/ForwardChecklistChip";

import { EducationalShieldBanner } from "./components/EducationalShieldBanner";
import { NoAdviceStampPill } from "./components/NoAdviceStampPill";
import { PrimarySourcesFooterCard } from "./components/PrimarySourcesFooterCard";

import { MorningPollPromptCard } from "./components/MorningPollPromptCard";
import { PollOptionsFourGrid } from "./components/PollOptionsFourGrid";
import { CommentVoteBadge } from "./components/CommentVoteBadge";

import { FollowTechWithGenzCta } from "./components/FollowTechWithGenzCta";
import { TapPointerCursor } from "./components/TapPointerCursor";
import { SeamlessNineFifteenLoopRing } from "./components/SeamlessNineFifteenLoopRing";
import { TailEducationalSourceBar } from "./components/TailEducationalSourceBar";

const T = 6;

export const PreMarketChecklist915Reel: React.FC = () => {
  return (
    <AbsoluteFill>
      <SunriseCanvasBackdrop />
      <Audio src={staticFile("reels/pre-market-checklist-915/voice.mp3")} />

      <TransitionSeries>
        {/* Shot 1: 0..102 (102f) */}
        <TransitionSeries.Sequence durationInFrames={102 + T}>
          <ShotCameraRig shotId={1} durationInFrames={102 + T}>
            <NineFifteenClockHero />
            <PreMarketBellBadge />
            <SmartDeskQuestionCard />
            <CuriosityEyeSpark />
          </ShotCameraRig>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 2: 102..174 (72f) */}
        <TransitionSeries.Sequence durationInFrames={72 + T}>
          <ShotCameraRig shotId={2} durationInFrames={72 + T}>
            <MorningWindowRibbon />
            <PreOpenTimelineStrip />
            <FifteenMinSweepGauge />
          </ShotCameraRig>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-left" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 3: 174..258 (84f) */}
        <TransitionSeries.Sequence durationInFrames={84 + T}>
          <ShotCameraRig shotId={3} durationInFrames={84 + T}>
            <FourSignalsHubBadge />
            <SignalQuadrantGrid />
            <MoodRadarPulseChip />
          </ShotCameraRig>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={cornerUnfold()} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 4: 258..334 (76f) */}
        <TransitionSeries.Sequence durationInFrames={76 + T}>
          <ShotCameraRig shotId={4} durationInFrames={76 + T}>
            <StepOneCuePill />
            <NasdaqTechTower />
            <WallStreetBellChip />
            <DowJonesBluechipTower />
          </ShotCameraRig>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={flip()} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 5: 334..394 (60f) */}
        <TransitionSeries.Sequence durationInFrames={60 + T}>
          <ShotCameraRig shotId={5} durationInFrames={60 + T}>
            <GlobalMoodCompass />
            <RiskOnOffSplitBar />
            <OvernightCueArrowChain />
          </ShotCameraRig>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={clockWipe({ width: 1080, height: 1920 })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 6: 394..478 (84f) */}
        <TransitionSeries.Sequence durationInFrames={84 + T}>
          <ShotCameraRig shotId={6} durationInFrames={84 + T}>
            <StepTwoCueBadge />
            <SgxLegacyStrikeCard />
            <GiftCityBeaconTag />
            <GiftNiftyHeroBadge />
          </ShotCameraRig>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 7: 478..541 (63f) */}
        <TransitionSeries.Sequence durationInFrames={63 + T}>
          <ShotCameraRig shotId={7} durationInFrames={63 + T}>
            <Year2023FlipCalendar />
            <SingaporeToGujaratArc />
            <NseIxHubStamp />
          </ShotCameraRig>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 8: 541..616 (75f) */}
        <TransitionSeries.Sequence durationInFrames={75 + T}>
          <ShotCameraRig shotId={8} durationInFrames={75 + T}>
            <MidpointDawnInterruptBanner />
            <SixThirtySunriseDial />
            <MorningCueWaveCard />
          </ShotCameraRig>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={sunriseLouvers()} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 9: 616..664 (48f) */}
        <TransitionSeries.Sequence durationInFrames={48 + T}>
          <ShotCameraRig shotId={9} durationInFrames={48 + T}>
            <StepThreeVixPill />
            <IndiaVixSpeedometer />
          </ShotCameraRig>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-left" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 10: 664..724 (60f) */}
        <TransitionSeries.Sequence durationInFrames={60 + T}>
          <ShotCameraRig shotId={10} durationInFrames={60 + T}>
            <FearPulseWaveformCard />
            <FearGaugeNeedleSpark />
            <ThirtyDayWindowTag />
          </ShotCameraRig>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={flip()} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 11: 724..808 (84f) */}
        <TransitionSeries.Sequence durationInFrames={84 + T}>
          <ShotCameraRig shotId={11} durationInFrames={84 + T}>
            <VixFifteenThresholdBar />
            <WideSwingVolatilityCard />
            <NoDirectionCompassSeal />
          </ShotCameraRig>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-top" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 12: 808..892 (84f) */}
        <TransitionSeries.Sequence durationInFrames={84 + T}>
          <ShotCameraRig shotId={12} durationInFrames={84 + T}>
            <StepFourNsePill />
            <NineTenMatchClock />
            <NseBrowserPortalCard />
          </ShotCameraRig>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={clockWipe({ width: 1080, height: 1920 })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 13: 892..973 (81f) */}
        <TransitionSeries.Sequence durationInFrames={81 + T}>
          <ShotCameraRig shotId={13} durationInFrames={81 + T}>
            <HeavyweightTrapCrossCard />
            <NiftyHeavyweightPills />
            <BreadthVsDivider />
            <AdvancesDeclinesCounter />
          </ShotCameraRig>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 14: 973..1048 (75f) */}
        <TransitionSeries.Sequence durationInFrames={75 + T}>
          <ShotCameraRig shotId={14} durationInFrames={75 + T}>
            <RallyPayoffSunburst />
            <GreenBreadthMomentumTower />
            <RealMoveVerifiedSeal />
            <BreadthRatioMeter />
          </ShotCameraRig>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={cornerUnfold()} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 15: 1048..1120 (72f) */}
        <TransitionSeries.Sequence durationInFrames={72 + T}>
          <ShotCameraRig shotId={15} durationInFrames={72 + T}>
            <SharePlaneTrajectoryCard />
            <DostAhaPingCard />
            <ForwardChecklistChip />
          </ShotCameraRig>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 16: 1120..1190 (70f) */}
        <TransitionSeries.Sequence durationInFrames={70 + T}>
          <ShotCameraRig shotId={16} durationInFrames={70 + T}>
            <EducationalShieldBanner />
            <NoAdviceStampPill />
            <PrimarySourcesFooterCard />
          </ShotCameraRig>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={sunriseLouvers()} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 17: 1190..1238 (48f) */}
        <TransitionSeries.Sequence durationInFrames={48 + T}>
          <ShotCameraRig shotId={17} durationInFrames={48 + T}>
            <MorningPollPromptCard />
            <PollOptionsFourGrid />
            <CommentVoteBadge />
          </ShotCameraRig>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-top" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 18: 1238..1316 (78f) */}
        <TransitionSeries.Sequence durationInFrames={78}>
          <ShotCameraRig shotId={18} durationInFrames={78}>
            <FollowTechWithGenzCta />
            <TapPointerCursor />
            <SeamlessNineFifteenLoopRing />
            <TailEducationalSourceBar />
          </ShotCameraRig>
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <MorningAudioPulseRail />
      <MorningWordCaptions />
    </AbsoluteFill>
  );
};
