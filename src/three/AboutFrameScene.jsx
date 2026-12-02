import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import SceneCanvas from './SceneCanvas';

function IdentityHalo({ reducedMotion = false }) {
  const groupRef = useRef();

  useFrame((state, delta) => {
    if (!groupRef.current || reducedMotion) return;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      state.pointer.x * 0.45 + state.clock.elapsedTime * 0.15,
      0.05
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      -state.pointer.y * 0.35,
      0.05
    );
  });

  return (
    <Float speed={reducedMotion ? 0 : 1.5} floatIntensity={0.3}>
      <group ref={groupRef}>
        <mesh>
          <octahedronGeometry args={[1.95, 0]} />
          <meshStandardMaterial
            color="#1769FF"
            emissive="#1769FF"
            emissiveIntensity={0.9}
            wireframe
            transparent
            opacity={0.35}
          />
        </mesh>
        <mesh rotation={[Math.PI / 3, 0.4, 0]}>
          <torusGeometry args={[2.15, 0.018, 12, 96]} />
          <meshStandardMaterial
            color="#FF2638"
            emissive="#FF2638"
            emissiveIntensity={2}
            toneMapped={false}
          />
        </mesh>
        <mesh rotation={[-Math.PI / 4, -0.5, 0]}>
          <torusGeometry args={[2.35, 0.015, 12, 96]} />
          <meshStandardMaterial
            color="#00D9FF"
            emissive="#00D9FF"
            emissiveIntensity={1.6}
            toneMapped={false}
          />
        </mesh>
      </group>
    </Float>
  );
}

export default function AboutFrameScene() {
  return (
    <div className="absolute inset-0 pointer-events-none opacity-85">
      <SceneCanvas camera={{ position: [0, 0, 5.5], fov: 44 }} withEnvironment={false}>
        {({ reducedMotion }) => (
          <>
            <ambientLight intensity={0.4} />
            <IdentityHalo reducedMotion={reducedMotion} />
          </>
        )}
      </SceneCanvas>
    </div>
  );
}
