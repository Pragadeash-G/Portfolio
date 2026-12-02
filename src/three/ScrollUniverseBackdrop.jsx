import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useReducedMotion } from '../hooks/useReducedMotion';

const GATE_COUNT = 8;
const GATE_SPACING = 14;

function QuantumTunnel({ scrollProgressRef, warpRef, isMobile = false, reducedMotion = false }) {
  const starsRef = useRef();
  const gatesGroupRef = useRef();
  const prevScrollRef = useRef(0);
  const velocityRef = useRef(0);

  const { positions, colors } = useMemo(() => {
    const count = isMobile ? 120 : 260;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const cRed = new THREE.Color('#FF2638');
    const cBlue = new THREE.Color('#1769FF');
    const cCyan = new THREE.Color('#00D9FF');

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 3.2 + Math.random() * 10.5;
      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = Math.sin(angle) * radius;
      pos[i * 3 + 2] = -Math.random() * (GATE_COUNT * GATE_SPACING + 20) + 12;

      const pick = i % 3 === 0 ? cRed : i % 3 === 1 ? cBlue : cCyan;
      col[i * 3] = pick.r;
      col[i * 3 + 1] = pick.g;
      col[i * 3 + 2] = pick.b;
    }
    return { positions: pos, colors: col };
  }, [isMobile]);

  const gates = useMemo(() => {
    return Array.from({ length: GATE_COUNT }, (_, idx) => {
      const z = -idx * GATE_SPACING - 6;
      const color = idx % 3 === 0 ? '#FF2638' : idx % 3 === 1 ? '#1769FF' : '#00D9FF';
      const secondary = idx % 2 === 0 ? '#1769FF' : '#FF2638';
      return { idx, z, color, secondary };
    });
  }, []);

  useFrame((state, delta) => {
    if (reducedMotion) return;

    const progress = scrollProgressRef?.current || 0;
    const warpActive = Boolean(warpRef?.current);
    const scrollDelta = Math.abs(progress - prevScrollRef.current);
    prevScrollRef.current = progress;

    const targetVelocity = warpActive ? 2.2 : Math.min(scrollDelta * 100, 1.2);
    velocityRef.current = THREE.MathUtils.lerp(velocityRef.current, targetVelocity, 0.12);

    const maxZ = -(GATE_COUNT - 1) * GATE_SPACING;
    const targetCamZ = 4 + progress * maxZ;
    const targetCamX = Math.sin(progress * Math.PI * 2) * 0.8 + state.pointer.x * 0.45;
    const targetCamY = Math.cos(progress * Math.PI * 2) * 0.45 + state.pointer.y * 0.35;

    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetCamZ, 0.08);
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetCamX, 0.06);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetCamY, 0.06);

    state.camera.lookAt(
      Math.sin(progress * Math.PI * 2) * 0.35,
      Math.cos(progress * Math.PI * 2) * 0.2,
      state.camera.position.z - 12
    );

    if (starsRef.current) {
      starsRef.current.rotation.z += delta * (0.04 + velocityRef.current * 0.22);
    }

    if (gatesGroupRef.current) {
      gatesGroupRef.current.children.forEach((gate, i) => {
        gate.rotation.z += delta * (i % 2 === 0 ? 0.14 : -0.14) * (1 + velocityRef.current * 1.8);
      });
    }
  });

  return (
    <>
      <points ref={starsRef}>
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
          size={isMobile ? 0.1 : 0.085}
          vertexColors
          transparent
          opacity={0.5}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      <group ref={gatesGroupRef}>
        {gates.map((g) => (
          <group key={g.idx} position={[0, 0, g.z]}>
            <mesh>
              <torusGeometry args={[5.4, 0.025, 8, 56]} />
              <meshBasicMaterial color={g.color} transparent opacity={0.24} />
            </mesh>
            <mesh rotation={[0, 0, Math.PI / 6]}>
              <torusGeometry args={[6.6, 0.016, 6, 6]} />
              <meshBasicMaterial color={g.secondary} transparent opacity={0.16} />
            </mesh>
          </group>
        ))}
      </group>
    </>
  );
}

export default function ScrollUniverseBackdrop({ scrollProgressRef, warpRef }) {
  const reducedMotion = useReducedMotion();
  const [tabVisible, setTabVisible] = useState(
    typeof document !== 'undefined' ? !document.hidden : true
  );
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check, { passive: true });
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    const onVis = () => setTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  if (reducedMotion) return null;

  return (
    <div aria-hidden="true" className="fixed inset-0 z-0 pointer-events-none opacity-80">
      <Canvas
        dpr={[1, 1]}
        camera={{ position: [0, 0, 4], fov: 56, near: 0.1, far: 140 }}
        frameloop={tabVisible ? 'always' : 'demand'}
        gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
      >
        <QuantumTunnel
          scrollProgressRef={scrollProgressRef}
          warpRef={warpRef}
          isMobile={isMobile}
          reducedMotion={reducedMotion}
        />
      </Canvas>
    </div>
  );
}
