import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import SceneCanvas from './SceneCanvas';

function ResumeDocument3D({ isOpen, reducedMotion = false }) {
  const rootRef = useRef();
  const coverHingeRef = useRef();

  useFrame((state, delta) => {
    if (!rootRef.current) return;
    if (!reducedMotion) {
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        state.pointer.x * 0.35 + Math.sin(state.clock.elapsedTime * 0.6) * 0.16,
        0.06
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        -state.pointer.y * 0.22,
        0.06
      );
    }

    if (coverHingeRef.current) {
      const targetAngle = isOpen ? -Math.PI * 0.72 : -0.04;
      coverHingeRef.current.rotation.y = THREE.MathUtils.lerp(
        coverHingeRef.current.rotation.y,
        targetAngle,
        delta * 4.5
      );
    }
  });

  return (
    <Float speed={reducedMotion ? 0 : 1.5} floatIntensity={0.35}>
      <group ref={rootRef}>
        {/* Metallic outer frame */}
        <mesh position={[0, 0, -0.06]}>
          <boxGeometry args={[2.38, 3.12, 0.08]} />
          <meshStandardMaterial color="#181b24" metalness={0.92} roughness={0.18} />
        </mesh>

        {/* Glowing edge strips */}
        <mesh position={[-1.2, 0, -0.04]}>
          <boxGeometry args={[0.03, 3.12, 0.1]} />
          <meshStandardMaterial
            color="#FF2638"
            emissive="#FF2638"
            emissiveIntensity={2.2}
            toneMapped={false}
          />
        </mesh>
        <mesh position={[1.2, 0, -0.04]}>
          <boxGeometry args={[0.03, 3.12, 0.1]} />
          <meshStandardMaterial
            color="#1769FF"
            emissive="#1769FF"
            emissiveIntensity={2.2}
            toneMapped={false}
          />
        </mesh>

        {/* Inner Resume Sheet (revealed as cover opens) */}
        <group position={[0, 0, 0.01]}>
          <mesh>
            <planeGeometry args={[2.16, 2.9]} />
            <meshStandardMaterial color="#0d0f17" metalness={0.4} roughness={0.35} />
          </mesh>
          {/* Simulated typographic bars */}
          <mesh position={[-0.25, 1.05, 0.02]}>
            <planeGeometry args={[1.35, 0.16]} />
            <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.45} />
          </mesh>
          <mesh position={[-0.35, 0.8, 0.02]}>
            <planeGeometry args={[1.15, 0.07]} />
            <meshStandardMaterial color="#00D9FF" emissive="#00D9FF" emissiveIntensity={1.2} />
          </mesh>
          {[0.45, 0.22, -0.02, -0.26, -0.5, -0.74, -0.98].map((yPos, i) => (
            <mesh key={i} position={[0, yPos, 0.02]}>
              <planeGeometry args={[1.75, 0.07]} />
              <meshStandardMaterial
                color={i % 3 === 0 ? '#FF2638' : '#94a3b8'}
                emissive={i % 3 === 0 ? '#FF2638' : '#1769FF'}
                emissiveIntensity={i % 3 === 0 ? 0.8 : 0.25}
              />
            </mesh>
          ))}
        </group>

        {/* Hinged dark-glass front cover that opens */}
        <group ref={coverHingeRef} position={[-1.08, 0, 0.05]}>
          <mesh position={[1.08, 0, 0]}>
            <boxGeometry args={[2.18, 2.92, 0.035]} />
            <meshPhysicalMaterial
              color="#10131c"
              metalness={0.65}
              roughness={0.12}
              transparent
              opacity={0.78}
              clearcoat={1}
            />
          </mesh>
          <mesh position={[1.08, 0.2, 0.025]}>
            <torusGeometry args={[0.36, 0.025, 12, 48]} />
            <meshStandardMaterial
              color="#00D9FF"
              emissive="#00D9FF"
              emissiveIntensity={1.8}
              toneMapped={false}
            />
          </mesh>
        </group>
      </group>
    </Float>
  );
}

export default function ResumeScene() {
  const [hovered, setHovered] = useState(false);
  const [pinnedOpen, setPinnedOpen] = useState(true);
  const isOpen = hovered || pinnedOpen;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => setPinnedOpen((p) => !p)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setPinnedOpen((p) => !p);
        }
      }}
      aria-label="Toggle 3D resume cover open or closed"
      className="relative w-full h-[380px] sm:h-[440px] rounded-3xl glass-panel neon-border-dual overflow-hidden cursor-pointer"
    >
      <SceneCanvas camera={{ position: [0, 0, 5.1], fov: 42 }}>
        {({ reducedMotion }) => (
          <>
            <ambientLight intensity={0.45} />
            <pointLight position={[-3, 3, 4]} intensity={24} color="#FF2638" />
            <pointLight position={[3, -2, 4]} intensity={24} color="#1769FF" />
            <ResumeDocument3D isOpen={isOpen} reducedMotion={reducedMotion} />
          </>
        )}
      </SceneCanvas>
    </div>
  );
}
