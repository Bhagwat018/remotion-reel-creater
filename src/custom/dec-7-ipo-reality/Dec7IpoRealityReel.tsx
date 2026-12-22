import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { flip } from "@remotion/transitions/flip";
import { clockWipe } from "@remotion/transitions/clock-wipe";
import { cornerDiagonalWipe, splitGateCurtain } from "./motion";
import { PALETTE } from "./theme";

import { MarketTickerCanvas } from "./components/MarketTickerCanvas";
import { MarketAudioHud } from "./components/MarketAudioHud";
import { MarketWordCaptions } from "./components/MarketWordCaptions";
import { MarketShotCamera } from "./components/MarketShotCamera";

import { Hook218ZeroHero } from "./components/Hook218ZeroHero";
import { ZeroReturnCliffCard } from "./components/ZeroReturnCliffCard";
import { MysteryParadoxTag } from "./components/MysteryParadoxTag";

import { DecWeek1CalendarBar } from "./components/DecWeek1CalendarBar";
import { SevenIpoMosaicDeck } from "./components/SevenIpoMosaicDeck";
import { WeekTotalSevenPill } from "./components/WeekTotalSevenPill";

import { DivergentOutcomeBanner } from "./components/DivergentOutcomeBanner";
import { ThreeWaySplitChart } from "./components/ThreeWaySplitChart";
import { ScoreboardStatusChip } from "./components/ScoreboardStatusChip";

import { MatangiBrandBadge } from "./components/MatangiBrandBadge";
import { Demand218XSurgeMeter } from "./components/Demand218XSurgeMeter";
import { OversubscribedStamp } from "./components/OversubscribedStamp";

import { NseFlatlineCard } from "./components/NseFlatlineCard";
import { ZeroGainBadgeSlam } from "./components/ZeroGainBadgeSlam";
import { HypeGapWarningBar } from "./components/HypeGapWarningBar";

import { FoodlinkCateringCard } from "./components/FoodlinkCateringCard";
import { TinyHalfPercentBar } from "./components/TinyHalfPercentBar";
import { Dec3ListingTag } from "./components/Dec3ListingTag";

import { TodayDec9CalendarFlip } from "./components/TodayDec9CalendarFlip";
import { MonomarkPlantCard } from "./components/MonomarkPlantCard";
import { MarketOpenBellRing } from "./components/MarketOpenBellRing";

import { PureFreshIssueVault } from "./components/PureFreshIssueVault";
import { Monomark24SurgeTower } from "./components/Monomark24SurgeTower";
import { FreshWinnerRibbon } from "./components/FreshWinnerRibbon";

import { MidpointTwistBanner } from "./components/MidpointTwistBanner";
import { SwaraBabyCareCard } from "./components/SwaraBabyCareCard";
import { IssueSizeSlashMeter } from "./components/IssueSizeSlashMeter";

import { Undersubscribed070Gauge } from "./components/Undersubscribed070Gauge";
import { SwaraNearZeroCard } from "./components/SwaraNearZeroCard";
import { WeakDemandChip } from "./components/WeakDemandChip";

import { SmeSegmentHeader } from "./components/SmeSegmentHeader";
import { AjPackagingBoxCard } from "./components/AjPackagingBoxCard";
import { ElevenPercentPopMeter } from "./components/ElevenPercentPopMeter";

import { IntegrisMedtechCard } from "./components/IntegrisMedtechCard";
import { AllotmentTodayTracker } from "./components/AllotmentTodayTracker";
import { DebtOfsFootprintChip } from "./components/DebtOfsFootprintChip";

import { VishwasRefoilsCard } from "./components/VishwasRefoilsCard";
import { TomorrowDec10Countdown } from "./components/TomorrowDec10Countdown";
import { SmePlatformBadge } from "./components/SmePlatformBadge";

import { PayoffSunburstBanner } from "./components/PayoffSunburstBanner";
import { CrowdVsReturnScale } from "./components/CrowdVsReturnScale";
import { RuleInsightChip } from "./components/RuleInsightChip";

import { ValuationCeilingGauge } from "./components/ValuationCeilingGauge";
import { AhaMatangiLockCard } from "./components/AhaMatangiLockCard";
import { PausedGrowthStamp } from "./components/PausedGrowthStamp";

import { SharePaperJetCard } from "./components/SharePaperJetCard";
import { FriendAlertChatBubble } from "./components/FriendAlertChatBubble";
import { ForwardTagRibbon } from "./components/ForwardTagRibbon";

import { SebiSafeShieldCard } from "./components/SebiSafeShieldCard";
import { RhpExchangeSourceBar } from "./components/RhpExchangeSourceBar";
import { ResearchOwnBadge } from "./components/ResearchOwnBadge";

import { PollWinnerGridCard } from "./components/PollWinnerGridCard";
import { CommentPromptPill } from "./components/CommentPromptPill";
import { VotePulseArrow } from "./components/VotePulseArrow";

import { FollowTechWithGenzCard } from "./components/FollowTechWithGenzCard";
import { CtaTapCursor } from "./components/CtaTapCursor";
import { LoopBack218Ring } from "./components/LoopBack218Ring";
import { LastFrameComplianceStrip } from "./components/LastFrameComplianceStrip";

const T = 8;

const SHOTS = [
  { id: 1, start: 0, dur: 96, tint: PALETTE.bgSand, zoomFrom: 1.0, zoomTo: 1.06, panX: 0, panY: 0 },
  { id: 2, start: 96, dur: 84, tint: PALETTE.bgSkyTint, zoomFrom: 1.0, zoomTo: 1.05, panX: -12, panY: 0 },
  { id: 3, start: 180, dur: 45, tint: PALETTE.bgJadeTint, zoomFrom: 1.0, zoomTo: 1.05, panX: 0, panY: -8 },
  { id: 4, start: 225, dur: 63, tint: PALETTE.bgSkyTint, zoomFrom: 1.0, zoomTo: 1.06, panX: 10, panY: 0 },
  { id: 5, start: 288, dur: 48, tint: PALETTE.bgCoralTint, zoomFrom: 1.03, zoomTo: 1.0, panX: 0, panY: 6 },
  { id: 6, start: 336, dur: 69, tint: PALETTE.bgSand, zoomFrom: 1.0, zoomTo: 1.05, panX: 12, panY: 0 },
  { id: 7, start: 405, dur: 77, tint: PALETTE.bgJadeTint, zoomFrom: 1.0, zoomTo: 1.06, panX: -10, panY: 0 },
  { id: 8, start: 482, dur: 76, tint: PALETTE.bgJadeTint, zoomFrom: 1.0, zoomTo: 1.06, panX: 0, panY: -12 },
  { id: 9, start: 558, dur: 78, tint: PALETTE.bgCoralTint, zoomFrom: 1.04, zoomTo: 1.0, panX: 0, panY: 0 },
  { id: 10, start: 636, dur: 55, tint: PALETTE.bgSand, zoomFrom: 1.0, zoomTo: 1.05, panX: -10, panY: 0 },
  { id: 11, start: 691, dur: 89, tint: PALETTE.bgSkyTint, zoomFrom: 1.0, zoomTo: 1.05, panX: 10, panY: -6 },
  { id: 12, start: 780, dur: 54, tint: PALETTE.bgSkyTint, zoomFrom: 1.0, zoomTo: 1.05, panX: 8, panY: 0 },
  { id: 13, start: 834, dur: 51, tint: PALETTE.bgSand, zoomFrom: 1.0, zoomTo: 1.05, panX: -8, panY: 0 },
  { id: 14, start: 885, dur: 72, tint: PALETTE.bgCoralTint, zoomFrom: 1.0, zoomTo: 1.06, panX: 0, panY: -8 },
  { id: 15, start: 957, dur: 90, tint: PALETTE.bgCoralTint, zoomFrom: 1.0, zoomTo: 1.06, panX: 0, panY: 0 },
  { id: 16, start: 1047, dur: 84, tint: PALETTE.bgSkyTint, zoomFrom: 1.0, zoomTo: 1.05, panX: 10, panY: -6 },
  { id: 17, start: 1131, dur: 51, tint: PALETTE.bgBase, zoomFrom: 1.0, zoomTo: 1.04, panX: 0, panY: 0 },
  { id: 18, start: 1182, dur: 48, tint: PALETTE.bgJadeTint, zoomFrom: 1.0, zoomTo: 1.05, panX: 0, panY: -6 },
  { id: 19, start: 1230, dur: 97, tint: PALETTE.bgSkyTint, zoomFrom: 1.0, zoomTo: 1.05, panX: 0, panY: 0 },
];

const getTransition = (idx: number) => {
  const m = idx % 6;
  if (m === 0) return splitGateCurtain();
  if (m === 1) return slide({ direction: "from-right" });
  if (m === 2) return cornerDiagonalWipe();
  if (m === 3) return flip({ direction: "from-left" });
  if (m === 4) return wipe({ direction: "from-bottom" });
  return clockWipe({ width: 1080, height: 1920 });
};

const renderShotContent = (id: number, start: number) => {
  switch (id) {
    case 1:
      return (
        <>
          <Hook218ZeroHero shotStart={start} />
          <ZeroReturnCliffCard shotStart={start} />
          <MysteryParadoxTag shotStart={start} />
        </>
      );
    case 2:
      return (
        <>
          <DecWeek1CalendarBar shotStart={start} />
          <SevenIpoMosaicDeck shotStart={start} />
          <WeekTotalSevenPill shotStart={start} />
        </>
      );
    case 3:
      return (
        <>
          <DivergentOutcomeBanner shotStart={start} />
          <ThreeWaySplitChart shotStart={start} />
          <ScoreboardStatusChip shotStart={start} />
        </>
      );
    case 4:
      return (
        <>
          <MatangiBrandBadge shotStart={start} />
          <Demand218XSurgeMeter shotStart={start} />
          <OversubscribedStamp shotStart={start} />
        </>
      );
    case 5:
      return (
        <>
          <NseFlatlineCard shotStart={start} />
          <ZeroGainBadgeSlam shotStart={start} />
          <HypeGapWarningBar shotStart={start} />
        </>
      );
    case 6:
      return (
        <>
          <FoodlinkCateringCard shotStart={start} />
          <TinyHalfPercentBar shotStart={start} />
          <Dec3ListingTag shotStart={start} />
        </>
      );
    case 7:
      return (
        <>
          <TodayDec9CalendarFlip shotStart={start} />
          <MonomarkPlantCard shotStart={start} />
          <MarketOpenBellRing shotStart={start} />
        </>
      );
    case 8:
      return (
        <>
          <PureFreshIssueVault shotStart={start} />
          <Monomark24SurgeTower shotStart={start} />
          <FreshWinnerRibbon shotStart={start} />
        </>
      );
    case 9:
      return (
        <>
          <MidpointTwistBanner shotStart={start} />
          <SwaraBabyCareCard shotStart={start} />
          <IssueSizeSlashMeter shotStart={start} />
        </>
      );
    case 10:
      return (
        <>
          <Undersubscribed070Gauge shotStart={start} />
          <SwaraNearZeroCard shotStart={start} />
          <WeakDemandChip shotStart={start} />
        </>
      );
    case 11:
      return (
        <>
          <SmeSegmentHeader shotStart={start} />
          <AjPackagingBoxCard shotStart={start} />
          <ElevenPercentPopMeter shotStart={start} />
        </>
      );
    case 12:
      return (
        <>
          <IntegrisMedtechCard shotStart={start} />
          <AllotmentTodayTracker shotStart={start} />
          <DebtOfsFootprintChip shotStart={start} />
        </>
      );
    case 13:
      return (
        <>
          <VishwasRefoilsCard shotStart={start} />
          <TomorrowDec10Countdown shotStart={start} />
          <SmePlatformBadge shotStart={start} />
        </>
      );
    case 14:
      return (
        <>
          <PayoffSunburstBanner shotStart={start} />
          <CrowdVsReturnScale shotStart={start} />
          <RuleInsightChip shotStart={start} />
        </>
      );
    case 15:
      return (
        <>
          <ValuationCeilingGauge shotStart={start} />
          <AhaMatangiLockCard shotStart={start} />
          <PausedGrowthStamp shotStart={start} />
        </>
      );
    case 16:
      return (
        <>
          <SharePaperJetCard shotStart={start} />
          <FriendAlertChatBubble shotStart={start} />
          <ForwardTagRibbon shotStart={start} />
        </>
      );
    case 17:
      return (
        <>
          <SebiSafeShieldCard shotStart={start} />
          <RhpExchangeSourceBar shotStart={start} />
          <ResearchOwnBadge shotStart={start} />
        </>
      );
    case 18:
      return (
        <>
          <PollWinnerGridCard shotStart={start} />
          <CommentPromptPill shotStart={start} />
          <VotePulseArrow shotStart={start} />
        </>
      );
    case 19:
    default:
      return (
        <>
          <FollowTechWithGenzCard shotStart={start} />
          <CtaTapCursor shotStart={start} />
          <LoopBack218Ring shotStart={start} />
          <LastFrameComplianceStrip shotStart={start} />
        </>
      );
  }
};

export const Dec7IpoRealityReel: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgBase }}>
      <Audio src={staticFile("reels/dec-7-ipo-reality/voice.mp3")} />

      <TransitionSeries>
        {SHOTS.map((s, idx) => {
          const isLast = idx === SHOTS.length - 1;
          const seqDur = isLast ? s.dur : s.dur + T;
          return (
            <React.Fragment key={s.id}>
              <TransitionSeries.Sequence durationInFrames={seqDur}>
                <AbsoluteFill>
                  <MarketTickerCanvas tint={s.tint} />
                  <MarketShotCamera
                    durationFrames={seqDur}
                    zoomFrom={s.zoomFrom}
                    zoomTo={s.zoomTo}
                    panX={s.panX}
                    panY={s.panY}
                  >
                    {renderShotContent(s.id, s.start)}
                  </MarketShotCamera>
                </AbsoluteFill>
              </TransitionSeries.Sequence>
              {!isLast && (
                <TransitionSeries.Transition
                  presentation={getTransition(idx) as any}
                  timing={linearTiming({ durationInFrames: T })}
                />
              )}
            </React.Fragment>
          );
        })}
      </TransitionSeries>

      <MarketAudioHud />
      <MarketWordCaptions />
    </AbsoluteFill>
  );
};
