import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import * as THREE from "three";

function Podium() {
  const group = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (group.current) group.current.rotation.y += dt * 0.2;
  });

  const goldMat = (
    <meshStandardMaterial color={0xffd700} metalness={1} roughness={0.2} emissive={0x5a4710} emissiveIntensity={0.3} />
  );

  return (
    <group ref={group} position={[0, -1.4, 0]}>
      {/* 1st */}
      <mesh position={[0, 1.2, 0]}>
        <boxGeometry args={[1.3, 2.4, 1.3]} />
        {goldMat}
      </mesh>
      {/* 2nd */}
      <mesh position={[-1.6, 0.8, 0]}>
        <boxGeometry args={[1.3, 1.6, 1.3]} />
        <meshStandardMaterial color={0xc0c0c0} metalness={1} roughness={0.3} />
      </mesh>
      {/* 3rd */}
      <mesh position={[1.6, 0.55, 0]}>
        <boxGeometry args={[1.3, 1.1, 1.3]} />
        <meshStandardMaterial color={0xcd7f32} metalness={1} roughness={0.4} />
      </mesh>
    </group>
  );
}

export default function PodiumScene() {
  return (
    <Canvas camera={{ position: [0, 1.5, 7], fov: 40 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }} style={{ width: "100%", height: 240 }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 6, 4]} intensity={1.3} color={0xffe88a} />
      <Suspense fallback={null}>
        <Podium />
        <Environment preset="warehouse" />
      </Suspense>
    </Canvas>
  );
}
