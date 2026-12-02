import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import SceneCanvas from './SceneCanvas';

function MetallicTrophy({ shape = 'cup', accent = 'crimson', reducedMotion = false }) {
  const groupRef = useRef();
  const ringRef = useRef();

  const accentHex =
    accent === 'crimson' ? '#FF2638' : accent === 'cyan' ? '#00D9FF' : '#1769FF';

  useFrame((state, delta) => {
    if (reducedMotion || !groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.55;
    groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.7) * 0.08;
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.45;
    }
  });

  return (
    <Float speed={reducedMotion ? 0 : 1.7} floatIntensity={0.45}>
      <group ref={groupRef}>
        {/* Pedestal */}
        <mesh position={[0, -1.15, 0]}>
          <cylinderGeometry args={[0.72, 0.92, 0.34, 32]} />
          <meshStandardMaterial color="#181b24" metalness={0.9} roughness={0.22} />
        </mesh>
        <mesh position={[0, -0.92, 0]}>
          <cylinderGeometry args={[0.55, 0.7, 0.14, 32]} />
          <meshStandardMaterial
            color={accentHex}
            emissive={accentHex}
            emissiveIntensity={1.6}
            toneMapped={false}
          />
        </mesh>

        {shape === 'cup' && (
          <group position={[0, 0.1, 0]}>
            <mesh position={[0, -0.65, 0]}>
              <cylinderGeometry args={[0.16, 0.28, 0.65, 24]} />
              <meshStandardMaterial color="#f1f5f9" metalness={0.96} roughness={0.08} />
            </mesh>
            <mesh position={[0, 0.12, 0]}>
              <cylinderGeometry args={[0.75, 0.34, 1.05, 32]} />
              <meshStandardMaterial
                color="#f8fafc"
                metalness={0.98}
                roughness={0.07}
                envMapIntensity={2.2}
              />
            </mesh>
            <mesh position={[-0.75, 0.25, 0]} rotation={[0, 0, Math.PI / 2]}>
              <torusGeometry args={[0.28, 0.055, 12, 32, Math.PI]} />
              <meshStandardMaterial color="#FF2638" metalness={0.9} roughness={0.15} />
            </mesh>
            <mesh position={[0.75, 0.25, 0]} rotation={[0, 0, -Math.PI / 2]}>
              <torusGeometry args={[0.28, 0.055, 12, 32, Math.PI]} />
              <meshStandardMaterial color="#1769FF" metalness={0.9} roughness={0.15} />
            </mesh>
          </group>
        )}

        {shape === 'prism' && (
          <group position={[0, 0.15, 0]}>
            <mesh>
              <octahedronGeometry args={[0.92, 0]} />
              <meshStandardMaterial
                color="#e2e8f0"
                metalness={0.97}
                roughness={0.08}
                envMapIntensity={2.3}
              />
            </mesh>
            <mesh scale={1.15}>
              <octahedronGeometry args={[0.92, 0]} />
              <meshStandardMaterial
                color={accentHex}
                emissive={accentHex}
                emissiveIntensity={1.2}
                wireframe
              />
            </mesh>
          </group>
        )}

        {shape === 'medal' && (
          <group position={[0, 0.12, 0]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.82, 0.82, 0.16, 48]} />
              <meshStandardMaterial
                color="#f8fafc"
                metalness={0.98}
                roughness={0.09}
                envMapIntensity={2.2}
              />
            </mesh>
            <mesh>
              <torusGeometry args={[0.88, 0.055, 16, 64]} />
              <meshStandardMaterial
                color={accentHex}
                emissive={accentHex}
                emissiveIntensity={2}
                toneMapped={false}
              />
            </mesh>
          </group>
        )}

        {shape === 'shield' && (
          <group position={[0, 0.15, 0]}>
            <mesh>
              <dodecahedronGeometry args={[0.85, 0]} />
              <meshStandardMaterial
                color="#f1f5f9"
                metalness={0.96}
                roughness={0.09}
                envMapIntensity={2.2}
              />
            </mesh>
            <mesh rotation={[0.4, 0.4, 0]}>
              <torusGeometry args={[1.15, 0.04, 14, 64]} />
              <meshStandardMaterial
                color="#FF2638"
                emissive="#FF2638"
                emissiveIntensity={2}
                toneMapped={false}
              />
            </mesh>
          </group>
        )}

        {/* Glowing halo ring */}
        <mesh ref={ringRef} position={[0, 0.1, 0]} rotation={[Math.PI / 2.4, 0.25, 0]}>
          <torusGeometry args={[1.45, 0.022, 12, 96]} />
          <meshStandardMaterial
            color={accentHex}
            emissive={accentHex}
            emissiveIntensity={2.4}
            toneMapped={false}
          />
        </mesh>
      </group>
    </Float>
  );
}

export default function TrophyScene({ activeAchievement }) {
  return (
    <div className="relative w-full h-[340px] sm:h-[400px] rounded-3xl glass-panel neon-border-dual overflow-hidden">
      <SceneCanvas camera={{ position: [0, 0.35, 4.6], fov: 44 }}>
        {({ reducedMotion }) => (
          <>
            <ambientLight intensity={0.35} />
            <pointLight position={[-4, 4, 4]} intensity={25} color="#FF2638" />
            <pointLight position={[4, 2, 4]} intensity={25} color="#1769FF" />
            <pointLight position={[0, -3, 3]} intensity={14} color="#00D9FF" />
            <MetallicTrophy
              shape={activeAchievement?.trophyShape || 'cup'}
              accent={activeAchievement?.accent || 'crimson'}
              reducedMotion={reducedMotion}
            />
            <OrbitControls enableZoom={false} enablePan={false} />
          </>
        )}
      </SceneCanvas>
    </div>
  );
}
