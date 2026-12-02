import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import SceneCanvas from './SceneCanvas';
import FloatingSphere from './FloatingSphere';

function BackgroundField({ isMobile = false, reducedMotion = false, scrollProgressRef }) {
  const fieldRef = useRef();
  const geoGroupRef = useRef();

  const { positions, colors } = useMemo(() => {
    const count = isMobile ? 160 : 340;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const cRed = new THREE.Color('#FF2638');
    const cBlue = new THREE.Color('#1769FF');
    const cCyan = new THREE.Color('#00D9FF');

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 26;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 16;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 16 - 3;

      const pick = i % 3 === 0 ? cRed : i % 3 === 1 ? cBlue : cCyan;
      col[i * 3] = pick.r;
      col[i * 3 + 1] = pick.g;
      col[i * 3 + 2] = pick.b;
    }
    return { positions: pos, colors: col };
  }, [isMobile]);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const scrollProgress = scrollProgressRef?.current || 0;
    if (fieldRef.current) {
      fieldRef.current.rotation.y += delta * 0.025;
      fieldRef.current.position.y = -scrollProgress * 2.5;
    }
    if (geoGroupRef.current) {
      geoGroupRef.current.rotation.z += delta * 0.05;
    }
    // Subtle camera parallax + scroll zoom
    const targetCamX = state.pointer.x * 0.35;
    const targetCamY = state.pointer.y * 0.25;
    const targetCamZ = 6.2 - Math.min(scrollProgress * 2.2, 1.4);
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetCamX, 0.04);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetCamY, 0.04);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetCamZ, 0.05);
    state.camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <points ref={fieldRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={positions.length / 3}
            array={positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={colors.length / 3}
            array={colors}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={isMobile ? 0.045 : 0.038}
          vertexColors
          transparent
          opacity={0.65}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      {/* Subtle geometric polyhedra in background depth */}
      <group ref={geoGroupRef}>
        <mesh position={[-5.2, 2.3, -4.5]} rotation={[0.5, 0.7, 0]}>
          <tetrahedronGeometry args={[0.55, 0]} />
          <meshStandardMaterial
            color="#FF2638"
            wireframe
            transparent
            opacity={0.25}
          />
        </mesh>
        <mesh position={[-4.5, -2.5, -5.2]} rotation={[0.2, 0.4, 0.8]}>
          <octahedronGeometry args={[0.65, 0]} />
          <meshStandardMaterial
            color="#1769FF"
            wireframe
            transparent
            opacity={0.25}
          />
        </mesh>
        <mesh position={[4.8, 2.8, -5.8]} rotation={[0.9, 0.2, 0.4]}>
          <icosahedronGeometry args={[0.7, 0]} />
          <meshStandardMaterial
            color="#00D9FF"
            wireframe
            transparent
            opacity={0.2}
          />
        </mesh>
      </group>
    </>
  );
}

export default function HeroScene({ scrollProgressRef }) {
  return (
    <SceneCanvas
      camera={{ position: [0, 0, 6.2], fov: 46 }}
      rootMargin="200px 0px"
      fallback={
        <div className="w-full h-full flex items-center justify-center">
          <div className="w-64 h-64 rounded-full bg-gradient-to-tr from-[#FF2638]/25 via-[#1769FF]/20 to-[#00D9FF]/25 blur-2xl animate-pulse" />
        </div>
      }
    >
      {({ isMobile, reducedMotion }) => (
        <>
          <ambientLight intensity={0.35} />
          <pointLight position={[-4, 3, 4]} intensity={32} color="#FF2638" distance={15} />
          <pointLight position={[4, -2, 4]} intensity={32} color="#1769FF" distance={15} />
          <pointLight position={[0, 4, 2]} intensity={14} color="#00D9FF" distance={12} />
          <BackgroundField
            isMobile={isMobile}
            reducedMotion={reducedMotion}
            scrollProgressRef={scrollProgressRef}
          />
          <FloatingSphere
            isMobile={isMobile}
            reducedMotion={reducedMotion}
            scrollProgressRef={scrollProgressRef}
          />
        </>
      )}
    </SceneCanvas>
  );
}
