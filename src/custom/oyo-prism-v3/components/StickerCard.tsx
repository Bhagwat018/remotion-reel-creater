import React from "react";
import { PALETTE } from "../tokens";

export const StickerCard: React.FC<{
  name: string;
  role: "hero" | "support";
  bg?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ name, role, bg = PALETTE.cream, style, children }) => {
  return (
    <div
      data-el={name}
      data-role={role}
      style={{
        backgroundColor: bg,
        border: `5px solid ${PALETTE.ink}`,
        borderRadius: 28,
        boxShadow: `10px 10px 0px ${PALETTE.ink}`,
        boxSizing: "border-box",
        overflow: "hidden",
        ...style,
      }}
    >
      {children}
    </div>
  );
};
