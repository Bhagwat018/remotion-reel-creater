import React from "react";
import { Icon } from "./Icon";
import { StickyTag } from "./StickyTag";

export interface CompareRowItem {
  icon: "x" | "check";
  text: string;
  fill?: string;
  color?: string;
  tilt?: number;
  startSec?: number;
}

export interface CompareRowsProps {
  rows: CompareRowItem[];
  x?: number;
  y?: number;
  rowGap?: number;
  startSec: number;
  endSec: number;
}

export const CompareRows: React.FC<CompareRowsProps> = ({
  rows,
  x = 0.56,
  y = 0.14,
  rowGap = 0.09,
  startSec,
  endSec,
}) => {
  return (
    <>
      {rows.map((row, idx) => {
        const ry = y + idx * rowGap;
        const tStart = row.startSec ?? startSec + idx * 0.65;
        const fill = row.fill ?? (row.icon === "x" ? "ppink" : "pgreen");
        const color = row.color ?? (row.icon === "x" ? "red" : "green");
        const tilt = row.tilt ?? (idx % 2 === 0 ? -1.5 : 1.2);
        return (
          <React.Fragment key={idx}>
            <Icon kind={row.icon} x={x - 0.36} y={ry} startSec={tStart} endSec={endSec} />
            <StickyTag
              text={row.text}
              fill={fill}
              color={color}
              x={x}
              y={ry}
              startSec={tStart + 0.1}
              endSec={endSec}
              tilt={tilt}
              size={44}
            />
          </React.Fragment>
        );
      })}
    </>
  );
};
