import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useWordCue } from "../motion";

export const RbiGuideShieldCard: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const bob = Math.sin(elapsed * 0.14) * 4;

  return (
    <div
      data-el="RbiGuideShieldCard"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 470,
        height: 792,
        backgroundColor: PALETTE.sapphire,
        color: PALETTE.card,
        borderRadius: 34,
        border: `4px solid ${PALETTE.darkBorder}`,
        boxShadow: `10px 10px 0px ${PALETTE.jade}`,
        padding: 40,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        transform: `scale(${spr}) translateY(${bob}px)`,
        opacity: spr,
      }}
    >
      <SfxTrigger file="pop.mp3" volume={0.14} />
      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 700, color: PALETTE.sapphireSoft }}>
          OFFICIAL PROTECTION
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 52, fontWeight: 800, lineHeight: 1.1, marginTop: 10 }}>
          RBI Asli Pehchan Batayega
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {["1. Clear Polymer Window", "2. Holographic Seal", "3. Tactile Raised Print"].map((item) => (
          <div
            key={item}
            style={{
              backgroundColor: "rgba(255,255,255,0.14)",
              border: "2px solid rgba(255,255,255,0.4)",
              borderRadius: 18,
              padding: "16px 22px",
              fontFamily: FONT_BODY,
              fontSize: 27,
              fontWeight: 700,
            }}
          >
            {item}
          </div>
        ))}
      </div>

      <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.sapphireSoft }}>
        Launch se pehle official guide aayegi
      </div>
    </div>
  );
};
