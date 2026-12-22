import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { clockWipe } from "@remotion/transitions/clock-wipe";
import { flip } from "@remotion/transitions/flip";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { fade } from "@remotion/transitions/fade";
import { scaleSkewPop, venetianSplit } from "./motion";
import { GlacierLedgerBackground } from "./components/GlacierLedgerBackground";
import { KineticHinglishCaptions } from "./components/KineticHinglishCaptions";
import { DisclaimerSourceFooter } from "./components/DisclaimerSourceFooter";
import { ShotCameraFrame } from "./components/ShotCameraFrame";

import { HookQuestionBanner } from "./components/HookQuestionBanner";
import { ThreeIpoDeckTrio } from "./components/ThreeIpoDeckTrio";
import { RupeeRouteSplitMeter } from "./components/RupeeRouteSplitMeter";
import { MysteryVaultQuestionTag } from "./components/MysteryVaultQuestionTag";

import { RetailMythTopChip } from "./components/RetailMythTopChip";
import { CompanyGrowthRocketBar } from "./components/CompanyGrowthRocketBar";
import { ExpandExpectationCard } from "./components/ExpandExpectationCard";

import { AsliKagazHeaderTag } from "./components/AsliKagazHeaderTag";
import { RhpLensMagnifierCard } from "./components/RhpLensMagnifierCard";
import { KahaniAlagWarningSeal } from "./components/KahaniAlagWarningSeal";

import { IpoOneIndexBanner } from "./components/IpoOneIndexBanner";
import { FibeEntityLedgerCard } from "./components/FibeEntityLedgerCard";
import { Dec10CalendarTearTile } from "./components/Dec10CalendarTearTile";

import { Fresh750CroreOdometer } from "./components/Fresh750CroreOdometer";
import { LendingBridgeChannel } from "./components/LendingBridgeChannel";
import { CompanyWorkBadgeStrip } from "./components/CompanyWorkBadgeStrip";

import { FibeWarningStrip } from "./components/FibeWarningStrip";
import { Fibe47SlicePieGauge } from "./components/Fibe47SlicePieGauge";

import { PuraneMalikBanner } from "./components/PuraneMalikBanner";
import { OldOwnerExitBagCard } from "./components/OldOwnerExitBagCard";

import { IpoTwoIndexBanner } from "./components/IpoTwoIndexBanner";
import { OyoEntityHospitalityCard } from "./components/OyoEntityHospitalityCard";
import { Dec11CalendarPinTile } from "./components/Dec11CalendarPinTile";

import { FullFreshRing100 } from "./components/FullFreshRing100";
import { Odometer3350CroreCard } from "./components/Odometer3350CroreCard";
import { ZeroOldExitCheckChip } from "./components/ZeroOldExitCheckChip";
import { NayaPaisaFlowStrip } from "./components/NayaPaisaFlowStrip";

import { MidpointKarzFlashBanner } from "./components/MidpointKarzFlashBanner";
import { DebtGauge75Tower } from "./components/DebtGauge75Tower";
import { PuranaKarzChainCard } from "./components/PuranaKarzChainCard";
import { LoanPayoffSeal } from "./components/LoanPayoffSeal";

import { IpoThreeIndexBanner } from "./components/IpoThreeIndexBanner";
import { AtombergSmartFanCard } from "./components/AtombergSmartFanCard";
import { Dec11AtombergBadge } from "./components/Dec11AtombergBadge";

import { Atomberg68ExitHeader } from "./components/Atomberg68ExitHeader";
import { Scale68TugOfWar } from "./components/Scale68TugOfWar";
import { MalikShareOutflowBar } from "./components/MalikShareOutflowBar";

import { FreshBucketSplitHeader } from "./components/FreshBucketSplitHeader";
import { DebtSiphon90CrPipe } from "./components/DebtSiphon90CrPipe";
import { KarzClearedMeterTag } from "./components/KarzClearedMeterTag";

import { AhaPayoffSunburst } from "./components/AhaPayoffSunburst";
import { ThreeIpoSummaryMatrix } from "./components/ThreeIpoSummaryMatrix";
import { KarzAndMalikVerdictBar } from "./components/KarzAndMalikVerdictBar";
import { PercentShareCalloutChip } from "./components/PercentShareCalloutChip";

import { ShareAlertBanner } from "./components/ShareAlertBanner";
import { PaperPlaneForwardArc } from "./components/PaperPlaneForwardArc";
import { SirfNaamBlindSpotCard } from "./components/SirfNaamBlindSpotCard";

import { JankariOnlyShieldCard } from "./components/JankariOnlyShieldCard";
import { NoSalahCrossPill } from "./components/NoSalahCrossPill";
import { RhpSourceVerificationStrip } from "./components/RhpSourceVerificationStrip";

import { PollQuestionPromptBanner } from "./components/PollQuestionPromptBanner";
import { ThreeIpoPollArena } from "./components/ThreeIpoPollArena";
import { CommentNextPointerChip } from "./components/CommentNextPointerChip";

import { FollowTechWithGenzPill } from "./components/FollowTechWithGenzPill";
import { AnimatedTapCursorOrb } from "./components/AnimatedTapCursorOrb";
import { LoopBackArcCue } from "./components/LoopBackArcCue";

const T = 6;

export const ThreeBigIposReel: React.FC = () => {
  return (
    <AbsoluteFill>
      <GlacierLedgerBackground />
      <Audio src={staticFile("reels/three-big-ipos-dec-2026/voice.mp3")} />

      <TransitionSeries>
        {/* Shot 1: f0 - f92 (92f) */}
        <TransitionSeries.Sequence durationInFrames={92 + T}>
          <ShotCameraFrame durationFrames={92} zoomFrom={1.0} zoomTo={1.06}>
            <HookQuestionBanner shotStart={0} triggerFrame={0} />
            <ThreeIpoDeckTrio shotStart={0} triggerFrame={16} />
            <RupeeRouteSplitMeter shotStart={0} triggerFrame={28} />
            <MysteryVaultQuestionTag shotStart={0} triggerFrame={34} />
          </ShotCameraFrame>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={clockWipe({ width: 1080, height: 1920 })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 2: f92 - f160 (68f) */}
        <TransitionSeries.Sequence durationInFrames={68 + T}>
          <ShotCameraFrame durationFrames={68} zoomFrom={1.0} zoomTo={1.05} panX={-8}>
            <RetailMythTopChip shotStart={92} triggerFrame={94} />
            <CompanyGrowthRocketBar shotStart={92} triggerFrame={106} />
            <ExpandExpectationCard shotStart={92} triggerFrame={114} />
          </ShotCameraFrame>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={venetianSplit()} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 3: f160 - f234 (74f) */}
        <TransitionSeries.Sequence durationInFrames={74 + T}>
          <ShotCameraFrame durationFrames={74} zoomFrom={1.01} zoomTo={1.06} panX={8}>
            <AsliKagazHeaderTag shotStart={160} triggerFrame={160} />
            <RhpLensMagnifierCard shotStart={160} triggerFrame={166} />
            <KahaniAlagWarningSeal shotStart={160} triggerFrame={181} />
          </ShotCameraFrame>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-left" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 4: f234 - f304 (70f) */}
        <TransitionSeries.Sequence durationInFrames={70 + T}>
          <ShotCameraFrame durationFrames={70} zoomFrom={1.0} zoomTo={1.05}>
            <IpoOneIndexBanner shotStart={234} triggerFrame={234} />
            <FibeEntityLedgerCard shotStart={234} triggerFrame={244} />
            <Dec10CalendarTearTile shotStart={234} triggerFrame={259} />
          </ShotCameraFrame>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={flip({ direction: "from-right" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 5: f304 - f387 (83f) */}
        <TransitionSeries.Sequence durationInFrames={83 + T}>
          <ShotCameraFrame durationFrames={83} zoomFrom={1.0} zoomTo={1.05} panX={6}>
            <Fresh750CroreOdometer shotStart={304} triggerFrame={304} />
            <LendingBridgeChannel shotStart={304} triggerFrame={313} />
            <CompanyWorkBadgeStrip shotStart={304} triggerFrame={337} />
          </ShotCameraFrame>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 6: f387 - f437 (50f) */}
        <TransitionSeries.Sequence durationInFrames={50 + T}>
          <ShotCameraFrame durationFrames={50} zoomFrom={1.02} zoomTo={1.06}>
            <FibeWarningStrip shotStart={387} triggerFrame={387} />
            <Fibe47SlicePieGauge shotStart={387} triggerFrame={391} />
          </ShotCameraFrame>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={scaleSkewPop()} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 7: f437 - f489 (52f) */}
        <TransitionSeries.Sequence durationInFrames={52 + T}>
          <ShotCameraFrame durationFrames={52} zoomFrom={1.0} zoomTo={1.05} panX={-8}>
            <PuraneMalikBanner shotStart={437} triggerFrame={437} />
            <OldOwnerExitBagCard shotStart={437} triggerFrame={442} />
          </ShotCameraFrame>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 8: f489 - f562 (73f) */}
        <TransitionSeries.Sequence durationInFrames={73 + T}>
          <ShotCameraFrame durationFrames={73} zoomFrom={1.0} zoomTo={1.05}>
            <IpoTwoIndexBanner shotStart={489} triggerFrame={489} />
            <OyoEntityHospitalityCard shotStart={489} triggerFrame={502} />
            <Dec11CalendarPinTile shotStart={489} triggerFrame={514} />
          </ShotCameraFrame>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={flip({ direction: "from-left" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 9: f562 - f666 (104f) */}
        <TransitionSeries.Sequence durationInFrames={104 + T}>
          <ShotCameraFrame durationFrames={104} zoomFrom={1.0} zoomTo={1.06}>
            <FullFreshRing100 shotStart={562} triggerFrame={562} />
            <Odometer3350CroreCard shotStart={562} triggerFrame={580} />
            <ZeroOldExitCheckChip shotStart={562} triggerFrame={612} />
            <NayaPaisaFlowStrip shotStart={562} triggerFrame={620} />
          </ShotCameraFrame>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-top" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 10: f666 - f750 (84f) - MIDPOINT INTERRUPT */}
        <TransitionSeries.Sequence durationInFrames={84 + T}>
          <ShotCameraFrame durationFrames={84} zoomFrom={1.03} zoomTo={1.07}>
            <MidpointKarzFlashBanner shotStart={666} triggerFrame={666} />
            <DebtGauge75Tower shotStart={666} triggerFrame={670} />
            <PuranaKarzChainCard shotStart={666} triggerFrame={700} />
            <LoanPayoffSeal shotStart={666} triggerFrame={704} />
          </ShotCameraFrame>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={clockWipe({ width: 1080, height: 1920 })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 11: f750 - f821 (71f) */}
        <TransitionSeries.Sequence durationInFrames={71 + T}>
          <ShotCameraFrame durationFrames={71} zoomFrom={1.0} zoomTo={1.05}>
            <IpoThreeIndexBanner shotStart={750} triggerFrame={750} />
            <AtombergSmartFanCard shotStart={750} triggerFrame={763} />
            <Dec11AtombergBadge shotStart={750} triggerFrame={775} />
          </ShotCameraFrame>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={venetianSplit()} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 12: f821 - f905 (84f) */}
        <TransitionSeries.Sequence durationInFrames={84 + T}>
          <ShotCameraFrame durationFrames={84} zoomFrom={1.0} zoomTo={1.05} panX={8}>
            <Atomberg68ExitHeader shotStart={821} triggerFrame={821} />
            <Scale68TugOfWar shotStart={821} triggerFrame={832} />
            <MalikShareOutflowBar shotStart={821} triggerFrame={858} />
          </ShotCameraFrame>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-left" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 13: f905 - f995 (90f) */}
        <TransitionSeries.Sequence durationInFrames={90 + T}>
          <ShotCameraFrame durationFrames={90} zoomFrom={1.0} zoomTo={1.05}>
            <FreshBucketSplitHeader shotStart={905} triggerFrame={905} />
            <DebtSiphon90CrPipe shotStart={905} triggerFrame={934} />
            <KarzClearedMeterTag shotStart={905} triggerFrame={948} />
          </ShotCameraFrame>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 14: f995 - f1092 (97f) - AHA PAYOFF */}
        <TransitionSeries.Sequence durationInFrames={97 + T}>
          <ShotCameraFrame durationFrames={97} zoomFrom={1.01} zoomTo={1.07}>
            <AhaPayoffSunburst shotStart={995} triggerFrame={995} />
            <ThreeIpoSummaryMatrix shotStart={995} triggerFrame={1015} />
            <KarzAndMalikVerdictBar shotStart={995} triggerFrame={1039} />
            <PercentShareCalloutChip shotStart={995} triggerFrame={1045} />
          </ShotCameraFrame>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={scaleSkewPop()} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 15: f1092 - f1167 (75f) */}
        <TransitionSeries.Sequence durationInFrames={75 + T}>
          <ShotCameraFrame durationFrames={75} zoomFrom={1.0} zoomTo={1.05}>
            <ShareAlertBanner shotStart={1092} triggerFrame={1099} />
            <PaperPlaneForwardArc shotStart={1092} triggerFrame={1114} />
            <SirfNaamBlindSpotCard shotStart={1092} triggerFrame={1122} />
          </ShotCameraFrame>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 16: f1167 - f1227 (60f) */}
        <TransitionSeries.Sequence durationInFrames={60 + T}>
          <ShotCameraFrame durationFrames={60} zoomFrom={1.0} zoomTo={1.04}>
            <JankariOnlyShieldCard shotStart={1167} triggerFrame={1167} />
            <NoSalahCrossPill shotStart={1167} triggerFrame={1171} />
            <RhpSourceVerificationStrip shotStart={1167} triggerFrame={1180} />
          </ShotCameraFrame>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 17: f1227 - f1283 (56f) */}
        <TransitionSeries.Sequence durationInFrames={56 + T}>
          <ShotCameraFrame durationFrames={56} zoomFrom={1.0} zoomTo={1.04}>
            <PollQuestionPromptBanner shotStart={1227} triggerFrame={1227} />
            <ThreeIpoPollArena shotStart={1227} triggerFrame={1231} />
            <CommentNextPointerChip shotStart={1227} triggerFrame={1237} />
          </ShotCameraFrame>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-top" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 18: f1283 - f1338 (55f) */}
        <TransitionSeries.Sequence durationInFrames={55}>
          <ShotCameraFrame durationFrames={55} zoomFrom={1.0} zoomTo={1.04}>
            <FollowTechWithGenzPill shotStart={1283} triggerFrame={1283} />
            <AnimatedTapCursorOrb shotStart={1283} triggerFrame={1288} />
            <LoopBackArcCue shotStart={1283} triggerFrame={1293} />
          </ShotCameraFrame>
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <KineticHinglishCaptions />
      <DisclaimerSourceFooter />
    </AbsoluteFill>
  );
};
