import React from "react";
import { REF_CANVAS, REF_COLORS, REF_FONT } from "./tokens";

  export const Handle: React.FC<{ text?: string; overVideo?: boolean }> = ({
    text = "@techwith.genz",
    overVideo = false,
  }) => {
    return (
      <div
        style={{
          position: "absolute",
          top: REF_CANVAS.handleY,
          left: 0,
          right: 0,
          transform: "translateY(-50%)",
          display: "flex",
          justifyContent: "center",
          pointerEvents: "none",
          zIndex: 50,
        }}
      >
        <div
          style={{
            fontFamily: REF_FONT,
            fontWeight: 600,
            fontSize: 35,
            color: overVideo ? "rgba(250, 248, 240, 0.96)" : REF_COLORS.handle,
            backgroundColor: overVideo ? "rgba(10, 14, 22, 0.45)" : "transparent",
            padding: overVideo ? "6px 24px" : "0",
            borderRadius: 999,
            textShadow: overVideo ? "0 3px 12px rgba(0, 0, 0, 0.85)" : "none",
            letterSpacing: "0.01em",
          }}
        >
          {text}
        </div>
      </div>
    );
  };
