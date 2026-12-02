import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import SceneCanvas from './SceneCanvas';

function PortalVortex({ isMobile = false, reducedMotion = false }) {
  const rootRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const ring3Ref = useRef();
  const particlesRef = useRef();

  const particlePositions = useMemo(() => {
    const count = isMobile ? 140 : 280;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 0.8 + Math.random() * 1.45;
      const a = Math.random() * Math.PI * 2;
      arr[i * 3] = Math.cos(a) * r;
      arr[i * 3 + 1] = Math.sin(a) * r;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 2.2;
    }
    return arr;
  }, [isMobile]);

  useFrame((state, delta) => {
    if (!rootRef.current || reducedMotion) return;
    rootRef.current.rotation.y = THREE.MathUtils.lerp(
      rootRef.current.rotation.y,
      state.pointer.x * 0.32,
      0.06
    );
    rootRef.current.rotation.x = THREE.MathUtils.lerp(
      rootRef.current.rotation.x,
      -state.pointer.y * 0.25,
      0.06
    );

    if (ring1Ref.current) ring1Ref.current.rotation.z += delta * 0.6;
    if (ring2Ref.current) ring2Ref.current.rotation.z -= delta * 0.8;
    if (ring3Ref.current) {
      ring3Ref.current.rotation.z += delta * 0.4;
      ring3Ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.8) * 0.25;
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.z -= delta * 0.35;
    }
  });

  return (
    <group ref={rootRef}>
      {/* Crimson Outer Portal Ring */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[1.65, 0.045, 16, 100]} />
        <meshStandardMaterial
          color="#FF2638"
          emissive="#FF2638"
          emissiveIntensity={2.8}
          toneMapped={false}
        />
      </mesh>

      {/* Electric Blue Inner Portal Ring */}
      <mesh ref={ring2Ref} rotation={[0.18, 0.15, 0]}>
        <torusGeometry args={[1.32, 0.038, 16, 100]} />
        <meshStandardMaterial
          color="#1769FF"
          emissive="#1769FF"
          emissiveIntensity={2.8}
          toneMapped={false}
        />
      </mesh>

      {/* Neon Cyan Core Ring */}
      <mesh ref={ring3Ref}>
        <torusGeometry args={[0.96, 0.022, 14, 80]} />
        <meshStandardMaterial
          color="#00D9FF"
          emissive="#00D9FF"
          emissiveIntensity={2.5}
          toneMapped={false}
        />
      </mesh>

      {/* Deep Portal Energy Disc */}
      <mesh position={[0, 0, -0.15]}>
        <circleGeometry args={[1.55, 64]} />
        <meshBasicMaterial color="#0b1022" transparent opacity={0.55} />
      </mesh>

      {/* Vortex Particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particlePositions.length / 3}
            array={particlePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.038}
          color="#00D9FF"
          transparent
          opacity={0.75}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </group>
  );
}

export default function ContactPortal() {
  return (
    <div className="relative w-full h-[320px] sm:h-[360px] rounded-3xl glass-panel neon-border-dual overflow-hidden">
      <SceneCanvas camera={{ position: [0, 0, 4.7], fov: 44 }} withEnvironment={false}>
        {({ isMobile, reducedMotion }) => (
          <>
            <ambientLight intensity={0.4} />
            <pointLight position={[-3, 2, 4]} intensity={22} color="#FF2638" />
            <pointLight position={[3, -2, 4]} intensity={22} color="#1769FF" />
            <PortalVortex isMobile={isMobile} reducedMotion={reducedMotion} />
          </>
        )}
      </SceneCanvas>
    </div>
  );
}
