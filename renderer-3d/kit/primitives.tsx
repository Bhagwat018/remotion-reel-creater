import React from "react";

export const ShipModel: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  return (
    <group position={position}>
      {/* Hull */}
      <mesh position={[0, 0.4, 0]} castShadow>
        <boxGeometry args={[1.6, 0.8, 4.2]} />
        <meshStandardMaterial color="#1e293b" roughness={0.5} metalness={0.4} />
      </mesh>
      {/* Red waterline */}
      <mesh position={[0, 0.05, 0]}>
        <boxGeometry args={[1.64, 0.2, 4.24]} />
        <meshStandardMaterial color="#dc2626" roughness={0.4} />
      </mesh>
      {/* Cargo Containers */}
      <mesh position={[-0.35, 1.0, 0.5]} castShadow>
        <boxGeometry args={[0.6, 0.5, 1.8]} />
        <meshStandardMaterial color="#ea580c" roughness={0.6} />
      </mesh>
      <mesh position={[0.35, 1.0, 0.5]} castShadow>
        <boxGeometry args={[0.6, 0.5, 1.8]} />
        <meshStandardMaterial color="#0284c7" roughness={0.6} />
      </mesh>
      {/* Bridge */}
      <mesh position={[0, 1.25, -1.3]} castShadow>
        <boxGeometry args={[1.2, 1.0, 0.9]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.3} />
      </mesh>
    </group>
  );
};

export const TagPill: React.FC<{ text: string; bg?: string }> = ({ text, bg = "#0f172a" }) => (
  <div
    style={{
      position: "absolute",
      top: 140,
      left: "50%",
      transform: "translateX(-50%)",
      background: bg,
      color: "#ffffff",
      padding: "16px 36px",
      borderRadius: 999,
      fontSize: 38,
      fontWeight: 800,
      fontFamily: "system-ui, -apple-system, sans-serif",
      boxShadow: "0 12px 32px rgba(0,0,0,0.35)",
      border: "2px solid rgba(255,255,255,0.2)",
      whiteSpace: "nowrap",
    }}
  >
    {text}
  </div>
);
