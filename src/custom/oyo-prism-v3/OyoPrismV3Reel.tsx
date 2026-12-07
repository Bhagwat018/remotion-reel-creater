import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { SHOTS } from "./data";
import { ColorFieldBg } from "./components/ColorFieldBg";
import { AudioPulseHalo } from "./components/AudioPulseHalo";
import { CaptionBand } from "./components/CaptionBand";
import { PALETTE } from "./tokens";

import { OYOKeycardSlam } from "./components/OYOKeycardSlam";
import { LossCliffChart } from "./components/LossCliffChart";
import { PlotTwistShockwave } from "./components/PlotTwistShockwave";
import { PrismCrystalLink } from "./components/PrismCrystalLink";
import { SebiApprovalStamp } from "./components/SebiApprovalStamp";
import { FastTrackRocket } from "./components/FastTrackRocket";
import { SmartMoveBoard } from "./components/SmartMoveBoard";
import { OriginalPriceReceipt } from "./components/OriginalPriceReceipt";
import { ScissorsCutPriceTag } from "./components/ScissorsCutPriceTag";
import { ZeroOfsVaultMeter } from "./components/ZeroOfsVaultMeter";
import { ZeroOfsShieldSlam } from "./components/ZeroOfsShieldSlam";
import { GrowthCoinFunnel } from "./components/GrowthCoinFunnel";
import { TurnaroundChecklist } from "./components/TurnaroundChecklist";
import { ListingDayBell } from "./components/ListingDayBell";
import { ApplyPollCard } from "./components/ApplyPollCard";
import { TechWithGenzFollowCard } from "./components/TechWithGenzFollowCard";

import { WhisperCloudBadge } from "./components/supports/WhisperCloudBadge";
import { KeyholeMotif } from "./components/supports/KeyholeMotif";
import { NeverProfitSticker } from "./components/supports/NeverProfitSticker";
import { RedXStamp } from "./components/supports/RedXStamp";
import { LightningBoltPair } from "./components/supports/LightningBoltPair";
import { SurpriseMeter } from "./components/supports/SurpriseMeter";
import { ParentCompanyTag } from "./components/supports/ParentCompanyTag";
import { EntityArrowChain } from "./components/supports/EntityArrowChain";
import { GreenCheckRibbon } from "./components/supports/GreenCheckRibbon";
import { OfficialDocketTag } from "./components/supports/OfficialDocketTag";
import { SpeedometerGauge } from "./components/supports/SpeedometerGauge";
import { LaunchCountdownPill } from "./components/supports/LaunchCountdownPill";
import { BrainBulbIcon } from "./components/supports/BrainBulbIcon";
import { StrategyPointer } from "./components/supports/StrategyPointer";
import { HeavyTagBadge } from "./components/supports/HeavyTagBadge";
import { CoinStackTall } from "./components/supports/CoinStackTall";
import { HalfCutBadge50 } from "./components/supports/HalfCutBadge50";
import { SlashSparkles } from "./components/supports/SlashSparkles";
import { RupeeZeroCoin } from "./components/supports/RupeeZeroCoin";
import { VaultKeyhole } from "./components/supports/VaultKeyhole";
import { PromoterHoldBadge } from "./components/supports/PromoterHoldBadge";
import { ZeroRupeeStamp } from "./components/supports/ZeroRupeeStamp";
import { RisingBarCluster } from "./components/supports/RisingBarCluster";
import { NoExitDoor } from "./components/supports/NoExitDoor";
import { TrophyBadge } from "./components/supports/TrophyBadge";
import { TestMagnifier } from "./components/supports/TestMagnifier";
import { MarketTickerStrip } from "./components/supports/MarketTickerStrip";
import { BellRingWaves } from "./components/supports/BellRingWaves";
import { CommentBubblePrompt } from "./components/supports/CommentBubblePrompt";
import { SendDmArrow } from "./components/supports/SendDmArrow";
import { KeycardLoopMotif } from "./components/supports/KeycardLoopMotif";
import { DisclaimerStrip36px } from "./components/supports/DisclaimerStrip36px";

const HERO_MAP: Record<string, React.FC> = {
  s1: OYOKeycardSlam,
  s2: LossCliffChart,
  s3: PlotTwistShockwave,
  s4: PrismCrystalLink,
  s5: SebiApprovalStamp,
  s6: FastTrackRocket,
  s7: SmartMoveBoard,
  s8: OriginalPriceReceipt,
  s9: ScissorsCutPriceTag,
  s10: ZeroOfsVaultMeter,
  s11: ZeroOfsShieldSlam,
  s12: GrowthCoinFunnel,
  s13: TurnaroundChecklist,
  s14: ListingDayBell,
  s15: ApplyPollCard,
  s16: TechWithGenzFollowCard,
};

const SUPPORT_MAP: Record<string, [React.FC, React.FC]> = {
  s1: [WhisperCloudBadge, KeyholeMotif],
  s2: [NeverProfitSticker, RedXStamp],
  s3: [LightningBoltPair, SurpriseMeter],
  s4: [ParentCompanyTag, EntityArrowChain],
  s5: [GreenCheckRibbon, OfficialDocketTag],
  s6: [SpeedometerGauge, LaunchCountdownPill],
  s7: [BrainBulbIcon, StrategyPointer],
  s8: [HeavyTagBadge, CoinStackTall],
  s9: [HalfCutBadge50, SlashSparkles],
  s10: [RupeeZeroCoin, VaultKeyhole],
  s11: [PromoterHoldBadge, ZeroRupeeStamp],
  s12: [RisingBarCluster, NoExitDoor],
  s13: [TrophyBadge, TestMagnifier],
  s14: [MarketTickerStrip, BellRingWaves],
  s15: [CommentBubblePrompt, SendDmArrow],
  s16: [KeycardLoopMotif, DisclaimerStrip36px],
};

export const OyoPrismV3Reel: React.FC<{ bgOnly?: boolean }> = ({ bgOnly = false }) => {
  const frame = useCurrentFrame();
  const activeShot = SHOTS.find((s) => frame >= s.startFrame && frame < s.endFrame) || SHOTS[SHOTS.length - 1];

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.fields[activeShot.field].bg }}>
      <Audio src={staticFile("reels/oyo-prism-ipo/voice.mp3")} />

      {SHOTS.map((shot) => {
        const dur = shot.endFrame - shot.startFrame;
        const Hero = HERO_MAP[shot.id];
        const [SupL, SupR] = SUPPORT_MAP[shot.id];
        return (
          <Sequence key={shot.id} from={shot.startFrame} durationInFrames={dur} premountFor={15}>
            <Audio src={staticFile(`reels/oyo-prism-ipo/sfx/${shot.sfx}.wav`)} volume={0.35} />
            <ColorFieldBg field={shot.field} />
            <AudioPulseHalo color={PALETTE.fields[shot.field].accent} />
            {!bgOnly && (
              <>
                <Hero />
                <SupL />
                <SupR />
              </>
            )}
          </Sequence>
        );
      })}

      {!bgOnly && <CaptionBand />}
    </AbsoluteFill>
  );
};
