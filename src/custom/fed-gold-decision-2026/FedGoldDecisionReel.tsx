import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { flip } from "@remotion/transitions/flip";
import { clockWipe } from "@remotion/transitions/clock-wipe";
import { radialIrisReveal, verticalCurtainReveal } from "./motion";
import { PorcelainBullionCanvas } from "./components/PorcelainBullionCanvas";
import { FedProgressHeader } from "./components/FedProgressHeader";
import { FedKineticCaptions } from "./components/FedKineticCaptions";
import { BullionCameraShell } from "./components/BullionCameraShell";
import { DisclaimerTailFooter } from "./components/DisclaimerTailFooter";

import { MidnightClock1230Hero } from "./components/MidnightClock1230Hero";
import { GoldBarShakeCard } from "./components/GoldBarShakeCard";
import { HookTensionTag } from "./components/HookTensionTag";
import { VolatilityAlertChip } from "./components/VolatilityAlertChip";

import { UsFlagPolicyRibbon } from "./components/UsFlagPolicyRibbon";
import { FedBuildingCrest } from "./components/FedBuildingCrest";
import { RateDialPanel } from "./components/RateDialPanel";

import { Ceiling3800Barrier } from "./components/Ceiling3800Barrier";
import { SpotGoldRangeMeter } from "./components/SpotGoldRangeMeter";
import { BullionPulseBadge } from "./components/BullionPulseBadge";
import { ResistanceArrowTag } from "./components/ResistanceArrowTag";

import { BeatOneHeaderTag } from "./components/BeatOneHeaderTag";
import { Inflation38Thermometer } from "./components/Inflation38Thermometer";
import { Target2PctBaseline } from "./components/Target2PctBaseline";
import { PriceHeatChip } from "./components/PriceHeatChip";

import { RateStepEscalator } from "./components/RateStepEscalator";
import { QuarterPoint25Hero } from "./components/QuarterPoint25Hero";
import { TargetRangeTag } from "./components/TargetRangeTag";
import { ReutersPollStrip } from "./components/ReutersPollStrip";

import { MatlabConsensusBanner } from "./components/MatlabConsensusBanner";
import { PricedInDonut95 } from "./components/PricedInDonut95";
import { MarketReadyNodes } from "./components/MarketReadyNodes";

import { BeatTwoPivotHero } from "./components/BeatTwoPivotHero";
import { SpotlightBeamCard } from "./components/SpotlightBeamCard";

import { PressTimeOneAmSeal } from "./components/PressTimeOneAmSeal";
import { KevinWarshPodiumCard } from "./components/KevinWarshPodiumCard";

import { MidpointInvertBanner } from "./components/MidpointInvertBanner";
import { OctCalendarPauseCard } from "./components/OctCalendarPauseCard";
import { GoldDrop1PctArrow } from "./components/GoldDrop1PctArrow";
import { ToneOverRateChip } from "./components/ToneOverRateChip";

import { BeatThreeRuleTag } from "./components/BeatThreeRuleTag";
import { RateUpArrowPillar } from "./components/RateUpArrowPillar";
import { DollarStrengthCoinTower } from "./components/DollarStrengthCoinTower";

import { ZeroInterestGoldCard } from "./components/ZeroInterestGoldCard";
import { PressureClampMeter } from "./components/PressureClampMeter";
import { CouponZeroBadge } from "./components/CouponZeroBadge";

import { AhaDotPlotSunburst } from "./components/AhaDotPlotSunburst";
import { Year2027PlanHero } from "./components/Year2027PlanHero";
import { DotPlotScatterCard } from "./components/DotPlotScatterCard";
import { ForwardPathPill } from "./components/ForwardPathPill";

import { HawkVsDoveHeader } from "./components/HawkVsDoveHeader";
import { SakhtPressureForkCard } from "./components/SakhtPressureForkCard";
import { NaramTeziForkCard } from "./components/NaramTeziForkCard";

import { ShareBullionPlaneCard } from "./components/ShareBullionPlaneCard";
import { FriendChatPingBubble } from "./components/FriendChatPingBubble";
import { ForwardTickerRibbon } from "./components/ForwardTickerRibbon";

import { EduShieldHeroCard } from "./components/EduShieldHeroCard";
import { NoAdviceStampSeal } from "./components/NoAdviceStampSeal";
import { PrimarySourcesBanner } from "./components/PrimarySourcesBanner";

import { PollChoiceArena } from "./components/PollChoiceArena";
import { CommentPromptBubble } from "./components/CommentPromptBubble";

import { TechWithGenzTerminal } from "./components/TechWithGenzTerminal";
import { CtaCursorTap } from "./components/CtaCursorTap";
import { LoopBack1230Ring } from "./components/LoopBack1230Ring";

const T = 6;

export const FedGoldDecisionReel: React.FC = () => {
  return (
    <AbsoluteFill>
      <PorcelainBullionCanvas />
      <Audio src={staticFile("reels/fed-gold-decision-2026/voice.mp3")} />

      <TransitionSeries>
        {/* Shot 1: 0..85 (85f) */}
        <TransitionSeries.Sequence durationInFrames={85 + T}>
          <BullionCameraShell duration={85 + T} zoomTo={1.045}>
            <MidnightClock1230Hero shotStart={0} triggerFrame={0} />
            <GoldBarShakeCard shotStart={0} triggerFrame={19} />
            <HookTensionTag shotStart={0} triggerFrame={35} />
            <VolatilityAlertChip shotStart={0} triggerFrame={40} />
          </BullionCameraShell>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={radialIrisReveal()} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 2: 85..148 (63f) */}
        <TransitionSeries.Sequence durationInFrames={63 + T}>
          <BullionCameraShell duration={63 + T} zoomTo={1.04}>
            <FedBuildingCrest shotStart={85} triggerFrame={85} />
            <UsFlagPolicyRibbon shotStart={85} triggerFrame={94} />
            <RateDialPanel shotStart={85} triggerFrame={103} />
          </BullionCameraShell>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 3: 148..228 (80f) */}
        <TransitionSeries.Sequence durationInFrames={80 + T}>
          <BullionCameraShell duration={80 + T} zoomTo={1.045}>
            <Ceiling3800Barrier shotStart={148} triggerFrame={148} />
            <SpotGoldRangeMeter shotStart={148} triggerFrame={169} />
            <BullionPulseBadge shotStart={148} triggerFrame={176} />
            <ResistanceArrowTag shotStart={148} triggerFrame={183} />
          </BullionCameraShell>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-left" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 4: 228..306 (78f) */}
        <TransitionSeries.Sequence durationInFrames={78 + T}>
          <BullionCameraShell duration={78 + T} zoomTo={1.04}>
            <BeatOneHeaderTag shotStart={228} triggerFrame={228} />
            <Inflation38Thermometer shotStart={228} triggerFrame={244} />
            <Target2PctBaseline shotStart={228} triggerFrame={259} />
            <PriceHeatChip shotStart={228} triggerFrame={261} />
          </BullionCameraShell>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={verticalCurtainReveal()} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 5: 306..396 (90f) */}
        <TransitionSeries.Sequence durationInFrames={90 + T}>
          <BullionCameraShell duration={90 + T} zoomTo={1.045}>
            <RateStepEscalator shotStart={306} triggerFrame={306} />
            <QuarterPoint25Hero shotStart={306} triggerFrame={322} />
            <TargetRangeTag shotStart={306} triggerFrame={332} />
            <ReutersPollStrip shotStart={306} triggerFrame={351} />
          </BullionCameraShell>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={flip()} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 6: 396..468 (72f) */}
        <TransitionSeries.Sequence durationInFrames={72 + T}>
          <BullionCameraShell duration={72 + T} zoomTo={1.04}>
            <MatlabConsensusBanner shotStart={396} triggerFrame={396} />
            <PricedInDonut95 shotStart={396} triggerFrame={409} />
            <MarketReadyNodes shotStart={396} triggerFrame={416} />
          </BullionCameraShell>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={clockWipe({ width: 1080, height: 1920 })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 7: 468..514 (46f) */}
        <TransitionSeries.Sequence durationInFrames={46 + T}>
          <BullionCameraShell duration={46 + T} zoomTo={1.05}>
            <BeatTwoPivotHero shotStart={468} triggerFrame={468} />
            <SpotlightBeamCard shotStart={468} triggerFrame={469} />
          </BullionCameraShell>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 8: 514..565 (51f) */}
        <TransitionSeries.Sequence durationInFrames={51 + T}>
          <BullionCameraShell duration={51 + T} zoomTo={1.04}>
            <PressTimeOneAmSeal shotStart={514} triggerFrame={514} />
            <KevinWarshPodiumCard shotStart={514} triggerFrame={520} />
          </BullionCameraShell>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={radialIrisReveal()} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 9: 565..648 (83f) - MIDPOINT INTERRUPT */}
        <TransitionSeries.Sequence durationInFrames={83 + T}>
          <BullionCameraShell duration={83 + T} zoomTo={1.045}>
            <MidpointInvertBanner shotStart={565} triggerFrame={565} />
            <OctCalendarPauseCard shotStart={565} triggerFrame={583} />
            <GoldDrop1PctArrow shotStart={565} triggerFrame={598} />
            <ToneOverRateChip shotStart={565} triggerFrame={603} />
          </BullionCameraShell>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 10: 648..732 (84f) */}
        <TransitionSeries.Sequence durationInFrames={84 + T}>
          <BullionCameraShell duration={84 + T} zoomTo={1.04}>
            <BeatThreeRuleTag shotStart={648} triggerFrame={648} />
            <RateUpArrowPillar shotStart={648} triggerFrame={670} />
            <DollarStrengthCoinTower shotStart={648} triggerFrame={687} />
          </BullionCameraShell>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={verticalCurtainReveal()} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 11: 732..804 (72f) */}
        <TransitionSeries.Sequence durationInFrames={72 + T}>
          <BullionCameraShell duration={72 + T} zoomTo={1.045}>
            <ZeroInterestGoldCard shotStart={732} triggerFrame={732} />
            <PressureClampMeter shotStart={732} triggerFrame={748} />
            <CouponZeroBadge shotStart={732} triggerFrame={759} />
          </BullionCameraShell>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-left" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 12: 804..888 (84f) - AHA REVEAL */}
        <TransitionSeries.Sequence durationInFrames={84 + T}>
          <BullionCameraShell duration={84 + T} zoomTo={1.055}>
            <AhaDotPlotSunburst shotStart={804} triggerFrame={804} />
            <Year2027PlanHero shotStart={804} triggerFrame={817} />
            <DotPlotScatterCard shotStart={804} triggerFrame={832} />
            <ForwardPathPill shotStart={804} triggerFrame={843} />
          </BullionCameraShell>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={flip()} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 13: 888..973 (85f) */}
        <TransitionSeries.Sequence durationInFrames={85 + T}>
          <BullionCameraShell duration={85 + T} zoomTo={1.04}>
            <HawkVsDoveHeader shotStart={888} triggerFrame={888} />
            <SakhtPressureForkCard shotStart={888} triggerFrame={898} />
            <NaramTeziForkCard shotStart={888} triggerFrame={928} />
          </BullionCameraShell>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={clockWipe({ width: 1080, height: 1920 })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 14: 973..1044 (71f) */}
        <TransitionSeries.Sequence durationInFrames={71 + T}>
          <BullionCameraShell duration={71 + T} zoomTo={1.04}>
            <ShareBullionPlaneCard shotStart={973} triggerFrame={973} />
            <FriendChatPingBubble shotStart={973} triggerFrame={988} />
            <ForwardTickerRibbon shotStart={973} triggerFrame={999} />
          </BullionCameraShell>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-left" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 15: 1044..1105 (61f) */}
        <TransitionSeries.Sequence durationInFrames={61 + T}>
          <BullionCameraShell duration={61 + T} zoomTo={1.035}>
            <EduShieldHeroCard shotStart={1044} triggerFrame={1044} />
            <NoAdviceStampSeal shotStart={1044} triggerFrame={1054} />
            <PrimarySourcesBanner shotStart={1044} triggerFrame={1060} />
          </BullionCameraShell>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-top" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 16: 1105..1158 (53f) */}
        <TransitionSeries.Sequence durationInFrames={53 + T}>
          <BullionCameraShell duration={53 + T} zoomTo={1.04}>
            <PollChoiceArena shotStart={1105} triggerFrame={1105} />
            <CommentPromptBubble shotStart={1105} triggerFrame={1112} />
          </BullionCameraShell>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={radialIrisReveal()} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 17: 1158..1239 (81f) */}
        <TransitionSeries.Sequence durationInFrames={81}>
          <BullionCameraShell duration={81} zoomTo={1.04}>
            <TechWithGenzTerminal shotStart={1158} triggerFrame={1158} />
            <CtaCursorTap shotStart={1158} triggerFrame={1174} />
            <LoopBack1230Ring shotStart={1158} triggerFrame={1183} />
          </BullionCameraShell>
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <FedProgressHeader />
      <FedKineticCaptions />
      <DisclaimerTailFooter />
    </AbsoluteFill>
  );
};
