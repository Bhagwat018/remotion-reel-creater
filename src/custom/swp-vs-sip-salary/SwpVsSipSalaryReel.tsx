import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { flip } from "@remotion/transitions/flip";
import { clockWipe } from "@remotion/transitions/clock-wipe";
import { diagonalFold, irisReveal, ShotStage } from "./motion";
import { PALETTE, SAFE } from "./theme";
import { LedgerAtmosphereBg } from "./components/LedgerAtmosphereBg";
import { KineticCaptionStrip } from "./components/KineticCaptionStrip";

import { HookSalaryHeadline } from "./components/HookSalaryHeadline";
import { MutualFundVaultHero } from "./components/MutualFundVaultHero";
import { MonthlyCalendarStrip } from "./components/MonthlyCalendarStrip";
import { CuriosityQuestionTag } from "./components/CuriosityQuestionTag";

import { SipAccumulationBadge } from "./components/SipAccumulationBadge";
import { CoinStackJarVisual } from "./components/CoinStackJarVisual";
import { InflowPulseArrow } from "./components/InflowPulseArrow";

import { SwpIdentityEmblem } from "./components/SwpIdentityEmblem";
import { MonthlySalaryEnvelope } from "./components/MonthlySalaryEnvelope";
import { SipVsSwpBridgeCard } from "./components/SipVsSwpBridgeCard";

import { ExampleAssumptionSeal } from "./components/ExampleAssumptionSeal";
import { TenThousandSipCounter } from "./components/TenThousandSipCounter";
import { AutoDebitScheduleCard } from "./components/AutoDebitScheduleCard";

import { QuarterCenturyArc } from "./components/QuarterCenturyArc";
import { TimelineMilestoneBar } from "./components/TimelineMilestoneBar";
import { ConsistencyStreakChip } from "./components/ConsistencyStreakChip";

import { ThirtyLakhDepositStack } from "./components/ThirtyLakhDepositStack";
import { OutOfPocketLedgerCard } from "./components/OutOfPocketLedgerCard";

import { TwelvePercentNeedleGauge } from "./components/TwelvePercentNeedleGauge";
import { CompoundingCurveSweep } from "./components/CompoundingCurveSweep";
import { AssumedGrowthFootnote } from "./components/AssumedGrowthFootnote";

import { CorpusTowerComparison } from "./components/CorpusTowerComparison";
import { OnePointNineCrHeroCard } from "./components/OnePointNineCrHeroCard";
import { WealthGainRibbon } from "./components/WealthGainRibbon";

import { SwpPhaseSwitchBanner } from "./components/SwpPhaseSwitchBanner";
import { OneLakhSalaryFaucet } from "./components/OneLakhSalaryFaucet";
import { MonthlyOneLakhCreditPill } from "./components/MonthlyOneLakhCreditPill";

import { TwentyYearPayoutClock } from "./components/TwentyYearPayoutClock";
import { TwoPointFourCrWithdrawnCard } from "./components/TwoPointFourCrWithdrawnCard";
import { PrincipalRecoveredPill } from "./components/PrincipalRecoveredPill";

import { MidpointFlipBanner } from "./components/MidpointFlipBanner";
import { RemainingBalanceFlywheel } from "./components/RemainingBalanceFlywheel";
import { TenPercentGrowthDial } from "./components/TenPercentGrowthDial";

import { FivePointSixCrPayoffHero } from "./components/FivePointSixCrPayoffHero";
import { OutPlusLeftBalanceScale } from "./components/OutPlusLeftBalanceScale";
import { MathWhyItLastsChip } from "./components/MathWhyItLastsChip";

import { AhaTwoTruthsHeadline } from "./components/AhaTwoTruthsHeadline";
import { TruthOneInflationCard } from "./components/TruthOneInflationCard";
import { TruthTwoTaxCard } from "./components/TruthTwoTaxCard";

import { InflationErosionMeter } from "./components/InflationErosionMeter";
import { PurchasingPowerDrainBar } from "./components/PurchasingPowerDrainBar";

import { TwentyThreeThreeHundredHero } from "./components/TwentyThreeThreeHundredHero";
import { InflationStepUpNote } from "./components/InflationStepUpNote";

import { FifoUnitSliceDiagram } from "./components/FifoUnitSliceDiagram";
import { PrincipalExemptStamp } from "./components/PrincipalExemptStamp";

import { EquityTaxShieldHero } from "./components/EquityTaxShieldHero";
import { LtcgExemptionProgressBar } from "./components/LtcgExemptionProgressBar";
import { BudgetSec112AChip } from "./components/BudgetSec112AChip";

import { SharePaperPlaneHero } from "./components/SharePaperPlaneHero";
import { SipFriendPingBubble } from "./components/SipFriendPingBubble";

import { EducationalDisclaimerShield } from "./components/EducationalDisclaimerShield";
import { PrimarySourceCitationGrid } from "./components/PrimarySourceCitationGrid";

import { SipVsSwpDebatePoll } from "./components/SipVsSwpDebatePoll";
import { FollowTechWithGenzPill } from "./components/FollowTechWithGenzPill";
import { AnimatedTapCursor } from "./components/AnimatedTapCursor";
import { ClosingEducationalFooter } from "./components/ClosingEducationalFooter";

const T = 6;

export const SwpVsSipSalaryReel: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgBase }}>
      <LedgerAtmosphereBg tint={PALETTE.bgBase} accent={PALETTE.ultramarine} />
      <Audio src={staticFile("reels/swp-vs-sip-salary/voice.mp3")} />

      <TransitionSeries>
        {/* Shot 1: 0-80f */}
        <TransitionSeries.Sequence durationInFrames={80 + T}>
          <ShotStage durFrames={80 + T} zoomFrom={1.0} zoomTo={1.06}>
            <HookSalaryHeadline shotStart={0} triggerFrame={0} shotEndFrame={80} />
            <MutualFundVaultHero shotStart={0} triggerFrame={0} shotEndFrame={80} />
            <MonthlyCalendarStrip shotStart={0} triggerFrame={28} shotEndFrame={80} />
            <CuriosityQuestionTag shotStart={0} triggerFrame={36} shotEndFrame={80} />
          </ShotStage>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 2: 80-134f */}
        <TransitionSeries.Sequence durationInFrames={54 + T}>
          <ShotStage durFrames={54 + T} zoomFrom={1.0} zoomTo={1.05} panY={-8}>
            <SipAccumulationBadge shotStart={80} triggerFrame={80} shotEndFrame={134} />
            <CoinStackJarVisual shotStart={80} triggerFrame={87} shotEndFrame={134} />
            <InflowPulseArrow shotStart={80} triggerFrame={94} shotEndFrame={134} />
          </ShotStage>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 3: 134-209f */}
        <TransitionSeries.Sequence durationInFrames={75 + T}>
          <ShotStage durFrames={75 + T} zoomFrom={1.0} zoomTo={1.06} panX={-8}>
            <SwpIdentityEmblem shotStart={134} triggerFrame={134} shotEndFrame={209} />
            <MonthlySalaryEnvelope shotStart={134} triggerFrame={154} shotEndFrame={209} />
            <SipVsSwpBridgeCard shotStart={134} triggerFrame={168} shotEndFrame={209} />
          </ShotStage>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={diagonalFold()} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 4: 209-302f */}
        <TransitionSeries.Sequence durationInFrames={93 + T}>
          <ShotStage durFrames={93 + T} zoomFrom={1.0} zoomTo={1.05}>
            <ExampleAssumptionSeal shotStart={209} triggerFrame={209} shotEndFrame={302} />
            <TenThousandSipCounter shotStart={209} triggerFrame={244} shotEndFrame={302} />
            <AutoDebitScheduleCard shotStart={209} triggerFrame={259} shotEndFrame={302} />
          </ShotStage>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={flip({ direction: "from-left" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 5: 302-362f */}
        <TransitionSeries.Sequence durationInFrames={60 + T}>
          <ShotStage durFrames={60 + T} zoomFrom={1.0} zoomTo={1.06}>
            <QuarterCenturyArc shotStart={302} triggerFrame={302} shotEndFrame={362} />
            <TimelineMilestoneBar shotStart={302} triggerFrame={314} shotEndFrame={362} />
            <ConsistencyStreakChip shotStart={302} triggerFrame={322} shotEndFrame={362} />
          </ShotStage>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={clockWipe({ width: SAFE.width, height: SAFE.height })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 6: 362-407f */}
        <TransitionSeries.Sequence durationInFrames={45 + T}>
          <ShotStage durFrames={45 + T} zoomFrom={1.0} zoomTo={1.05} panY={-6}>
            <ThirtyLakhDepositStack shotStart={362} triggerFrame={362} shotEndFrame={407} />
            <OutOfPocketLedgerCard shotStart={362} triggerFrame={368} shotEndFrame={407} />
          </ShotStage>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={irisReveal()} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 7: 407-461f */}
        <TransitionSeries.Sequence durationInFrames={54 + T}>
          <ShotStage durFrames={54 + T} zoomFrom={1.0} zoomTo={1.06} panX={8}>
            <TwelvePercentNeedleGauge shotStart={407} triggerFrame={407} shotEndFrame={461} />
            <CompoundingCurveSweep shotStart={407} triggerFrame={411} shotEndFrame={461} />
            <AssumedGrowthFootnote shotStart={407} triggerFrame={421} shotEndFrame={461} />
          </ShotStage>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-left" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 8: 461-536f */}
        <TransitionSeries.Sequence durationInFrames={75 + T}>
          <ShotStage durFrames={75 + T} zoomFrom={1.0} zoomTo={1.07}>
            <CorpusTowerComparison shotStart={461} triggerFrame={461} shotEndFrame={536} />
            <OnePointNineCrHeroCard shotStart={461} triggerFrame={472} shotEndFrame={536} />
            <WealthGainRibbon shotStart={461} triggerFrame={495} shotEndFrame={536} />
          </ShotStage>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 9: 536-621f */}
        <TransitionSeries.Sequence durationInFrames={85 + T}>
          <ShotStage durFrames={85 + T} zoomFrom={1.05} zoomTo={1.0}>
            <SwpPhaseSwitchBanner shotStart={536} triggerFrame={536} shotEndFrame={621} />
            <OneLakhSalaryFaucet shotStart={536} triggerFrame={544} shotEndFrame={621} />
            <MonthlyOneLakhCreditPill shotStart={536} triggerFrame={580} shotEndFrame={621} />
          </ShotStage>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={flip({ direction: "from-right" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 10: 621-726f */}
        <TransitionSeries.Sequence durationInFrames={105 + T}>
          <ShotStage durFrames={105 + T} zoomFrom={1.0} zoomTo={1.06} panX={-8}>
            <TwentyYearPayoutClock shotStart={621} triggerFrame={621} shotEndFrame={726} />
            <TwoPointFourCrWithdrawnCard shotStart={621} triggerFrame={658} shotEndFrame={726} />
            <PrincipalRecoveredPill shotStart={621} triggerFrame={667} shotEndFrame={726} />
          </ShotStage>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={diagonalFold()} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 11: 726-806f (50% Midpoint Pattern Interrupt) */}
        <TransitionSeries.Sequence durationInFrames={80 + T}>
          <ShotStage durFrames={80 + T} zoomFrom={1.0} zoomTo={1.07}>
            <MidpointFlipBanner shotStart={726} triggerFrame={726} shotEndFrame={806} />
            <RemainingBalanceFlywheel shotStart={726} triggerFrame={736} shotEndFrame={806} />
            <TenPercentGrowthDial shotStart={726} triggerFrame={754} shotEndFrame={806} />
          </ShotStage>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={clockWipe({ width: SAFE.width, height: SAFE.height })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 12: 806-893f */}
        <TransitionSeries.Sequence durationInFrames={87 + T}>
          <ShotStage durFrames={87 + T} zoomFrom={1.0} zoomTo={1.06}>
            <FivePointSixCrPayoffHero shotStart={806} triggerFrame={806} shotEndFrame={893} />
            <OutPlusLeftBalanceScale shotStart={806} triggerFrame={817} shotEndFrame={893} />
            <MathWhyItLastsChip shotStart={806} triggerFrame={852} shotEndFrame={893} />
          </ShotStage>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={irisReveal()} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 13: 893-947f (AHA Loud Peak) */}
        <TransitionSeries.Sequence durationInFrames={54 + T}>
          <ShotStage durFrames={54 + T} zoomFrom={1.0} zoomTo={1.06}>
            <AhaTwoTruthsHeadline shotStart={893} triggerFrame={893} shotEndFrame={947} />
            <TruthOneInflationCard shotStart={893} triggerFrame={899} shotEndFrame={947} />
            <TruthTwoTaxCard shotStart={893} triggerFrame={906} shotEndFrame={947} />
          </ShotStage>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-top" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 14: 947-1001f */}
        <TransitionSeries.Sequence durationInFrames={54 + T}>
          <ShotStage durFrames={54 + T} zoomFrom={1.0} zoomTo={1.05} panY={8}>
            <InflationErosionMeter shotStart={947} triggerFrame={947} shotEndFrame={1001} />
            <PurchasingPowerDrainBar shotStart={947} triggerFrame={956} shotEndFrame={1001} />
          </ShotStage>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 15: 1001-1067f */}
        <TransitionSeries.Sequence durationInFrames={66 + T}>
          <ShotStage durFrames={66 + T} zoomFrom={1.0} zoomTo={1.06}>
            <TwentyThreeThreeHundredHero shotStart={1001} triggerFrame={1001} shotEndFrame={1067} />
            <InflationStepUpNote shotStart={1001} triggerFrame={1021} shotEndFrame={1067} />
          </ShotStage>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={flip({ direction: "from-left" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 16: 1067-1121f */}
        <TransitionSeries.Sequence durationInFrames={54 + T}>
          <ShotStage durFrames={54 + T} zoomFrom={1.0} zoomTo={1.05} panX={-6}>
            <FifoUnitSliceDiagram shotStart={1067} triggerFrame={1067} shotEndFrame={1121} />
            <PrincipalExemptStamp shotStart={1067} triggerFrame={1080} shotEndFrame={1121} />
          </ShotStage>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={diagonalFold()} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 17: 1121-1225f */}
        <TransitionSeries.Sequence durationInFrames={104 + T}>
          <ShotStage durFrames={104 + T} zoomFrom={1.0} zoomTo={1.06}>
            <EquityTaxShieldHero shotStart={1121} triggerFrame={1121} shotEndFrame={1225} />
            <LtcgExemptionProgressBar shotStart={1121} triggerFrame={1150} shotEndFrame={1225} />
            <BudgetSec112AChip shotStart={1121} triggerFrame={1184} shotEndFrame={1225} />
          </ShotStage>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-left" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 18: 1225-1280f */}
        <TransitionSeries.Sequence durationInFrames={55 + T}>
          <ShotStage durFrames={55 + T} zoomFrom={1.0} zoomTo={1.06} panX={8}>
            <SharePaperPlaneHero shotStart={1225} triggerFrame={1225} shotEndFrame={1280} />
            <SipFriendPingBubble shotStart={1225} triggerFrame={1240} shotEndFrame={1280} />
          </ShotStage>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 19: 1280-1361f */}
        <TransitionSeries.Sequence durationInFrames={81 + T}>
          <ShotStage durFrames={81 + T} zoomFrom={1.05} zoomTo={1.0}>
            <EducationalDisclaimerShield shotStart={1280} triggerFrame={1280} shotEndFrame={1361} />
            <PrimarySourceCitationGrid shotStart={1280} triggerFrame={1312} shotEndFrame={1361} />
          </ShotStage>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={clockWipe({ width: SAFE.width, height: SAFE.height })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 20: 1361-1466f (no trailing T) */}
        <TransitionSeries.Sequence durationInFrames={105}>
          <ShotStage durFrames={105} zoomFrom={1.0} zoomTo={1.05}>
            <SipVsSwpDebatePoll shotStart={1361} triggerFrame={1361} shotEndFrame={1466} />
            <FollowTechWithGenzPill shotStart={1361} triggerFrame={1390} shotEndFrame={1466} />
            <AnimatedTapCursor shotStart={1361} triggerFrame={1414} shotEndFrame={1466} />
            <ClosingEducationalFooter shotStart={1361} triggerFrame={1421} shotEndFrame={1466} />
          </ShotStage>
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <KineticCaptionStrip />
    </AbsoluteFill>
  );
};
