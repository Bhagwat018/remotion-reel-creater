import React from "react";
import { Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import wordsData from "../../../public/reels/oyo-prism-ipo/words.json";
import { OyoWordCaptions, WordTimestamp } from "./OyoWordCaptions";

import { IvoryPaperCanvas } from "./IvoryPaperCanvas";
import { PastelOrbField } from "./PastelOrbField";
import { SubtleDotMatrix } from "./SubtleDotMatrix";
import { FloatingRoomKeyMotif } from "./FloatingRoomKeyMotif";
import { SoftGradientMesh } from "./SoftGradientMesh";

import { MintWipeTransition } from "./MintWipeTransition";
import { CircleIrisReveal } from "./CircleIrisReveal";
import { SlidePushFrame } from "./SlidePushFrame";
import { CardFlipEntrance } from "./CardFlipEntrance";

import { KineticHeadlineBurst } from "./KineticHeadlineBurst";
import { MarkerUnderlineText } from "./MarkerUnderlineText";
import { StickerTiltTag } from "./StickerTiltTag";
import { TickerMarqueeStrip } from "./TickerMarqueeStrip";
import { TypewriterSubhead } from "./TypewriterSubhead";
import { BouncingBadgeLetters } from "./BouncingBadgeLetters";

import { ProfitTurnaroundCounter } from "./ProfitTurnaroundCounter";
import { IssueSizeBarChart } from "./IssueSizeBarChart";
import { RevenueTrendLine } from "./RevenueTrendLine";
import { OfsZeroDonutChart } from "./OfsZeroDonutChart";
import { ApprovalProgressRing } from "./ApprovalProgressRing";
import { FastTrackProgressBar } from "./FastTrackProgressBar";
import { FiftyPercentCutBadge } from "./FiftyPercentCutBadge";
import { HospitalityRankList } from "./HospitalityRankList";
import { ValuationStatCard } from "./ValuationStatCard";

import { OldVsNewSplitScreen } from "./OldVsNewSplitScreen";
import { IssueHalvedSlider } from "./IssueHalvedSlider";
import { ProfitFlipCard } from "./ProfitFlipCard";
import { VsDividerBadge } from "./VsDividerBadge";
import { FreshVsOfsProsCons } from "./FreshVsOfsProsCons";
import { GrowthToggleCompare } from "./GrowthToggleCompare";

import { NumberedIpoStack } from "./NumberedIpoStack";
import { SebiChecklistTick } from "./SebiChecklistTick";
import { OyoTimelinePath } from "./OyoTimelinePath";
import { ListingRoadmapCard } from "./ListingRoadmapCard";
import { CapitalFlowArrows } from "./CapitalFlowArrows";
import { MetricsGridBuild } from "./MetricsGridBuild";
import { DrhpAccordionCard } from "./DrhpAccordionCard";
import { InvestorTabsBar } from "./InvestorTabsBar";

import { InvestorChatBubble } from "./InvestorChatBubble";
import { TypingDotsPill } from "./TypingDotsPill";
import { PhoneIpoMockup } from "./PhoneIpoMockup";
import { SebiNotificationPop } from "./SebiNotificationPop";
import { CommentPollCard } from "./CommentPollCard";
import { HeartBurstReaction } from "./HeartBurstReaction";

import { ZoomPunchAlert } from "./ZoomPunchAlert";
import { ConfettiCelebrate } from "./ConfettiCelebrate";
import { PriceTagCutPill } from "./PriceTagCutPill";
import { SebiVerifiedBadge } from "./SebiVerifiedBadge";

import { FollowGenZButton } from "./FollowGenZButton";
import { SaveSharePulseRing } from "./SaveSharePulseRing";
import { PointerHandCue } from "./PointerHandCue";

const sceneBox: React.CSSProperties = {
  width: "100%",
  height: "100%",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: 22,
  padding: "170px 56px 290px",
  boxSizing: "border-box",
};

export const OyoPrismReel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const words = (wordsData as { words?: WordTimestamp[] }).words || (wordsData as WordTimestamp[]);
  const showDisclaimer = frame >= durationInFrames - Math.round(1.5 * fps);

  return (
    <IvoryPaperCanvas>
      <PastelOrbField />
      <SubtleDotMatrix />
      <SoftGradientMesh />
      <FloatingRoomKeyMotif />

      <Audio src={staticFile("reels/oyo-prism-ipo/voice.mp3")} />

      {/* Beat 1: Hook (0.0s - 5.0s) */}
      <Sequence from={0} durationInFrames={Math.round(5.0 * fps)}>
        <MintWipeTransition>
          <div style={sceneBox}>
            <StickerTiltTag />
            <InvestorChatBubble />
            <TypingDotsPill />
            <KineticHeadlineBurst />
            <MarkerUnderlineText />
          </div>
        </MintWipeTransition>
      </Sequence>

      {/* Beat 2: Profit Turnaround (5.0s - 9.0s) */}
      <Sequence from={Math.round(5.0 * fps)} durationInFrames={Math.round(4.0 * fps)}>
        <Audio src={staticFile("sfx/pop.mp3")} volume={0.35} />
        <CircleIrisReveal>
          <div style={sceneBox}>
            <ProfitFlipCard />
            <ProfitTurnaroundCounter />
            <RevenueTrendLine />
            <HospitalityRankList />
            <ConfettiCelebrate />
          </div>
        </CircleIrisReveal>
      </Sequence>

      {/* Beat 3: PRISM SEBI Approval (9.0s - 14.0s) */}
      <Sequence from={Math.round(9.0 * fps)} durationInFrames={Math.round(5.0 * fps)}>
        <Audio src={staticFile("sfx/pop.mp3")} volume={0.35} />
        <SlidePushFrame>
          <div style={sceneBox}>
            <SebiNotificationPop />
            <PhoneIpoMockup />
            <ApprovalProgressRing />
            <SebiChecklistTick />
            <DrhpAccordionCard />
            <BouncingBadgeLetters />
            <TypewriterSubhead />
            <FastTrackProgressBar />
          </div>
        </SlidePushFrame>
      </Sequence>

      {/* Beat 4: Issue Size Halved (14.0s - 23.0s) */}
      <Sequence from={Math.round(14.0 * fps)} durationInFrames={Math.round(9.0 * fps)}>
        <Audio src={staticFile("sfx/pop.mp3")} volume={0.35} />
        <CardFlipEntrance>
          <div style={sceneBox}>
            <FiftyPercentCutBadge />
            <PriceTagCutPill />
            <IssueSizeBarChart />
            <OldVsNewSplitScreen />
            <VsDividerBadge />
            <IssueHalvedSlider />
            <MetricsGridBuild />
          </div>
        </CardFlipEntrance>
      </Sequence>

      {/* Beat 5: Zero OFS & 100% Growth (23.0s - 29.0s) */}
      <Sequence from={Math.round(23.0 * fps)} durationInFrames={Math.round(6.0 * fps)}>
        <Audio src={staticFile("sfx/pop.mp3")} volume={0.35} />
        <MintWipeTransition>
          <div style={sceneBox}>
            <ZoomPunchAlert />
            <OfsZeroDonutChart />
            <FreshVsOfsProsCons />
            <CapitalFlowArrows />
            <GrowthToggleCompare />
            <InvestorTabsBar />
          </div>
        </MintWipeTransition>
      </Sequence>

      {/* Beat 6: Listing Day Test (29.0s - 33.5s) */}
      <Sequence from={Math.round(29.0 * fps)} durationInFrames={Math.round(4.5 * fps)}>
        <Audio src={staticFile("sfx/pop.mp3")} volume={0.35} />
        <CircleIrisReveal>
          <div style={sceneBox}>
            <NumberedIpoStack />
            <OyoTimelinePath />
            <ListingRoadmapCard />
            <ValuationStatCard />
            <TickerMarqueeStrip />
            <SebiVerifiedBadge />
          </div>
        </CircleIrisReveal>
      </Sequence>

      {/* Beat 7: Poll & Follow CTA (33.5s - 37.77s) */}
      <Sequence from={Math.round(33.5 * fps)} durationInFrames={durationInFrames - Math.round(33.5 * fps)}>
        <Audio src={staticFile("sfx/pop.mp3")} volume={0.35} />
        <SlidePushFrame>
          <div style={sceneBox}>
            <CommentPollCard />
            <HeartBurstReaction />
            <FollowGenZButton />
            <SaveSharePulseRing />
            <PointerHandCue />
            <div style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 20, color: "#64748B", fontWeight: 700 }}>
              Source: SEBI / DRHP, Dec 2026
            </div>
          </div>
        </SlidePushFrame>
      </Sequence>

      <OyoWordCaptions words={words} />

      {showDisclaimer && (
        <div
          style={{
            position: "absolute",
            bottom: 180,
            left: 64,
            right: 64,
            textAlign: "center",
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: 22,
            color: "#475569",
            background: "rgba(255, 255, 255, 0.92)",
            border: "1px solid #CBD5E1",
            padding: "8px 16px",
            borderRadius: 10,
          }}
        >
          Sirf educational. SEBI-registered adviser nahi. Investment advice nahi.
        </div>
      )}
    </IvoryPaperCanvas>
  );
};
