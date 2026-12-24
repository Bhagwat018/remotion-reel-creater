import React from "react";
import { useCurrentFrame } from "remotion";

interface RealWaterProps {
  position: [number, number, number];
  size: [number, number, number];
  color?: string;
}

export const RealWater: React.FC<RealWaterProps> = ({ position, size, color = "#0284c7" }) => {
  const frame = useCurrentFrame();
  const shimmer = Math.sin(frame * 0.15) * 0.03;

  return (
    <mesh position={[position[0], position[1] + shimmer, position[2]]} receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial
        color={color}
        roughness={0.12}
        metalness={0.35}
        transparent
        opacity={0.86}
      />
    </mesh>
  );
};
