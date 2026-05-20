"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Sphere } from "@react-three/drei";

export function BrainScene() {
  return (
    <div className="h-[360px] md:h-[460px] rounded-3xl overflow-hidden glass">
      <Canvas camera={{ position: [0, 0, 3] }}>
        <ambientLight intensity={1.2} />
        <pointLight position={[4, 4, 4]} color="#63d8ff" />
        <Sphere args={[1, 64, 64]}>
          <meshStandardMaterial color="#8b5cf6" wireframe />
        </Sphere>
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.8} />
      </Canvas>
    </div>
  );
}
