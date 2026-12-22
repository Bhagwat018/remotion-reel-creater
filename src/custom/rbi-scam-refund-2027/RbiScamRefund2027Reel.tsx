import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { pushCut } from "@remotion/transitions/push-cut";
import { iris } from "@remotion/transitions/iris";
import { fade } from "@remotion/transitions/fade";
import { PALETTE, SAFE } from "./theme";
import { shieldHexShutter, skewParallaxCut, splitDoorReveal, vaultZoomSwap } from "./motion";
import { VaultShotMotion } from "./components/VaultShotMotion";
import { CyberProgressRail } from "./components/CyberProgressRail";
import { DmSansWordCaptions } from "./components/DmSansWordCaptions";
import { EndDisclaimerFooter } from "./components/EndDisclaimerFooter";

import { HookOtpHeadline } from "./components/HookOtpHeadline";
import { SelfShareBadge } from "./components/SelfShareBadge";
import { ScamOtpPhoneMock } from "./components/ScamOtpPhoneMock";
import { RefundQuestionOrb } from "./components/RefundQuestionOrb";
import { IndiaAnnualLossTag } from "./components/IndiaAnnualLossTag";
import { Crore22845Counter } from "./components/Crore22845Counter";
import { ScamDrainChart } from "./components/ScamDrainChart";
import { CyberAlertBanner } from "./components/CyberAlertBanner";
import { DateJan2027Flip } from "./components/DateJan2027Flip";
import { RbiSealEmblem } from "./components/RbiSealEmblem";
import { NayaRuleBanner } from "./components/NayaRuleBanner";
import { ShieldActivateGlow } from "./components/ShieldActivateGlow";
import { RuleOneHeaderPill } from "./components/RuleOneHeaderPill";
import { OtpTrapTile } from "./components/OtpTrapTile";
import { FakeLinkTile } from "./components/FakeLinkTile";
import { FaultCompareStrip } from "./components/FaultCompareStrip";
import { PlotTwistPill } from "./components/PlotTwistPill";
import { Percent85LiquidGauge } from "./components/Percent85LiquidGauge";
import { RecoveryExampleReceipt } from "./components/RecoveryExampleReceipt";
import { CatchLimitPill } from "./components/CatchLimitPill";
import { Cap25kRulerBar } from "./components/Cap25kRulerBar";
import { WhicheverLowerTag } from "./components/WhicheverLowerTag";
import { LossThresholdHeadline } from "./components/LossThresholdHeadline";
import { UpTo50kSafeZone } from "./components/UpTo50kSafeZone";
import { Above50kLockedZone } from "./components/Above50kLockedZone";
import { FiveDayCountdownTiles } from "./components/FiveDayCountdownTiles";
import { BankDeskAlertCard } from "./components/BankDeskAlertCard";
import { DeadlineClockStrip } from "./components/DeadlineClockStrip";
import { Helpline1930HeroCard } from "./components/Helpline1930HeroCard";
import { UrgentCallWaveRings } from "./components/UrgentCallWaveRings";
import { PortalActionTag } from "./components/PortalActionTag";
import { LifetimeOnceTicket } from "./components/LifetimeOnceTicket";
import { OneTimeStampSlam } from "./components/OneTimeStampSlam";
import { RuleOneSummaryChip } from "./components/RuleOneSummaryChip";
import { MidpointBankFlipBanner } from "./components/MidpointBankFlipBanner";
import { BankSystemFaultCard } from "./components/BankSystemFaultCard";
import { FullRefundTower100 } from "./components/FullRefundTower100";
import { LateReportPassBadge } from "./components/LateReportPassBadge";
import { RuleThreeHeaderPill } from "./components/RuleThreeHeaderPill";
import { PaymentAppNodeCard } from "./components/PaymentAppNodeCard";
import { NetworkGatewayNodeCard } from "./components/NetworkGatewayNodeCard";
import { FiveDayGateChip } from "./components/FiveDayGateChip";
import { GatewayFlowArrow } from "./components/GatewayFlowArrow";
import { HundredPercentVaultSeal } from "./components/HundredPercentVaultSeal";
import { AhaShieldSunburst } from "./components/AhaShieldSunburst";
import { SmallScamUmbrellaHero } from "./components/SmallScamUmbrellaHero";
import { ThreeScenarioMiniMatrix } from "./components/ThreeScenarioMiniMatrix";
import { SafeBachatBadge } from "./components/SafeBachatBadge";
import { ForwardPlaneLaunch } from "./components/ForwardPlaneLaunch";
import { CarelessFriendBubble } from "./components/CarelessFriendBubble";
import { ShareAlertActionPill } from "./components/ShareAlertActionPill";
import { EducationalShieldBox } from "./components/EducationalShieldBox";
import { PrimarySourceDocket } from "./components/PrimarySourceDocket";
import { NoAdviceVerifyChip } from "./components/NoAdviceVerifyChip";
import { RuleVerdictPrompt } from "./components/RuleVerdictPrompt";
import { PollVoteYesCard } from "./components/PollVoteYesCard";
import { PollVoteMoreCard } from "./components/PollVoteMoreCard";
import { FollowTechGenzBanner } from "./components/FollowTechGenzBanner";
import { CursorClickTap } from "./components/CursorClickTap";
import { LoopHookConnector } from "./components/LoopHookConnector";

const T = 8;

export const RbiScamRefund2027Reel: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgPorcelain }}>
      <Audio src={staticFile("reels/rbi-scam-refund-2027/voice.mp3")} />

      <TransitionSeries>
        {/* Shot 1: 0-84 (84f) */}
        <TransitionSeries.Sequence durationInFrames={84 + T}>
          <VaultShotMotion tint={PALETTE.bgPorcelain} accent={PALETTE.vermilion}>
            <HookOtpHeadline shotStart={0} triggerFrame={0} />
            <SelfShareBadge shotStart={0} triggerFrame={10} />
            <ScamOtpPhoneMock shotStart={0} triggerFrame={16} />
            <RefundQuestionOrb shotStart={0} triggerFrame={34} />
          </VaultShotMotion>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={pushCut() as any} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 2: 84-183 (99f) */}
        <TransitionSeries.Sequence durationInFrames={99 + T}>
          <VaultShotMotion tint={PALETTE.bgApricot} accent={PALETTE.vermilion} driftX={-12}>
            <IndiaAnnualLossTag shotStart={84} triggerFrame={84} />
            <Crore22845Counter shotStart={84} triggerFrame={103} />
            <ScamDrainChart shotStart={84} triggerFrame={97} />
            <CyberAlertBanner shotStart={84} triggerFrame={103} />
          </VaultShotMotion>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={iris({ width: SAFE.width, height: SAFE.height }) as any} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 3: 183-282 (99f) */}
        <TransitionSeries.Sequence durationInFrames={99 + T}>
          <VaultShotMotion tint={PALETTE.bgPeriwinkle} accent={PALETTE.cerulean}>
            <DateJan2027Flip shotStart={183} triggerFrame={183} />
            <RbiSealEmblem shotStart={183} triggerFrame={211} />
            <NayaRuleBanner shotStart={183} triggerFrame={211} />
            <ShieldActivateGlow shotStart={183} triggerFrame={232} />
          </VaultShotMotion>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={shieldHexShutter() as any} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 4: 282-363 (81f) */}
        <TransitionSeries.Sequence durationInFrames={81 + T}>
          <VaultShotMotion tint={PALETTE.bgPorcelain} accent={PALETTE.vermilion}>
            <RuleOneHeaderPill shotStart={282} triggerFrame={282} />
            <OtpTrapTile shotStart={282} triggerFrame={295} />
            <FakeLinkTile shotStart={282} triggerFrame={304} />
            <FaultCompareStrip shotStart={282} triggerFrame={319} />
          </VaultShotMotion>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={splitDoorReveal() as any} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 5: 363-438 (75f) */}
        <TransitionSeries.Sequence durationInFrames={75 + T}>
          <VaultShotMotion tint={PALETTE.bgMint} accent={PALETTE.jade} driftX={10}>
            <PlotTwistPill shotStart={363} triggerFrame={363} />
            <Percent85LiquidGauge shotStart={363} triggerFrame={376} />
            <RecoveryExampleReceipt shotStart={363} triggerFrame={383} />
          </VaultShotMotion>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={skewParallaxCut() as any} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 6: 438-504 (66f) */}
        <TransitionSeries.Sequence durationInFrames={66 + T}>
          <VaultShotMotion tint={PALETTE.bgApricot} accent={PALETTE.tangerine}>
            <CatchLimitPill shotStart={438} triggerFrame={438} />
            <Cap25kRulerBar shotStart={438} triggerFrame={454} />
            <WhicheverLowerTag shotStart={438} triggerFrame={463} />
          </VaultShotMotion>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={vaultZoomSwap() as any} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 7: 504-570 (66f) */}
        <TransitionSeries.Sequence durationInFrames={66 + T}>
          <VaultShotMotion tint={PALETTE.bgPorcelain} accent={PALETTE.cerulean}>
            <LossThresholdHeadline shotStart={504} triggerFrame={504} />
            <UpTo50kSafeZone shotStart={504} triggerFrame={511} />
            <Above50kLockedZone shotStart={504} triggerFrame={533} />
          </VaultShotMotion>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={pushCut() as any} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 8: 570-621 (51f) */}
        <TransitionSeries.Sequence durationInFrames={51 + T}>
          <VaultShotMotion tint={PALETTE.bgPeriwinkle} accent={PALETTE.cerulean}>
            <FiveDayCountdownTiles shotStart={570} triggerFrame={570} />
            <BankDeskAlertCard shotStart={570} triggerFrame={580} />
            <DeadlineClockStrip shotStart={570} triggerFrame={584} />
          </VaultShotMotion>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade() as any} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 9: 621-687 (66f) */}
        <TransitionSeries.Sequence durationInFrames={66 + T}>
          <VaultShotMotion tint={PALETTE.bgPorcelain} accent={PALETTE.vermilion} scaleEnd={1.07}>
            <Helpline1930HeroCard shotStart={621} triggerFrame={621} />
            <UrgentCallWaveRings shotStart={621} triggerFrame={640} />
            <PortalActionTag shotStart={621} triggerFrame={650} />
          </VaultShotMotion>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={iris({ width: SAFE.width, height: SAFE.height }) as any} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 10: 687-735 (48f) */}
        <TransitionSeries.Sequence durationInFrames={48 + T}>
          <VaultShotMotion tint={PALETTE.bgApricot} accent={PALETTE.tangerine}>
            <LifetimeOnceTicket shotStart={687} triggerFrame={687} />
            <OneTimeStampSlam shotStart={687} triggerFrame={691} />
            <RuleOneSummaryChip shotStart={687} triggerFrame={698} />
          </VaultShotMotion>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={shieldHexShutter() as any} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 11: 735-816 (81f) - MIDPOINT INTERRUPT */}
        <TransitionSeries.Sequence durationInFrames={81 + T}>
          <VaultShotMotion tint={PALETTE.bgMint} accent={PALETTE.jade}>
            <MidpointBankFlipBanner shotStart={735} triggerFrame={735} />
            <BankSystemFaultCard shotStart={735} triggerFrame={751} />
            <FullRefundTower100 shotStart={735} triggerFrame={772} />
            <LateReportPassBadge shotStart={735} triggerFrame={778} />
          </VaultShotMotion>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={splitDoorReveal() as any} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 12: 816-882 (66f) */}
        <TransitionSeries.Sequence durationInFrames={66 + T}>
          <VaultShotMotion tint={PALETTE.bgPeriwinkle} accent={PALETTE.cerulean} driftX={12}>
            <RuleThreeHeaderPill shotStart={816} triggerFrame={816} />
            <PaymentAppNodeCard shotStart={816} triggerFrame={832} />
            <NetworkGatewayNodeCard shotStart={816} triggerFrame={844} />
          </VaultShotMotion>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={skewParallaxCut() as any} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 13: 882-939 (57f) */}
        <TransitionSeries.Sequence durationInFrames={57 + T}>
          <VaultShotMotion tint={PALETTE.bgMint} accent={PALETTE.jade}>
            <FiveDayGateChip shotStart={882} triggerFrame={882} />
            <GatewayFlowArrow shotStart={882} triggerFrame={892} />
            <HundredPercentVaultSeal shotStart={882} triggerFrame={895} />
          </VaultShotMotion>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={vaultZoomSwap() as any} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 14: 939-1035 (96f) - AHA PAYOFF */}
        <TransitionSeries.Sequence durationInFrames={96 + T}>
          <VaultShotMotion tint={PALETTE.bgMint} accent={PALETTE.jade}>
            <AhaShieldSunburst shotStart={939} triggerFrame={939} />
            <SmallScamUmbrellaHero shotStart={939} triggerFrame={949} />
            <ThreeScenarioMiniMatrix shotStart={939} triggerFrame={982} />
            <SafeBachatBadge shotStart={939} triggerFrame={976} />
          </VaultShotMotion>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={pushCut() as any} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 15: 1035-1113 (78f) */}
        <TransitionSeries.Sequence durationInFrames={78 + T}>
          <VaultShotMotion tint={PALETTE.bgPeriwinkle} accent={PALETTE.cerulean}>
            <ForwardPlaneLaunch shotStart={1035} triggerFrame={1035} />
            <CarelessFriendBubble shotStart={1035} triggerFrame={1045} />
            <ShareAlertActionPill shotStart={1035} triggerFrame={1057} />
          </VaultShotMotion>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade() as any} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 16: 1113-1179 (66f) */}
        <TransitionSeries.Sequence durationInFrames={66 + T}>
          <VaultShotMotion tint={PALETTE.bgPorcelain} accent={PALETTE.cerulean} scaleEnd={1.03}>
            <EducationalShieldBox shotStart={1113} triggerFrame={1113} />
            <PrimarySourceDocket shotStart={1113} triggerFrame={1123} />
            <NoAdviceVerifyChip shotStart={1113} triggerFrame={1123} />
          </VaultShotMotion>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={iris({ width: SAFE.width, height: SAFE.height }) as any} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 17: 1179-1224 (45f) */}
        <TransitionSeries.Sequence durationInFrames={45 + T}>
          <VaultShotMotion tint={PALETTE.bgApricot} accent={PALETTE.tangerine}>
            <RuleVerdictPrompt shotStart={1179} triggerFrame={1179} />
            <PollVoteYesCard shotStart={1179} triggerFrame={1186} />
            <PollVoteMoreCard shotStart={1179} triggerFrame={1187} />
          </VaultShotMotion>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={shieldHexShutter() as any} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 18: 1224-1290 (66f) */}
        <TransitionSeries.Sequence durationInFrames={66}>
          <VaultShotMotion tint={PALETTE.bgPeriwinkle} accent={PALETTE.cerulean}>
            <FollowTechGenzBanner shotStart={1224} triggerFrame={1224} />
            <CursorClickTap shotStart={1224} triggerFrame={1228} />
            <LoopHookConnector shotStart={1224} triggerFrame={1234} />
          </VaultShotMotion>
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <CyberProgressRail totalFrames={1290} />
      <DmSansWordCaptions />
      <EndDisclaimerFooter />
    </AbsoluteFill>
  );
};
