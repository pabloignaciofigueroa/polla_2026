import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import * as THREE from "three";

function Stadium() {
  const group = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (group.current) group.current.rotation.y += dt * 0.15;
  });
  return (
    <group ref={group} position={[0, -1, 0]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[3.2, 0.55, 12, 48]} />
        <meshStandardMaterial color={0x1c2a3a} metalness={0.6} roughness={0.5} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2.6, 48]} />
        <meshStandardMaterial color={0x1c8c3b} roughness={1} />
      </mesh>
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i / 8) * Math.PI * 2;
        const x = Math.cos(a) * 3.7;
        const z = Math.sin(a) * 3.7;
        return (
          <group key={i} position={[x, 0, z]}>
            <mesh position={[0, 1, 0]}>
              <cylinderGeometry args={[0.08, 0.1, 2, 8]} />
              <meshStandardMaterial color={0x2a3140} />
            </mesh>
            <mesh position={[0, 2, 0]}>
              <sphereGeometry args={[0.18, 16, 16]} />
              <meshStandardMaterial color={0xfff2c0} emissive={0xfff2c0} emissiveIntensity={1.2} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

export default function StadiumScene() {
  return (
    <Canvas
      camera={{ position: [0, 4, 8], fov: 35 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      style={{ width: "100%", height: 280 }}
    >
      <ambientLight intensity={0.4} />
      <directionalLight position={[4, 8, 4]} intensity={1.2} />
      <Suspense fallback={null}>
        <Stadium />
        <Environment preset="night" />
      </Suspense>
    </Canvas>
  );
}
