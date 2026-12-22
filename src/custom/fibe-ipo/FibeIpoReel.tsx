import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { flip } from "@remotion/transitions/flip";
import { clockWipe } from "@remotion/transitions/clock-wipe";
import { irisExpand, splitShutter } from "./motion";
import { PALETTE, SAFE } from "./theme";
import { BackgroundCanvas } from "./components/BackgroundCanvas";
import { HinglishCaptions } from "./components/HinglishCaptions";
import { VoiceReactivePulse } from "./components/VoiceReactivePulse";
import { FinalDisclaimerFooter } from "./components/FinalDisclaimerFooter";

// Shot 1
import { FibeBrandBanner } from "./components/FibeBrandBanner";
import { CollateralZeroStamp } from "./components/CollateralZeroStamp";
import { ProfitDoubleRocket } from "./components/ProfitDoubleRocket";
import { CuriosityArcConnector } from "./components/CuriosityArcConnector";
// Shot 2
import { Dec10CalendarTear } from "./components/Dec10CalendarTear";
import { FibeLendingEntityCard } from "./components/FibeLendingEntityCard";
import { FourDayWindowBar } from "./components/FourDayWindowBar";
import { IpoOpenGateBadge } from "./components/IpoOpenGateBadge";
// Shot 3
import { SharePriceBandHeader } from "./components/SharePriceBandHeader";
import { PriceRangeTrack170 } from "./components/PriceRangeTrack170";
import { UpperCapTag179 } from "./components/UpperCapTag179";
// Shot 4
import { SingleLotTicketCard } from "./components/SingleLotTicketCard";
import { Rupee14857Counter } from "./components/Rupee14857Counter";
import { RetailEntryCoinStack } from "./components/RetailEntryCoinStack";
// Shot 5
import { TotalIssueRibbon } from "./components/TotalIssueRibbon";
import { Crore1419VaultTower } from "./components/Crore1419VaultTower";
import { RupeePoolSeal } from "./components/RupeePoolSeal";
// Shot 6
import { OfsSliceGauge } from "./components/OfsSliceGauge";
import { OldOwnersExitCard } from "./components/OldOwnersExitCard";
import { MoneyOutArrowFlow } from "./components/MoneyOutArrowFlow";
// Shot 7
import { HalfSplitBalanceBar } from "./components/HalfSplitBalanceBar";
import { CompanyVaultDoorCard } from "./components/CompanyVaultDoorCard";
import { NoEntryCashStamp } from "./components/NoEntryCashStamp";
// Shot 8
import { MidpointProfitFlash } from "./components/MidpointProfitFlash";
import { Profit2xMultiplierBadge } from "./components/Profit2xMultiplierBadge";
import { Pat257SurgeTower } from "./components/Pat257SurgeTower";
// Shot 9
import { TwistDebtAlertRibbon } from "./components/TwistDebtAlertRibbon";
import { Karz4258Speedometer } from "./components/Karz4258Speedometer";
import { DebtPressureWave } from "./components/DebtPressureWave";
// Shot 10
import { MatlabRealityPill } from "./components/MatlabRealityPill";
import { ProfitVsDebtSeesaw } from "./components/ProfitVsDebtSeesaw";
import { BurdenWeightBlock } from "./components/BurdenWeightBlock";
// Shot 11
import { ScaleUpArrowPill } from "./components/ScaleUpArrowPill";
import { LoanBook10854Card } from "./components/LoanBook10854Card";
import { DigitalLoanPhoneGrid } from "./components/DigitalLoanPhoneGrid";
// Shot 12
import { TezVasooliGauge } from "./components/TezVasooliGauge";
import { RecoveryLoopPipeline } from "./components/RecoveryLoopPipeline";
import { PayoffMunafaSeal } from "./components/PayoffMunafaSeal";
// Shot 13
import { AtkaLoanAlertBanner } from "./components/AtkaLoanAlertBanner";
import { Stage3Counter156 } from "./components/Stage3Counter156";
import { OverdueStopValve } from "./components/OverdueStopValve";
// Shot 14
import { AsliTestCheckCard } from "./components/AsliTestCheckCard";
import { SharePaperPlaneCard } from "./components/SharePaperPlaneCard";
import { IpoWatcherFriendTag } from "./components/IpoWatcherFriendTag";
// Shot 15
import { EduJankariShield } from "./components/EduJankariShield";
import { NoSalahStampTag } from "./components/NoSalahStampTag";
import { PrimaryRhpSourceChip } from "./components/PrimaryRhpSourceChip";
// Shot 16
import { PollQuestionHeader } from "./components/PollQuestionHeader";
import { MunafaVoteBar } from "./components/MunafaVoteBar";
import { KarzVoteBar } from "./components/KarzVoteBar";
// Shot 17
import { TechWithGenzCtaCard } from "./components/TechWithGenzCtaCard";
import { CursorTapClick } from "./components/CursorTapClick";
import { LoopHookTeaser } from "./components/LoopHookTeaser";

const T = 6;

const ShotStage: React.FC<{ dur: number; zoomFrom?: number; zoomTo?: number; children: React.ReactNode }> = ({
  dur,
  zoomFrom = 1.0,
  zoomTo = 1.05,
  children,
}) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, dur], [zoomFrom, zoomTo], { extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        top: SAFE.top,
        left: SAFE.left,
        width: SAFE.width - SAFE.left - SAFE.right,
        height: SAFE.bottom - SAFE.top,
        transform: `scale(${scale})`,
        transformOrigin: "50% 50%",
      }}
    >
      {children}
    </div>
  );
};

export const FibeIpoReel: React.FC = () => {
  const tr = linearTiming({ durationInFrames: T });

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgBase }}>
      <Audio src={staticFile("reels/fibe-ipo/voice.mp3")} />
      <BackgroundCanvas accent={PALETTE.royal} secondary={PALETTE.emerald} />

      <TransitionSeries>
        {/* Shot 1: f0 - f103 (103f) */}
        <TransitionSeries.Sequence durationInFrames={103 + T}>
          <ShotStage dur={103}>
            <FibeBrandBanner shotStart={0} triggerFrame={0} />
            <CollateralZeroStamp shotStart={0} triggerFrame={0} />
            <ProfitDoubleRocket shotStart={0} triggerFrame={37} />
            <CuriosityArcConnector shotStart={0} triggerFrame={52} />
          </ShotStage>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={irisExpand()} timing={tr} />

        {/* Shot 2: f103 - f181 (78f) */}
        <TransitionSeries.Sequence durationInFrames={78 + T}>
          <ShotStage dur={78} zoomFrom={1.01} zoomTo={1.06}>
            <Dec10CalendarTear shotStart={103} triggerFrame={103} />
            <FourDayWindowBar shotStart={103} triggerFrame={118} />
            <FibeLendingEntityCard shotStart={103} triggerFrame={130} />
            <IpoOpenGateBadge shotStart={103} triggerFrame={142} />
          </ShotStage>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={tr} />

        {/* Shot 3: f181 - f250 (69f) */}
        <TransitionSeries.Sequence durationInFrames={69 + T}>
          <ShotStage dur={69}>
            <SharePriceBandHeader shotStart={181} triggerFrame={181} />
            <PriceRangeTrack170 shotStart={181} triggerFrame={187} />
            <UpperCapTag179 shotStart={181} triggerFrame={196} />
          </ShotStage>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={tr} />

        {/* Shot 4: f250 - f325 (75f) */}
        <TransitionSeries.Sequence durationInFrames={75 + T}>
          <ShotStage dur={75} zoomFrom={1.0} zoomTo={1.07}>
            <SingleLotTicketCard shotStart={250} triggerFrame={250} />
            <Rupee14857Counter shotStart={250} triggerFrame={259} />
            <RetailEntryCoinStack shotStart={250} triggerFrame={268} />
          </ShotStage>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={flip({ direction: "from-left" })} timing={tr} />

        {/* Shot 5: f325 - f406 (81f) */}
        <TransitionSeries.Sequence durationInFrames={81 + T}>
          <ShotStage dur={81} zoomFrom={1.02} zoomTo={1.07}>
            <TotalIssueRibbon shotStart={325} triggerFrame={325} />
            <Crore1419VaultTower shotStart={325} triggerFrame={331} />
            <RupeePoolSeal shotStart={325} triggerFrame={352} />
          </ShotStage>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={clockWipe({ width: 1080, height: 1920 })} timing={tr} />

        {/* Shot 6: f406 - f496 (90f) */}
        <TransitionSeries.Sequence durationInFrames={90 + T}>
          <ShotStage dur={90}>
            <OfsSliceGauge shotStart={406} triggerFrame={406} />
            <OldOwnersExitCard shotStart={406} triggerFrame={427} />
            <MoneyOutArrowFlow shotStart={406} triggerFrame={448} />
          </ShotStage>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={splitShutter()} timing={tr} />

        {/* Shot 7: f496 - f580 (84f) */}
        <TransitionSeries.Sequence durationInFrames={84 + T}>
          <ShotStage dur={84}>
            <HalfSplitBalanceBar shotStart={496} triggerFrame={496} />
            <CompanyVaultDoorCard shotStart={496} triggerFrame={526} />
            <NoEntryCashStamp shotStart={496} triggerFrame={538} />
          </ShotStage>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={tr} />

        {/* Shot 8: f580 - f664 (84f) MIDPOINT INTERRUPT */}
        <TransitionSeries.Sequence durationInFrames={84 + T}>
          <ShotStage dur={84} zoomFrom={1.06} zoomTo={1.01}>
            <MidpointProfitFlash shotStart={580} triggerFrame={580} />
            <Profit2xMultiplierBadge shotStart={580} triggerFrame={607} />
            <Pat257SurgeTower shotStart={580} triggerFrame={622} />
          </ShotStage>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-left" })} timing={tr} />

        {/* Shot 9: f664 - f754 (90f) */}
        <TransitionSeries.Sequence durationInFrames={90 + T}>
          <ShotStage dur={90} zoomFrom={1.0} zoomTo={1.07}>
            <TwistDebtAlertRibbon shotStart={664} triggerFrame={664} />
            <Karz4258Speedometer shotStart={664} triggerFrame={688} />
            <DebtPressureWave shotStart={664} triggerFrame={697} />
          </ShotStage>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={flip({ direction: "from-right" })} timing={tr} />

        {/* Shot 10: f754 - f838 (84f) */}
        <TransitionSeries.Sequence durationInFrames={84 + T}>
          <ShotStage dur={84}>
            <ProfitVsDebtSeesaw shotStart={754} triggerFrame={754} />
            <MatlabRealityPill shotStart={754} triggerFrame={784} />
            <BurdenWeightBlock shotStart={754} triggerFrame={793} />
          </ShotStage>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={irisExpand()} timing={tr} />

        {/* Shot 11: f838 - f928 (90f) */}
        <TransitionSeries.Sequence durationInFrames={90 + T}>
          <ShotStage dur={90}>
            <ScaleUpArrowPill shotStart={838} triggerFrame={838} />
            <DigitalLoanPhoneGrid shotStart={838} triggerFrame={844} />
            <LoanBook10854Card shotStart={838} triggerFrame={868} />
          </ShotStage>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={clockWipe({ width: 1080, height: 1920 })} timing={tr} />

        {/* Shot 12: f928 - f990 (62f) AHA PAYOFF */}
        <TransitionSeries.Sequence durationInFrames={62 + T}>
          <ShotStage dur={62} zoomFrom={1.06} zoomTo={1.01}>
            <TezVasooliGauge shotStart={928} triggerFrame={928} />
            <RecoveryLoopPipeline shotStart={928} triggerFrame={937} />
            <PayoffMunafaSeal shotStart={928} triggerFrame={949} />
          </ShotStage>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-left" })} timing={tr} />

        {/* Shot 13: f990 - f1081 (91f) */}
        <TransitionSeries.Sequence durationInFrames={91 + T}>
          <ShotStage dur={91}>
            <AtkaLoanAlertBanner shotStart={990} triggerFrame={990} />
            <Stage3Counter156 shotStart={990} triggerFrame={997} />
            <OverdueStopValve shotStart={990} triggerFrame={1033} />
          </ShotStage>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={tr} />

        {/* Shot 14: f1081 - f1177 (96f) */}
        <TransitionSeries.Sequence durationInFrames={96 + T}>
          <ShotStage dur={96}>
            <AsliTestCheckCard shotStart={1081} triggerFrame={1081} />
            <SharePaperPlaneCard shotStart={1081} triggerFrame={1114} />
            <IpoWatcherFriendTag shotStart={1081} triggerFrame={1129} />
          </ShotStage>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={splitShutter()} timing={tr} />

        {/* Shot 15: f1177 - f1234 (57f) */}
        <TransitionSeries.Sequence durationInFrames={57 + T}>
          <ShotStage dur={57} zoomFrom={1.0} zoomTo={1.03}>
            <EduJankariShield shotStart={1177} triggerFrame={1177} />
            <NoSalahStampTag shotStart={1177} triggerFrame={1183} />
            <PrimaryRhpSourceChip shotStart={1177} triggerFrame={1189} />
          </ShotStage>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={flip({ direction: "from-bottom" })} timing={tr} />

        {/* Shot 16: f1234 - f1297 (63f) */}
        <TransitionSeries.Sequence durationInFrames={63 + T}>
          <ShotStage dur={63}>
            <PollQuestionHeader shotStart={1234} triggerFrame={1234} />
            <MunafaVoteBar shotStart={1234} triggerFrame={1243} />
            <KarzVoteBar shotStart={1234} triggerFrame={1255} />
          </ShotStage>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-top" })} timing={tr} />

        {/* Shot 17: f1297 - f1365 (68f) */}
        <TransitionSeries.Sequence durationInFrames={68}>
          <ShotStage dur={68} zoomFrom={1.04} zoomTo={1.0}>
            <TechWithGenzCtaCard shotStart={1297} triggerFrame={1297} />
            <CursorTapClick shotStart={1297} triggerFrame={1306} />
            <LoopHookTeaser shotStart={1297} triggerFrame={1315} />
          </ShotStage>
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <HinglishCaptions />
      <FinalDisclaimerFooter />
      <VoiceReactivePulse />
    </AbsoluteFill>
  );
};
