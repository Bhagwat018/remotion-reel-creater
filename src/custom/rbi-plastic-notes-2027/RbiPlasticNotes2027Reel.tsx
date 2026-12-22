import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { flip } from "@remotion/transitions/flip";
import { clockWipe } from "@remotion/transitions/clock-wipe";
import { currencyCurtain } from "./motion";
import { AlabasterSecurityCanvas } from "./components/AlabasterSecurityCanvas";
import { TopCurrencyRail } from "./components/TopCurrencyRail";
import { HinglishKineticCaptions } from "./components/HinglishKineticCaptions";
import { DisclaimerSourceFooter } from "./components/DisclaimerSourceFooter";
import { BanknoteShotFrame } from "./components/BanknoteShotFrame";
import { HookPlasticNoteCard } from "./components/HookPlasticNoteCard";
import { PolymerWindowSpecLayer } from "./components/PolymerWindowSpecLayer";
import { MissingQuestionOrb } from "./components/MissingQuestionOrb";
import { HookStatusStrip } from "./components/HookStatusStrip";
import { Dec4CalendarLeaf } from "./components/Dec4CalendarLeaf";
import { RbiGovernorPodiumCard } from "./components/RbiGovernorPodiumCard";
import { PressBriefingWaveStrip } from "./components/PressBriefingWaveStrip";
import { RolloutTimelineRail } from "./components/RolloutTimelineRail";
import { PreparationGearBadge } from "./components/PreparationGearBadge";
import { April2027CalendarTile } from "./components/April2027CalendarTile";
import { Fy28WindowBanner } from "./components/Fy28WindowBanner";
import { TrialLabHeaderPill } from "./components/TrialLabHeaderPill";
import { Note200CroreCounter } from "./components/Note200CroreCounter";
import { Value3000CrSubStrip } from "./components/Value3000CrSubStrip";
import { PrintingPressRoller } from "./components/PrintingPressRoller";
import { FiftyFiftySplitBar } from "./components/FiftyFiftySplitBar";
import { TenRupeeNoteVector } from "./components/TenRupeeNoteVector";
import { TwentyRupeeNoteVector } from "./components/TwentyRupeeNoteVector";
import { EqualSharePill } from "./components/EqualSharePill";
import { SubstrateCompareHeader } from "./components/SubstrateCompareHeader";
import { Durability3XBarTower } from "./components/Durability3XBarTower";
import { BoppSpecTag } from "./components/BoppSpecTag";
import { LifespanShieldBadge } from "./components/LifespanShieldBadge";
import { PlainMeaningRibbon } from "./components/PlainMeaningRibbon";
import { WaterDropBounceShield } from "./components/WaterDropBounceShield";
import { TearProofSealBadge } from "./components/TearProofSealBadge";
import { MidpointRuleInvertBanner } from "./components/MidpointRuleInvertBanner";
import { ThreeAlertLadder } from "./components/ThreeAlertLadder";
import { ChecklistRadarRing } from "./components/ChecklistRadarRing";
import { RuleOneHeaderChip } from "./components/RuleOneHeaderChip";
import { PaperNoteVaultCard } from "./components/PaperNoteVaultCard";
import { ValidLegalTenderStamp } from "./components/ValidLegalTenderStamp";
import { FakeForwardChatBubble } from "./components/FakeForwardChatBubble";
import { NoExchangeLockBadge } from "./components/NoExchangeLockBadge";
import { RuleTwoHeatTag } from "./components/RuleTwoHeatTag";
import { HotIronHazardSvg } from "./components/HotIronHazardSvg";
import { KeepAwayZoneBar } from "./components/KeepAwayZoneBar";
import { ThermalMercuryGauge } from "./components/ThermalMercuryGauge";
import { PolymerShrinkDemoCard } from "./components/PolymerShrinkDemoCard";
import { ShrinkAlertCallout } from "./components/ShrinkAlertCallout";
import { RuleThreeSecurityPill } from "./components/RuleThreeSecurityPill";
import { CounterfeitScannerCard } from "./components/CounterfeitScannerCard";
import { CounterfeitAlertStamp } from "./components/CounterfeitAlertStamp";
import { RbiGuideShieldCard } from "./components/RbiGuideShieldCard";
import { ClearWindowFeatureLens } from "./components/ClearWindowFeatureLens";
import { VerifiedChecklistPill } from "./components/VerifiedChecklistPill";
import { AhaShareSunburstCard } from "./components/AhaShareSunburstCard";
import { FriendForwardChatMock } from "./components/FriendForwardChatMock";
import { PaperPlaneArcFlight } from "./components/PaperPlaneArcFlight";
import { EducationOnlyShield } from "./components/EducationOnlyShield";
import { FactCheckBadgeRow } from "./components/FactCheckBadgeRow";
import { PrimarySourcesLedger } from "./components/PrimarySourcesLedger";
import { OpinionPollHeader } from "./components/OpinionPollHeader";
import { PlasticVoteOptionCard } from "./components/PlasticVoteOptionCard";
import { PaperVoteOptionCard } from "./components/PaperVoteOptionCard";
import { SachJaaneinLoopBanner } from "./components/SachJaaneinLoopBanner";
import { FollowTechWithGenzButton } from "./components/FollowTechWithGenzButton";
import { TechWithGenzLockupCard } from "./components/TechWithGenzLockupCard";
import { AnimatedCursorPress } from "./components/AnimatedCursorPress";
import { LoopReturnRibbon } from "./components/LoopReturnRibbon";

const T = 6; // 6-frame transition overlap

export const RbiPlasticNotes2027Reel: React.FC = () => {
  return (
    <AbsoluteFill>
      <AlabasterSecurityCanvas />
      <Audio src={staticFile("reels/rbi-plastic-notes-2027/voice.mp3")} />

      <TransitionSeries>
        {/* Shot 1: f0..66 (66f) */}
        <TransitionSeries.Sequence durationInFrames={66 + T}>
          <BanknoteShotFrame durFrames={66} zoomFrom={1.0} zoomTo={1.06} panY={-8}>
            <HookPlasticNoteCard shotStart={0} triggerFrame={0} />
            <PolymerWindowSpecLayer shotStart={0} triggerFrame={16} />
            <MissingQuestionOrb shotStart={0} triggerFrame={46} />
            <HookStatusStrip shotStart={0} triggerFrame={55} />
          </BanknoteShotFrame>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={currencyCurtain()} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 2: f66..138 (72f) */}
        <TransitionSeries.Sequence durationInFrames={72 + T}>
          <BanknoteShotFrame durFrames={72} zoomFrom={1.01} zoomTo={1.06} panX={-8}>
            <Dec4CalendarLeaf shotStart={66} triggerFrame={66} />
            <RbiGovernorPodiumCard shotStart={66} triggerFrame={94} />
            <PressBriefingWaveStrip shotStart={66} triggerFrame={118} />
          </BanknoteShotFrame>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 3: f138..216 (78f) */}
        <TransitionSeries.Sequence durationInFrames={78 + T}>
          <BanknoteShotFrame durFrames={78} zoomFrom={1.0} zoomTo={1.05} panX={8}>
            <RolloutTimelineRail shotStart={138} triggerFrame={138} />
            <PreparationGearBadge shotStart={138} triggerFrame={151} />
            <April2027CalendarTile shotStart={138} triggerFrame={166} />
            <Fy28WindowBanner shotStart={138} triggerFrame={178} />
          </BanknoteShotFrame>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-left" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 4: f216..303 (87f) */}
        <TransitionSeries.Sequence durationInFrames={87 + T}>
          <BanknoteShotFrame durFrames={87} zoomFrom={1.0} zoomTo={1.06} panY={-10}>
            <TrialLabHeaderPill shotStart={216} triggerFrame={216} />
            <Note200CroreCounter shotStart={216} triggerFrame={235} />
            <Value3000CrSubStrip shotStart={216} triggerFrame={262} />
            <PrintingPressRoller shotStart={216} triggerFrame={280} />
          </BanknoteShotFrame>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={flip({ direction: "from-right" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 5: f303..381 (78f) */}
        <TransitionSeries.Sequence durationInFrames={78 + T}>
          <BanknoteShotFrame durFrames={78} zoomFrom={1.01} zoomTo={1.06} panY={-6}>
            <FiftyFiftySplitBar shotStart={303} triggerFrame={303} />
            <TenRupeeNoteVector shotStart={303} triggerFrame={310} />
            <TwentyRupeeNoteVector shotStart={303} triggerFrame={349} />
            <EqualSharePill shotStart={303} triggerFrame={364} />
          </BanknoteShotFrame>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={clockWipe({ width: 1080, height: 1920 })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 6: f381..456 (75f) */}
        <TransitionSeries.Sequence durationInFrames={75 + T}>
          <BanknoteShotFrame durFrames={75} zoomFrom={1.0} zoomTo={1.06} panY={-12}>
            <SubstrateCompareHeader shotStart={381} triggerFrame={381} />
            <BoppSpecTag shotStart={381} triggerFrame={385} />
            <Durability3XBarTower shotStart={381} triggerFrame={412} />
            <LifespanShieldBadge shotStart={381} triggerFrame={436} />
          </BanknoteShotFrame>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 7: f456..513 (57f) */}
        <TransitionSeries.Sequence durationInFrames={57 + T}>
          <BanknoteShotFrame durFrames={57} zoomFrom={1.0} zoomTo={1.06}>
            <PlainMeaningRibbon shotStart={456} triggerFrame={456} />
            <WaterDropBounceShield shotStart={456} triggerFrame={463} />
            <TearProofSealBadge shotStart={456} triggerFrame={484} />
          </BanknoteShotFrame>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 8 (Midpoint Interrupt): f513..570 (57f) */}
        <TransitionSeries.Sequence durationInFrames={57 + T}>
          <BanknoteShotFrame durFrames={57} zoomFrom={1.02} zoomTo={1.07}>
            <MidpointRuleInvertBanner shotStart={513} triggerFrame={513} />
            <ThreeAlertLadder shotStart={513} triggerFrame={517} />
            <ChecklistRadarRing shotStart={513} triggerFrame={550} />
          </BanknoteShotFrame>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={currencyCurtain()} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 9: f570..669 (99f) */}
        <TransitionSeries.Sequence durationInFrames={99 + T}>
          <BanknoteShotFrame durFrames={99} zoomFrom={1.0} zoomTo={1.05}>
            <RuleOneHeaderChip shotStart={570} triggerFrame={570} />
            <PaperNoteVaultCard shotStart={570} triggerFrame={589} />
            <ValidLegalTenderStamp shotStart={570} triggerFrame={607} />
            <FakeForwardChatBubble shotStart={570} triggerFrame={631} />
            <NoExchangeLockBadge shotStart={570} triggerFrame={655} />
          </BanknoteShotFrame>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={flip({ direction: "from-left" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 10: f669..726 (57f) */}
        <TransitionSeries.Sequence durationInFrames={57 + T}>
          <BanknoteShotFrame durFrames={57} zoomFrom={1.0} zoomTo={1.06} panX={-6}>
            <RuleTwoHeatTag shotStart={669} triggerFrame={669} />
            <HotIronHazardSvg shotStart={669} triggerFrame={685} />
            <KeepAwayZoneBar shotStart={669} triggerFrame={709} />
          </BanknoteShotFrame>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-left" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 11: f726..780 (54f) */}
        <TransitionSeries.Sequence durationInFrames={54 + T}>
          <BanknoteShotFrame durFrames={54} zoomFrom={1.0} zoomTo={1.06}>
            <ThermalMercuryGauge shotStart={726} triggerFrame={726} />
            <PolymerShrinkDemoCard shotStart={726} triggerFrame={745} />
            <ShrinkAlertCallout shotStart={726} triggerFrame={760} />
          </BanknoteShotFrame>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 12: f780..846 (66f) */}
        <TransitionSeries.Sequence durationInFrames={66 + T}>
          <BanknoteShotFrame durFrames={66} zoomFrom={1.0} zoomTo={1.06} panX={6}>
            <RuleThreeSecurityPill shotStart={780} triggerFrame={780} />
            <CounterfeitScannerCard shotStart={780} triggerFrame={799} />
            <CounterfeitAlertStamp shotStart={780} triggerFrame={826} />
          </BanknoteShotFrame>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 13: f846..921 (75f) */}
        <TransitionSeries.Sequence durationInFrames={75 + T}>
          <BanknoteShotFrame durFrames={75} zoomFrom={1.0} zoomTo={1.06}>
            <RbiGuideShieldCard shotStart={846} triggerFrame={846} />
            <ClearWindowFeatureLens shotStart={846} triggerFrame={868} />
            <VerifiedChecklistPill shotStart={846} triggerFrame={889} />
          </BanknoteShotFrame>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={clockWipe({ width: 1080, height: 1920 })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 14 (AHA Peak): f921..993 (72f) */}
        <TransitionSeries.Sequence durationInFrames={72 + T}>
          <BanknoteShotFrame durFrames={72} zoomFrom={1.02} zoomTo={1.07}>
            <AhaShareSunburstCard shotStart={921} triggerFrame={921} />
            <FriendForwardChatMock shotStart={921} triggerFrame={928} />
            <PaperPlaneArcFlight shotStart={921} triggerFrame={952} />
          </BanknoteShotFrame>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={currencyCurtain()} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 15: f993..1059 (66f) */}
        <TransitionSeries.Sequence durationInFrames={66 + T}>
          <BanknoteShotFrame durFrames={66} zoomFrom={1.0} zoomTo={1.05}>
            <EducationOnlyShield shotStart={993} triggerFrame={993} />
            <FactCheckBadgeRow shotStart={993} triggerFrame={1006} />
            <PrimarySourcesLedger shotStart={993} triggerFrame={1033} />
          </BanknoteShotFrame>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-left" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 16: f1059..1131 (72f) */}
        <TransitionSeries.Sequence durationInFrames={72 + T}>
          <BanknoteShotFrame durFrames={72} zoomFrom={1.0} zoomTo={1.05}>
            <OpinionPollHeader shotStart={1059} triggerFrame={1059} />
            <PlasticVoteOptionCard shotStart={1059} triggerFrame={1066} />
            <PaperVoteOptionCard shotStart={1059} triggerFrame={1108} />
          </BanknoteShotFrame>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={flip({ direction: "from-right" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 17: f1131..1185 (54f) */}
        <TransitionSeries.Sequence durationInFrames={54 + T}>
          <BanknoteShotFrame durFrames={54} zoomFrom={1.0} zoomTo={1.06}>
            <SachJaaneinLoopBanner shotStart={1131} triggerFrame={1131} />
            <FollowTechWithGenzButton shotStart={1131} triggerFrame={1165} />
          </BanknoteShotFrame>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: T })} />

        {/* Shot 18 (Final + Loop + Tail): f1185..1233 (48f) */}
        <TransitionSeries.Sequence durationInFrames={48}>
          <BanknoteShotFrame durFrames={48} zoomFrom={1.0} zoomTo={1.05}>
            <TechWithGenzLockupCard shotStart={1185} triggerFrame={1185} />
            <AnimatedCursorPress shotStart={1185} triggerFrame={1189} />
            <LoopReturnRibbon shotStart={1185} triggerFrame={1195} />
          </BanknoteShotFrame>
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <TopCurrencyRail />
      <HinglishKineticCaptions />
      <DisclaimerSourceFooter />
    </AbsoluteFill>
  );
};
