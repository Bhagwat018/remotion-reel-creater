import React from "react";
import { AbsoluteFill, Audio, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { flip } from "@remotion/transitions/flip";
import { clockWipe } from "@remotion/transitions/clock-wipe";
import { loadFont as loadOutfit } from "@remotion/google-fonts/Outfit";
import { loadFont as loadManrope } from "@remotion/google-fonts/Manrope";
import timelineData from "../../../reel-work/rbi-polymer-notes/timeline.json";
import {
  AnimatedPaperBg,
  CaptionBar,
  CardShell,
  CornerAccentBracket,
  FloatingGridDots,
  FONTS,
  PALETTE,
  PillTag,
  ProgressBeatBar,
  useCountUp,
  usePop,
  VoiceWaveStrip,
} from "./components";

loadOutfit("normal", { weights: ["700"] });
loadManrope("normal", { weights: ["500", "600", "700"] });

const audioSrc = staticFile("reels/rbi-polymer-notes/voice.mp3");

const ShotWrap: React.FC<{ children: React.ReactNode; accent?: string }> = ({ children, accent = PALETTE.teal }) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 90], [1.0, 1.05], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <AnimatedPaperBg accent={accent} />
      <FloatingGridDots />
      <CornerAccentBracket color={accent} />
      <div style={{ position: "absolute", inset: 0, transform: `scale(${scale})`, transformOrigin: "50% 45%" }}>{children}</div>
    </AbsoluteFill>
  );
};

// Shot 1 (0–63): HookQuestionBanner + Calendar2027Flip + RupeeQuestionSeal
const Shot1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const h = usePop(0);
  const cal = usePop(6);
  const seal = usePop(16);
  const floatY = Math.sin(frame * 0.1) * 8;
  return (
    <ShotWrap accent={PALETTE.coral}>
      <div style={{ position: "absolute", top: 320, left: 48, right: 48 }}>
        <PillTag text="BREAKING CURRENCY UPDATE" bg={PALETTE.coralLight} color={PALETTE.coral} triggerFrame={0} />
        <div style={{ marginTop: 24, fontFamily: FONTS.heading, fontSize: 66, fontWeight: 700, color: PALETTE.ink, lineHeight: 1.12, transform: `scale(${h.scale})`, opacity: h.opacity }}>
          Kya April 2027 mein purane note band?
        </div>
        <CardShell accent={PALETTE.coral} style={{ marginTop: 40, display: "flex", alignItems: "center", justifyContent: "space-between", transform: `scale(${cal.scale}) translateY(${floatY}px)`, opacity: cal.opacity }}>
          <div>
            <div style={{ fontFamily: FONTS.body, fontSize: 30, fontWeight: 600, color: PALETTE.muted }}>TARGET TIMELINE</div>
            <div style={{ fontFamily: FONTS.heading, fontSize: 88, fontWeight: 700, color: PALETTE.coral, fontVariantNumeric: "tabular-nums" }}>2027</div>
            <div style={{ fontFamily: FONTS.body, fontSize: 32, fontWeight: 700, color: PALETTE.ink }}>April • FY 2027–28</div>
          </div>
          <div style={{ width: 160, height: 160, borderRadius: "50%", background: PALETTE.coralLight, border: `4px solid ${PALETTE.coral}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONTS.heading, fontSize: 84, fontWeight: 700, color: PALETTE.coral, transform: `scale(${seal.scale})` }}>
            ₹?
          </div>
        </CardShell>
      </div>
    </ShotWrap>
  );
};

// Shot 2 (63–123): OldNotesStack + BanStampSlam
const Shot2Tension: React.FC = () => {
  const frame = useCurrentFrame();
  const s1 = usePop(2);
  const s2 = usePop(12);
  const stamp = usePop(24);
  return (
    <ShotWrap accent={PALETTE.amber}>
      <div style={{ position: "absolute", top: 330, left: 48, right: 48 }}>
        <div style={{ fontFamily: FONTS.heading, fontSize: 62, fontWeight: 700, color: PALETTE.ink }}>
          Purane ₹10 & ₹20 Notes
        </div>
        <div style={{ display: "flex", gap: 28, marginTop: 44 }}>
          <CardShell accent={PALETTE.amber} style={{ flex: 1, transform: `scale(${s1.scale})`, opacity: s1.opacity }}>
            <div style={{ fontFamily: FONTS.heading, fontSize: 84, fontWeight: 700, color: PALETTE.amber }}>₹10</div>
            <div style={{ fontFamily: FONTS.body, fontSize: 30, fontWeight: 600, color: PALETTE.muted, marginTop: 8 }}>Paper Note</div>
          </CardShell>
          <CardShell accent={PALETTE.teal} style={{ flex: 1, transform: `scale(${s2.scale})`, opacity: s2.opacity }}>
            <div style={{ fontFamily: FONTS.heading, fontSize: 84, fontWeight: 700, color: PALETTE.teal }}>₹20</div>
            <div style={{ fontFamily: FONTS.body, fontSize: 30, fontWeight: 600, color: PALETTE.muted, marginTop: 8 }}>Paper Note</div>
          </CardShell>
        </div>
        <div style={{ marginTop: 48, display: "flex", justifyContent: "center", transform: `scale(${stamp.scale}) rotate(${Math.sin(frame * 0.08) * 2 - 4}deg)`, opacity: stamp.opacity }}>
          <div style={{ border: `5px solid ${PALETTE.coral}`, background: PALETTE.coralLight, color: PALETTE.coral, padding: "20px 44px", borderRadius: 20, fontFamily: FONTS.heading, fontSize: 56, fontWeight: 700 }}>
            BAND HONGE KYA?
          </div>
        </div>
      </div>
    </ShotWrap>
  );
};

// Shot 3 (123–186): RbiPillarBadge + AnnouncementMegaphone
const Shot3Rbi: React.FC = () => {
  const c = usePop(4);
  return (
    <ShotWrap accent={PALETTE.indigo}>
      <div style={{ position: "absolute", top: 340, left: 48, right: 48 }}>
        <PillTag text="OFFICIAL RBI ANNOUNCEMENT" bg="#E0E7FF" color={PALETTE.indigo} triggerFrame={0} />
        <CardShell accent={PALETTE.indigo} style={{ marginTop: 36, transform: `scale(${c.scale})`, opacity: c.opacity }}>
          <div style={{ fontFamily: FONTS.heading, fontSize: 64, fontWeight: 700, color: PALETTE.indigo }}>RBI Governor</div>
          <div style={{ fontFamily: FONTS.body, fontSize: 36, fontWeight: 700, color: PALETTE.ink, marginTop: 12 }}>Sanjay Malhotra ne bataya</div>
          <div style={{ marginTop: 28, height: 14, borderRadius: 99, background: "#E0E7FF", overflow: "hidden" }}>
            <div style={{ width: "82%", height: "100%", background: PALETTE.indigo, borderRadius: 99 }} />
          </div>
          <div style={{ fontFamily: FONTS.body, fontSize: 28, fontWeight: 600, color: PALETTE.muted, marginTop: 16 }}>
            Agle saal se naye notes ka trial shuru
          </div>
        </CardShell>
      </div>
    </ShotWrap>
  );
};

// Shot 4 (186–270): PolymerNoteHero + TransparentWindowLens
const Shot4Polymer: React.FC = () => {
  const frame = useCurrentFrame();
  const hero = usePop(4);
  const lens = usePop(24);
  const shimmerX = interpolate(frame % 60, [0, 60], [-200, 900]);
  return (
    <ShotWrap accent={PALETTE.teal}>
      <div style={{ position: "absolute", top: 330, left: 48, right: 48 }}>
        <div style={{ fontFamily: FONTS.heading, fontSize: 64, fontWeight: 700, color: PALETTE.ink }}>
          Plastic ke Polymer Notes
        </div>
        <CardShell accent={PALETTE.teal} style={{ marginTop: 36, position: "relative", overflow: "hidden", transform: `scale(${hero.scale})`, opacity: hero.opacity }}>
          <div style={{ position: "absolute", top: 0, left: shimmerX, width: 120, height: "100%", background: "linear-gradient(90deg, transparent, rgba(13,148,136,0.15), transparent)", transform: "skewX(-20deg)" }} />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontFamily: FONTS.body, fontSize: 28, fontWeight: 700, color: PALETTE.teal }}>NEW SUBSTRATE</div>
              <div style={{ fontFamily: FONTS.heading, fontSize: 72, fontWeight: 700, color: PALETTE.ink, marginTop: 8 }}>POLYMER</div>
              <div style={{ fontFamily: FONTS.body, fontSize: 30, fontWeight: 600, color: PALETTE.muted, marginTop: 8 }}>Water & Dirt Resistant</div>
            </div>
            <div style={{ width: 180, height: 180, borderRadius: 24, border: `4px dashed ${PALETTE.teal}`, background: PALETTE.tealLight, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONTS.body, fontSize: 26, fontWeight: 700, color: PALETTE.teal, textAlign: "center", transform: `scale(${lens.scale})` }}>
              Clear Window
            </div>
          </div>
        </CardShell>
      </div>
    </ShotWrap>
  );
};

// Shot 5 (270–354): DualNoteCounter10_20 + Crore100Meter
const Shot5TrialScale: React.FC = () => {
  const c10 = useCountUp(6, 100, 28);
  const c20 = useCountUp(18, 100, 28);
  const card1 = usePop(4);
  const card2 = usePop(14);
  return (
    <ShotWrap accent={PALETTE.amber}>
      <div style={{ position: "absolute", top: 325, left: 48, right: 48 }}>
        <PillTag text="TRIAL PRODUCTION VOLUME" bg={PALETTE.amberLight} color={PALETTE.amber} triggerFrame={0} />
        <div style={{ display: "flex", gap: 28, marginTop: 36 }}>
          <CardShell accent={PALETTE.amber} style={{ flex: 1, transform: `scale(${card1.scale})`, opacity: card1.opacity }}>
            <div style={{ fontFamily: FONTS.body, fontSize: 30, fontWeight: 700, color: PALETTE.muted }}>₹10 NOTES</div>
            <div style={{ fontFamily: FONTS.heading, fontSize: 88, fontWeight: 700, color: PALETTE.amber, fontVariantNumeric: "tabular-nums" }}>{c10}</div>
            <div style={{ fontFamily: FONTS.body, fontSize: 32, fontWeight: 700, color: PALETTE.ink }}>Crore Pieces</div>
          </CardShell>
          <CardShell accent={PALETTE.teal} style={{ flex: 1, transform: `scale(${card2.scale})`, opacity: card2.opacity }}>
            <div style={{ fontFamily: FONTS.body, fontSize: 30, fontWeight: 700, color: PALETTE.muted }}>₹20 NOTES</div>
            <div style={{ fontFamily: FONTS.heading, fontSize: 88, fontWeight: 700, color: PALETTE.teal, fontVariantNumeric: "tabular-nums" }}>{c20}</div>
            <div style={{ fontFamily: FONTS.body, fontSize: 32, fontWeight: 700, color: PALETTE.ink }}>Crore Pieces</div>
          </CardShell>
        </div>
      </div>
    </ShotWrap>
  );
};

// Shot 6 (354–444): WaterSplashShield
const Shot6Water: React.FC = () => {
  const frame = useCurrentFrame();
  const c = usePop(4);
  const bounce = Math.sin(frame * 0.15) * 10;
  return (
    <ShotWrap accent={PALETTE.teal}>
      <div style={{ position: "absolute", top: 340, left: 48, right: 48 }}>
        <CardShell accent={PALETTE.teal} style={{ transform: `scale(${c.scale})`, opacity: c.opacity }}>
          <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
            <svg width="100" height="100" viewBox="0 0 100 100" style={{ transform: `translateY(${bounce}px)` }}>
              <path d="M50 10 C50 10 82 48 82 68 C82 85 68 95 50 95 C32 95 18 85 18 68 C18 48 50 10 50 10 Z" fill={PALETTE.tealLight} stroke={PALETTE.teal} strokeWidth="6" />
            </svg>
            <div>
              <div style={{ fontFamily: FONTS.heading, fontSize: 60, fontWeight: 700, color: PALETTE.ink }}>Pani se Safe</div>
              <div style={{ fontFamily: FONTS.body, fontSize: 30, fontWeight: 600, color: PALETTE.muted, marginTop: 8 }}>Jaldi kharab nahi hote</div>
            </div>
          </div>
        </CardShell>
      </div>
    </ShotWrap>
  );
};

// Shot 7 (444–510): HeatShieldGauge + Multiplier3XBar
const Shot7Durability: React.FC = () => {
  const mult = useCountUp(12, 3, 20);
  const c = usePop(4);
  return (
    <ShotWrap accent={PALETTE.amber}>
      <div style={{ position: "absolute", top: 330, left: 48, right: 48 }}>
        <div style={{ fontFamily: FONTS.heading, fontSize: 62, fontWeight: 700, color: PALETTE.ink }}>Kagaz se Zyada Strong</div>
        <CardShell accent={PALETTE.amber} style={{ marginTop: 36, transform: `scale(${c.scale})`, opacity: c.opacity }}>
          <div style={{ fontFamily: FONTS.body, fontSize: 30, fontWeight: 700, color: PALETTE.muted }}>LIFESPAN MULTIPLIER</div>
          <div style={{ fontFamily: FONTS.heading, fontSize: 94, fontWeight: 700, color: PALETTE.amber, fontVariantNumeric: "tabular-nums" }}>{mult}X</div>
          <div style={{ fontFamily: FONTS.body, fontSize: 32, fontWeight: 700, color: PALETTE.ink }}>Zyada chalte hain</div>
        </CardShell>
      </div>
    </ShotWrap>
  );
};

// Shot 8 (510–588): Globe60Counter + CountryFlagOrbit
const Shot8Global: React.FC = () => {
  const count = useCountUp(6, 60, 26);
  const c = usePop(4);
  return (
    <ShotWrap accent={PALETTE.indigo}>
      <div style={{ position: "absolute", top: 330, left: 48, right: 48 }}>
        <PillTag text="GLOBAL ADOPTION" bg="#E0E7FF" color={PALETTE.indigo} triggerFrame={0} />
        <CardShell accent={PALETTE.indigo} style={{ marginTop: 36, transform: `scale(${c.scale})`, opacity: c.opacity }}>
          <div style={{ fontFamily: FONTS.heading, fontSize: 94, fontWeight: 700, color: PALETTE.indigo, fontVariantNumeric: "tabular-nums" }}>{count} Desh</div>
          <div style={{ fontFamily: FONTS.body, fontSize: 32, fontWeight: 700, color: PALETTE.ink, marginTop: 8 }}>
            Pehle se polymer notes chala rahe hain
          </div>
          <div style={{ display: "flex", gap: 16, marginTop: 28, flexWrap: "wrap" }}>
            {["Australia", "UK", "Canada", "Singapore"].map((name) => (
              <span key={name} style={{ background: PALETTE.surfaceAlt, padding: "10px 22px", borderRadius: 99, fontFamily: FONTS.body, fontSize: 26, fontWeight: 700, color: PALETTE.ink }}>
                {name}
              </span>
            ))}
          </div>
        </CardShell>
      </div>
    </ShotWrap>
  );
};

// Shot 9 (588–657): ReliefBreathRing + PaperNoteSafeCard
const Shot9Relief: React.FC = () => {
  const c = usePop(4);
  return (
    <ShotWrap accent={PALETTE.teal}>
      <div style={{ position: "absolute", top: 340, left: 48, right: 48 }}>
        <PillTag text="MYTH BUSTER" bg={PALETTE.tealLight} color={PALETTE.teal} triggerFrame={0} />
        <CardShell accent={PALETTE.teal} style={{ marginTop: 36, transform: `scale(${c.scale})`, opacity: c.opacity }}>
          <div style={{ fontFamily: FONTS.heading, fontSize: 64, fontWeight: 700, color: PALETTE.ink }}>Chinta Mat Karo!</div>
          <div style={{ fontFamily: FONTS.body, fontSize: 34, fontWeight: 600, color: PALETTE.muted, marginTop: 14 }}>
            Aapke purane kagaz ke note...
          </div>
        </CardShell>
      </div>
    </ShotWrap>
  );
};

// Shot 10 (657–765): AHA PAYOFF — Valid100Stamp
const Shot10Aha: React.FC = () => {
  const frame = useCurrentFrame();
  const c = usePop(0);
  const stamp = usePop(8);
  const pulse = 1 + 0.03 * Math.sin(frame * 0.2);
  return (
    <ShotWrap accent={PALETTE.teal}>
      <div style={{ position: "absolute", top: 330, left: 48, right: 48 }}>
        <CardShell accent={PALETTE.teal} style={{ background: PALETTE.tealLight, transform: `scale(${c.scale})`, opacity: c.opacity }}>
          <div style={{ fontFamily: FONTS.heading, fontSize: 68, fontWeight: 700, color: PALETTE.ink, lineHeight: 1.15 }}>
            Bilkul Band Nahi Honge!
          </div>
          <div style={{ marginTop: 32, display: "inline-block", border: `4px solid ${PALETTE.teal}`, background: PALETTE.surface, color: PALETTE.teal, padding: "16px 36px", borderRadius: 20, fontFamily: FONTS.heading, fontSize: 44, fontWeight: 700, transform: `scale(${stamp.scale * pulse})` }}>
            100% VALID LEGAL TENDER
          </div>
        </CardShell>
      </div>
    </ShotWrap>
  );
};

// Shot 11 (765–837): ScamAlertTriangle
const Shot11Scam: React.FC = () => {
  const c = usePop(4);
  return (
    <ShotWrap accent={PALETTE.coral}>
      <div style={{ position: "absolute", top: 340, left: 48, right: 48 }}>
        <PillTag text="SCAM ALERT" bg={PALETTE.coralLight} color={PALETTE.coral} triggerFrame={0} />
        <CardShell accent={PALETTE.coral} style={{ marginTop: 36, transform: `scale(${c.scale})`, opacity: c.opacity }}>
          <div style={{ fontFamily: FONTS.heading, fontSize: 60, fontWeight: 700, color: PALETTE.coral }}>
            Purane Note Badalne Mat Jana
          </div>
          <div style={{ fontFamily: FONTS.body, fontSize: 32, fontWeight: 600, color: PALETTE.ink, marginTop: 16 }}>
            Kisi ke kehne ya afwah mein mat aayein
          </div>
        </CardShell>
      </div>
    </ShotWrap>
  );
};

// Shot 12 (837–900): HotIronWarning
const Shot12Iron: React.FC = () => {
  const c = usePop(4);
  return (
    <ShotWrap accent={PALETTE.amber}>
      <div style={{ position: "absolute", top: 340, left: 48, right: 48 }}>
        <CardShell accent={PALETTE.amber} style={{ transform: `scale(${c.scale})`, opacity: c.opacity }}>
          <div style={{ fontFamily: FONTS.body, fontSize: 28, fontWeight: 700, color: PALETTE.amber }}>CARE TIP</div>
          <div style={{ fontFamily: FONTS.heading, fontSize: 62, fontWeight: 700, color: PALETTE.ink, marginTop: 10 }}>
            Garm Press Se Bachana
          </div>
          <div style={{ fontFamily: FONTS.body, fontSize: 30, fontWeight: 600, color: PALETTE.muted, marginTop: 12 }}>
            Direct high heat plastic note ko mod sakti hai
          </div>
        </CardShell>
      </div>
    </ShotWrap>
  );
};

// Shot 13 (900–975): ForwardPaperPlane
const Shot13Share: React.FC = () => {
  const c = usePop(4);
  return (
    <ShotWrap accent={PALETTE.indigo}>
      <div style={{ position: "absolute", top: 340, left: 48, right: 48 }}>
        <CardShell accent={PALETTE.indigo} style={{ transform: `scale(${c.scale})`, opacity: c.opacity }}>
          <div style={{ fontFamily: FONTS.heading, fontSize: 60, fontWeight: 700, color: PALETTE.indigo }}>
            Us Dost Ko Bhejo
          </div>
          <div style={{ fontFamily: FONTS.body, fontSize: 32, fontWeight: 600, color: PALETTE.ink, marginTop: 16 }}>
            Jo har jhoothi khabar par vishwas kar leta hai!
          </div>
        </CardShell>
      </div>
    </ShotWrap>
  );
};

// Shot 14 (975–1098): TechWithGenzCtaCard + DisclaimerStrip
const Shot14Cta: React.FC = () => {
  const frame = useCurrentFrame();
  const c = usePop(4);
  const pulse = 1 + 0.04 * Math.sin(frame * 0.22);
  return (
    <ShotWrap accent={PALETTE.teal}>
      <div style={{ position: "absolute", top: 330, left: 48, right: 48 }}>
        <CardShell accent={PALETTE.ink} style={{ textAlign: "center", transform: `scale(${c.scale})`, opacity: c.opacity }}>
          <div style={{ fontFamily: FONTS.body, fontSize: 30, fontWeight: 700, color: PALETTE.muted }}>AISI HI KAAM KI JANKARI KE LIYE</div>
          <div style={{ fontFamily: FONTS.heading, fontSize: 68, fontWeight: 700, color: PALETTE.ink, marginTop: 16 }}>@techwith.genz</div>
          <div style={{ marginTop: 32, display: "inline-block", background: PALETTE.teal, color: "#FFFFFF", padding: "20px 56px", borderRadius: 99, fontFamily: FONTS.heading, fontSize: 40, fontWeight: 700, transform: `scale(${pulse})` }}>
            + FOLLOW
          </div>
        </CardShell>
        <div style={{ marginTop: 32, textAlign: "center", fontFamily: FONTS.body, fontSize: 26, fontWeight: 600, color: PALETTE.muted }}>
          Educational info only. Based on RBI & media reports.
        </div>
      </div>
    </ShotWrap>
  );
};

export const RbiPolymerNotesReel: React.FC = () => {
  const words = timelineData as { word: string; startFrame: number; endFrame: number }[];
  return (
    <AbsoluteFill style={{ background: PALETTE.base }}>
      <Audio src={audioSrc} />
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={63}><Shot1Hook /></TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 8 })} />
        <TransitionSeries.Sequence durationInFrames={68}><Shot2Tension /></TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-left" })} timing={linearTiming({ durationInFrames: 8 })} />
        <TransitionSeries.Sequence durationInFrames={71}><Shot3Rbi /></TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={flip()} timing={linearTiming({ durationInFrames: 8 })} />
        <TransitionSeries.Sequence durationInFrames={92}><Shot4Polymer /></TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={clockWipe({ width: 1080, height: 1920 })} timing={linearTiming({ durationInFrames: 8 })} />
        <TransitionSeries.Sequence durationInFrames={92}><Shot5TrialScale /></TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 8 })} />
        <TransitionSeries.Sequence durationInFrames={98}><Shot6Water /></TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 8 })} />
        <TransitionSeries.Sequence durationInFrames={74}><Shot7Durability /></TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={flip()} timing={linearTiming({ durationInFrames: 8 })} />
        <TransitionSeries.Sequence durationInFrames={86}><Shot8Global /></TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={clockWipe({ width: 1080, height: 1920 })} timing={linearTiming({ durationInFrames: 8 })} />
        <TransitionSeries.Sequence durationInFrames={77}><Shot9Relief /></TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-top" })} timing={linearTiming({ durationInFrames: 8 })} />
        <TransitionSeries.Sequence durationInFrames={116}><Shot10Aha /></TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-left" })} timing={linearTiming({ durationInFrames: 8 })} />
        <TransitionSeries.Sequence durationInFrames={80}><Shot11Scam /></TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={flip()} timing={linearTiming({ durationInFrames: 8 })} />
        <TransitionSeries.Sequence durationInFrames={71}><Shot12Iron /></TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={clockWipe({ width: 1080, height: 1920 })} timing={linearTiming({ durationInFrames: 8 })} />
        <TransitionSeries.Sequence durationInFrames={83}><Shot13Share /></TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 8 })} />
        <TransitionSeries.Sequence durationInFrames={139}><Shot14Cta /></TransitionSeries.Sequence>
      </TransitionSeries>
      <ProgressBeatBar totalFrames={1098} />
      <VoiceWaveStrip audioSrc={audioSrc} />
      <CaptionBar words={words} />
    </AbsoluteFill>
  );
};
