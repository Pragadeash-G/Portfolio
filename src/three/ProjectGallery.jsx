import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import SceneCanvas from './SceneCanvas';

function ProjectCoreMesh({ visualMode = 'thermal-drone', accent = 'crimson', reducedMotion = false }) {
  const groupRef = useRef();
  const ringRef = useRef();
  const accentHex = accent === 'crimson' ? '#FF2638' : accent === 'cyan' ? '#00D9FF' : '#1769FF';
  const secondaryHex = accent === 'crimson' ? '#1769FF' : '#FF2638';

  useFrame((state, delta) => {
    if (reducedMotion || !groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.45;
    groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.6) * 0.14;
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.7;
    }
  });

  return (
    <Float speed={reducedMotion ? 0 : 1.8} floatIntensity={0.4}>
      <group ref={groupRef}>
        {visualMode === 'thermal-drone' && (
          <>
            {/* Drone quad-core geometry */}
            <mesh>
              <octahedronGeometry args={[0.92, 1]} />
              <meshStandardMaterial
                color="#e2e8f0"
                metalness={0.92}
                roughness={0.14}
                emissive={accentHex}
                emissiveIntensity={0.35}
              />
            </mesh>
            {[
              [1.2, 0.25, 1.2],
              [-1.2, 0.25, 1.2],
              [1.2, 0.25, -1.2],
              [-1.2, 0.25, -1.2],
            ].map((pos, idx) => (
              <mesh key={idx} position={pos} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.35, 0.04, 12, 32]} />
                <meshStandardMaterial
                  color={accentHex}
                  emissive={accentHex}
                  emissiveIntensity={2}
                  toneMapped={false}
                />
              </mesh>
            ))}
          </>
        )}

        {visualMode === 'iot-telemetry' && (
          <>
            <mesh position={[-0.65, 0, 0]}>
              <boxGeometry args={[0.85, 1.25, 0.32]} />
              <meshStandardMaterial
                color="#181b24"
                metalness={0.85}
                roughness={0.2}
                emissive="#1769FF"
                emissiveIntensity={0.45}
              />
            </mesh>
            <mesh position={[0.65, 0, 0]}>
              <boxGeometry args={[0.85, 1.25, 0.32]} />
              <meshStandardMaterial
                color="#181b24"
                metalness={0.85}
                roughness={0.2}
                emissive="#00D9FF"
                emissiveIntensity={0.45}
              />
            </mesh>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.06, 0.06, 1.3, 16]} />
              <meshStandardMaterial
                color="#FF2638"
                emissive="#FF2638"
                emissiveIntensity={2.2}
                toneMapped={false}
              />
            </mesh>
          </>
        )}

        {visualMode === 'agent-mesh' && (
          <>
            <mesh>
              <icosahedronGeometry args={[0.85, 0]} />
              <meshStandardMaterial
                color="#00D9FF"
                emissive="#1769FF"
                emissiveIntensity={1.1}
                wireframe
              />
            </mesh>
            <mesh scale={0.55}>
              <dodecahedronGeometry args={[1, 0]} />
              <meshStandardMaterial
                color="#ffffff"
                metalness={0.95}
                roughness={0.1}
                emissive="#00D9FF"
                emissiveIntensity={0.5}
              />
            </mesh>
          </>
        )}

        {visualMode === 'fullstack-grid' && (
          <>
            <mesh position={[0, 0.45, 0]}>
              <boxGeometry args={[1.5, 0.28, 1.1]} />
              <meshStandardMaterial color="#e2e8f0" metalness={0.9} roughness={0.15} />
            </mesh>
            <mesh position={[0, 0, 0]}>
              <boxGeometry args={[1.5, 0.28, 1.1]} />
              <meshStandardMaterial
                color="#FF2638"
                emissive="#FF2638"
                emissiveIntensity={0.8}
                metalness={0.8}
                roughness={0.2}
              />
            </mesh>
            <mesh position={[0, -0.45, 0]}>
              <boxGeometry args={[1.5, 0.28, 1.1]} />
              <meshStandardMaterial
                color="#1769FF"
                emissive="#1769FF"
                emissiveIntensity={0.8}
                metalness={0.8}
                roughness={0.2}
              />
            </mesh>
          </>
        )}

        {visualMode === 'api-core' && (
          <>
            <mesh>
              <torusKnotGeometry args={[0.72, 0.2, 100, 16]} />
              <meshStandardMaterial
                color="#e2e8f0"
                metalness={0.95}
                roughness={0.1}
                emissive="#1769FF"
                emissiveIntensity={0.4}
              />
            </mesh>
          </>
        )}

        <mesh ref={ringRef} rotation={[Math.PI / 3, 0.2, 0]}>
          <torusGeometry args={[1.65, 0.02, 12, 96]} />
          <meshStandardMaterial
            color={secondaryHex}
            emissive={secondaryHex}
            emissiveIntensity={2}
            toneMapped={false}
          />
        </mesh>
      </group>
    </Float>
  );
}

export default function ProjectGallery({ activeProject, compact = false }) {
  return (
    <div
      className={`relative w-full ${
        compact ? 'h-56 sm:h-64' : 'h-72 sm:h-80'
      } rounded-2xl overflow-hidden bg-[#08090e]/80 border border-white/10`}
    >
      <SceneCanvas camera={{ position: [0, 0.4, 4.4], fov: 42 }}>
        {({ reducedMotion }) => (
          <>
            <ambientLight intensity={0.4} />
            <pointLight position={[-3, 3, 4]} intensity={20} color="#FF2638" />
            <pointLight position={[3, -2, 4]} intensity={20} color="#1769FF" />
            <ProjectCoreMesh
              visualMode={activeProject?.visualMode || 'thermal-drone'}
              accent={activeProject?.accent || 'crimson'}
              reducedMotion={reducedMotion}
            />
            <OrbitControls enableZoom={false} enablePan={false} />
          </>
        )}
      </SceneCanvas>
    </div>
  );
}
