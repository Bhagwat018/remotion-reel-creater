import React from "react";

export const RealStage: React.FC = () => {
  return (
    <>
      <color attach="background" args={["#87CEEB"]} />
      <fog attach="fog" args={["#a8d5e5", 22, 65]} />
      <ambientLight intensity={0.65} color="#dbeafe" />
      <directionalLight position={[12, 18, 10]} intensity={1.8} color="#fff7ed" castShadow />
      <directionalLight position={[-10, 8, -8]} intensity={0.5} color="#93c5fd" />
    </>
  );
};
