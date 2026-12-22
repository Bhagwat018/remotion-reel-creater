import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

const usePop = (delay = 0) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 14, stiffness: 150 },
  });
};

const useFloat = (amp = 8, speed = 0.08) => {
  const frame = useCurrentFrame();
  return Math.sin(frame * speed) * amp;
};

const SafeStage: React.FC<{ children: React.ReactNode; zoomEnd?: number }> = ({
  children,
  zoomEnd = 1.05,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const scale = interpolate(frame, [0, durationInFrames], [1, zoomEnd], {
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        position: "absolute",
        top: SAFE.top + 10,
        left: SAFE.left,
        right: SAFE.right,
        height: 1080,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        transform: `scale(${scale})`,
        transformOrigin: "center center",
      }}
    >
      {children}
    </div>
  );
};

const TagPill: React.FC<{
  text: string;
  bg: string;
  color: string;
  delay?: number;
}> = ({ text, bg, color, delay = 0 }) => {
  const p = usePop(delay);
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        alignSelf: "flex-start",
        backgroundColor: bg,
        color,
        border: `2px solid ${color}33`,
        borderRadius: 999,
        padding: "10px 24px",
        fontFamily: FONT_BODY,
        fontSize: 28,
        fontWeight: 700,
        transform: `scale(${p})`,
      }}
    >
      {text}
    </div>
  );
};

/* SHOT 1: HOOK (2026) */
export const Shot1Hook2026: React.FC = () => {
  const p1 = usePop(0);
  const p2 = usePop(10);
  const floatY = useFloat(8, 0.1);
  return (
    <SafeStage zoomEnd={1.06}>
      <TagPill text="ELECTION MAP UPDATE" bg={PALETTE.saffronSoft} color={PALETTE.saffron} />
      <div
        style={{
          fontFamily: FONT_HEADING,
          fontSize: 66,
          fontWeight: 700,
          lineHeight: 1.12,
          color: PALETTE.ink,
          transform: `translateY(${(1 - p1) * 30}px)`,
        }}
      >
        2026 ke baad{" "}
        <span style={{ color: PALETTE.saffron }}>chunaav ki seats</span> badal sakti hain!
      </div>
      <div
        style={{
          backgroundColor: PALETTE.cardBg,
          border: `3px solid ${PALETTE.saffron}`,
          borderRadius: 36,
          padding: 44,
          boxShadow: "0 20px 50px rgba(217, 107, 39, 0.14)",
          transform: `scale(${p2}) translateY(${floatY}px)`,
          textAlign: "center",
        }}
      >
        <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 700, color: PALETTE.muted }}>
          CONSTITUTIONAL FREEZE ENDS
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 96, fontWeight: 700, color: PALETTE.saffron }}>
          2026+
        </div>
      </div>
    </SafeStage>
  );
};

/* SHOT 2: 543 SEATS FROZEN */
export const Shot2Seats543: React.FC = () => {
  const frame = useCurrentFrame();
  const p = usePop(4);
  const seats = Math.round(
    interpolate(frame, [6, 36], [0, 543], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );
  return (
    <SafeStage zoomEnd={1.05}>
      <TagPill text="LOK SABHA STRENGTH" bg={PALETTE.indigoSoft} color={PALETTE.indigo} />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 64, fontWeight: 700, color: PALETTE.ink, lineHeight: 1.12 }}>
        Aaj bhi <span style={{ color: PALETTE.indigo }}>543 seats</span> purani ginti par ruki hain
      </div>
      <div
        style={{
          backgroundColor: PALETTE.cardBg,
          borderRadius: 36,
          padding: 44,
          border: `3px solid ${PALETTE.indigo}`,
          transform: `scale(${p})`,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 700, color: PALETTE.muted }}>LOCKED SEATS</div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 92, fontWeight: 700, color: PALETTE.indigo, fontVariantNumeric: "tabular-nums" }}>
            {seats}
          </div>
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 36, fontWeight: 700, color: PALETTE.saffron, backgroundColor: PALETTE.saffronSoft, padding: "18px 28px", borderRadius: 20 }}>
          FROZEN
        </div>
      </div>
    </SafeStage>
  );
};

/* SHOT 3: 1971 CENSUS */
export const Shot3Census1971: React.FC = () => {
  const p = usePop(4);
  return (
    <SafeStage zoomEnd={1.06}>
      <TagPill text="1971 CENSUS BASE" bg={PALETTE.saffronSoft} color={PALETTE.saffron} />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 64, fontWeight: 700, color: PALETTE.ink, lineHeight: 1.12 }}>
        <span style={{ color: PALETTE.saffron }}>1971 ki aabadi</span> par seats ko roka gaya tha
      </div>
      <div
        style={{
          backgroundColor: PALETTE.cardBg,
          borderRadius: 36,
          padding: 44,
          border: `3px solid ${PALETTE.cardBorder}`,
          transform: `scale(${p})`,
        }}
      >
        <div style={{ fontFamily: FONT_HEADING, fontSize: 92, fontWeight: 700, color: PALETTE.ink }}>1971</div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 32, fontWeight: 600, color: PALETTE.muted }}>
          84th Amendment ne 2026 tak freeze badhaya
        </div>
      </div>
    </SafeStage>
  );
};

/* SHOT 4: DELIMITATION LAW */
export const Shot4Delimitation: React.FC = () => {
  const p = usePop(4);
  return (
    <SafeStage zoomEnd={1.05}>
      <TagPill text="DELIMITATION" bg={PALETTE.tealSoft} color={PALETTE.teal} />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 62, fontWeight: 700, color: PALETTE.ink, lineHeight: 1.12 }}>
        Naye kanoon se <span style={{ color: PALETTE.teal }}>aabadi ke hisaab se</span> nayi seats
      </div>
      <div
        style={{
          backgroundColor: PALETTE.cardBg,
          borderRadius: 36,
          padding: 44,
          border: `3px solid ${PALETTE.teal}`,
          transform: `scale(${p})`,
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 700, color: PALETTE.teal }}>
          Equal Population = Equal Vote
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 600, color: PALETTE.ink }}>
          Har ilake ki aabadi ke hisaab se nayi seat
        </div>
      </div>
    </SafeStage>
  );
};

/* SHOT 5: 888 SEATS IN NEW PARLIAMENT */
export const Shot5Parliament888: React.FC = () => {
  const frame = useCurrentFrame();
  const p = usePop(4);
  const seats = Math.round(
    interpolate(frame, [6, 36], [543, 888], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );
  return (
    <SafeStage zoomEnd={1.06}>
      <TagPill text="NEW PARLIAMENT" bg={PALETTE.indigoSoft} color={PALETTE.indigo} />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 62, fontWeight: 700, color: PALETTE.ink, lineHeight: 1.12 }}>
        Naye Sansad mein <span style={{ color: PALETTE.indigo }}>888 kursi</span> banayi gayi hain
      </div>
      <div
        style={{
          backgroundColor: PALETTE.cardBg,
          borderRadius: 36,
          padding: 44,
          border: `3px solid ${PALETTE.indigo}`,
          transform: `scale(${p})`,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 700, color: PALETTE.muted }}>LOK SABHA CAPACITY</div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 92, fontWeight: 700, color: PALETTE.indigo, fontVariantNumeric: "tabular-nums" }}>
            {seats}
          </div>
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 36, fontWeight: 700, color: PALETTE.teal }}>+345</div>
      </div>
    </SafeStage>
  );
};

/* SHOT 6: 8 UNION TERRITORIES */
export const Shot6UnionTerritories: React.FC = () => {
  const p = usePop(4);
  return (
    <SafeStage zoomEnd={1.05}>
      <TagPill text="UNION TERRITORY BILL" bg={PALETTE.tealSoft} color={PALETTE.teal} />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 62, fontWeight: 700, color: PALETTE.ink, lineHeight: 1.12 }}>
        UT kanoon se desh mein ab <span style={{ color: PALETTE.teal }}>8 UT</span> bache hain
      </div>
      <div
        style={{
          backgroundColor: PALETTE.cardBg,
          borderRadius: 36,
          padding: 44,
          border: `3px solid ${PALETTE.teal}`,
          transform: `scale(${p})`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontFamily: FONT_HEADING, fontSize: 96, fontWeight: 700, color: PALETTE.teal }}>8 UTs</div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 600, color: PALETTE.ink, maxWidth: 480 }}>
          Dadra & Nagar Haveli + Daman & Diu Merger Act
        </div>
      </div>
    </SafeStage>
  );
};

/* SHOT 7: NORTH VS SOUTH DEBATE */
export const Shot7Debate: React.FC = () => {
  const p1 = usePop(2);
  const p2 = usePop(12);
  return (
    <SafeStage zoomEnd={1.06}>
      <TagPill text="THE BIG DEBATE" bg={PALETTE.saffronSoft} color={PALETTE.saffron} />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 62, fontWeight: 700, color: PALETTE.ink, lineHeight: 1.12 }}>
        Kin rajyon ko <span style={{ color: PALETTE.saffron }}>zyada seats</span> milengi?
      </div>
      <div style={{ display: "flex", gap: 24 }}>
        <div style={{ flex: 1, backgroundColor: PALETTE.cardBg, border: `3px solid ${PALETTE.saffron}`, borderRadius: 28, padding: 32, transform: `scale(${p1})` }}>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 40, fontWeight: 700, color: PALETTE.saffron }}>North States</div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.ink }}>Higher population growth</div>
        </div>
        <div style={{ flex: 1, backgroundColor: PALETTE.cardBg, border: `3px solid ${PALETTE.indigo}`, borderRadius: 28, padding: 32, transform: `scale(${p2})` }}>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 40, fontWeight: 700, color: PALETTE.indigo }}>South States</div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.ink }}>Controlled population</div>
        </div>
      </div>
    </SafeStage>
  );
};

/* SHOT 8: SHARE */
export const Shot8Share: React.FC = () => {
  const p = usePop(4);
  const floatY = useFloat(8, 0.09);
  return (
    <SafeStage zoomEnd={1.04}>
      <TagPill text="SHARE THIS" bg={PALETTE.indigoSoft} color={PALETTE.indigo} />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 64, fontWeight: 700, color: PALETTE.ink, lineHeight: 1.15 }}>
        Ye video us dost ko bhejo jo{" "}
        <span style={{ color: PALETTE.indigo }}>desh ki khabrein</span> pasand karta hai
      </div>
      <div style={{ backgroundColor: PALETTE.cardBg, borderRadius: 36, padding: 40, border: `3px solid ${PALETTE.indigo}`, transform: `scale(${p}) translateY(${floatY}px)`, textAlign: "center", fontFamily: FONT_HEADING, fontSize: 42, fontWeight: 700, color: PALETTE.indigo }}>
        Share & Discuss!
      </div>
    </SafeStage>
  );
};

/* SHOT 9: POLL */
export const Shot9Poll: React.FC = () => {
  const p = usePop(4);
  return (
    <SafeStage zoomEnd={1.05}>
      <TagPill text="YOUR OPINION" bg={PALETTE.tealSoft} color={PALETTE.teal} />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 64, fontWeight: 700, color: PALETTE.ink, lineHeight: 1.15 }}>
        Kya aapke hisaab se{" "}
        <span style={{ color: PALETTE.teal }}>seats badhni chahiye?</span>
      </div>
      <div style={{ display: "flex", gap: 24, transform: `scale(${p})` }}>
        {["Haan, badhni chahiye", "Nahi, same rahein"].map((opt) => (
          <div key={opt} style={{ flex: 1, backgroundColor: PALETTE.cardBg, border: `2px solid ${PALETTE.cardBorder}`, borderRadius: 24, padding: 30, fontFamily: FONT_HEADING, fontSize: 34, fontWeight: 700, color: PALETTE.ink, textAlign: "center" }}>
            {opt}
          </div>
        ))}
      </div>
    </SafeStage>
  );
};

/* SHOT 10: DISCLAIMER */
export const Shot10Disclaimer: React.FC = () => {
  const p = usePop(4);
  return (
    <SafeStage zoomEnd={1.03}>
      <TagPill text="EDUCATIONAL ONLY" bg={PALETTE.saffronSoft} color={PALETTE.saffron} />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 62, fontWeight: 700, color: PALETTE.ink, lineHeight: 1.15 }}>
        Ye sirf jankari hai,{" "}
        <span style={{ color: PALETTE.saffron }}>koi rai nahi</span>
      </div>
      <div style={{ backgroundColor: PALETTE.cardBg, borderRadius: 32, padding: 40, border: `2px solid ${PALETTE.cardBorder}`, transform: `scale(${p})`, fontFamily: FONT_BODY, fontSize: 30, fontWeight: 600, color: PALETTE.muted }}>
        Constitutional facts based on Article 82 & 84th Amendment.
      </div>
    </SafeStage>
  );
};

/* SHOT 11: CTA */
export const Shot11Cta: React.FC = () => {
  const p = usePop(4);
  const floatY = useFloat(8, 0.1);
  return (
    <SafeStage zoomEnd={1.05}>
      <TagPill text="FOLLOW FOR MORE" bg={PALETTE.indigoSoft} color={PALETTE.indigo} />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 64, fontWeight: 700, color: PALETTE.ink, lineHeight: 1.15 }}>
        Follow karo{" "}
        <span style={{ color: PALETTE.indigo }}>@techwith.genz</span>
      </div>
      <div style={{ backgroundColor: PALETTE.indigo, color: "#FFFFFF", borderRadius: 36, padding: "42px 36px", transform: `scale(${p}) translateY(${floatY}px)`, textAlign: "center", fontFamily: FONT_HEADING, fontSize: 48, fontWeight: 700, boxShadow: "0 20px 50px rgba(43, 76, 126, 0.25)" }}>
        FOLLOW @techwith.genz
      </div>
    </SafeStage>
  );
};
