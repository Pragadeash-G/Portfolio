import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Float } from '@react-three/drei';
import * as THREE from 'three';

export default function FloatingSphere({
  scrollProgressRef,
  isMobile = false,
  reducedMotion = false,
}) {
  const rootRef = useRef();
  const sphereRef = useRef();
  const wireRef = useRef();
  const crimsonRingRef = useRef();
  const blueRingRef = useRef();
  const cyanRingRef = useRef();
  const particlesRef = useRef();

  // Procedural particle cloud surrounding the metallic core
  const particlePositions = useMemo(() => {
    const count = isMobile ? 120 : 220;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = 2.1 + Math.random() * 2.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    return positions;
  }, [isMobile]);

  useFrame((state, delta) => {
    if (!rootRef.current) return;
    const t = state.clock.elapsedTime;
    const scrollProgress = scrollProgressRef?.current || 0;
    const targetX = state.pointer.x * 0.45;
    const targetY = state.pointer.y * 0.35;

    if (!reducedMotion) {
      // Smooth mouse parallax + scroll reaction
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetX + scrollProgress * Math.PI * 1.4,
        0.05
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        -targetY + scrollProgress * 0.6,
        0.05
      );

      const scaleTarget = 1 - Math.min(scrollProgress * 0.35, 0.25);
      rootRef.current.scale.setScalar(
        THREE.MathUtils.lerp(rootRef.current.scale.x, scaleTarget, 0.08)
      );

      if (sphereRef.current) {
        sphereRef.current.rotation.y += delta * 0.25;
        sphereRef.current.rotation.z += delta * 0.1;
      }
      if (wireRef.current) {
        wireRef.current.rotation.y -= delta * 0.18;
        wireRef.current.rotation.x += delta * 0.12;
      }
      if (crimsonRingRef.current) {
        crimsonRingRef.current.rotation.z += delta * 0.55;
        crimsonRingRef.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.5) * 0.15;
      }
      if (blueRingRef.current) {
        blueRingRef.current.rotation.z -= delta * 0.45;
        blueRingRef.current.rotation.y = -Math.PI / 4 + Math.cos(t * 0.45) * 0.15;
      }
      if (cyanRingRef.current) {
        cyanRingRef.current.rotation.x += delta * 0.35;
        cyanRingRef.current.rotation.y += delta * 0.3;
      }
      if (particlesRef.current) {
        particlesRef.current.rotation.y += delta * 0.08;
        particlesRef.current.rotation.x = Math.sin(t * 0.2) * 0.08;
      }
    }
  });

  return (
    <group ref={rootRef} position={[isMobile ? 0 : 1.15, isMobile ? 0.2 : 0, 0]}>
      <Float speed={reducedMotion ? 0 : 1.6} rotationIntensity={0.25} floatIntensity={0.45}>
        {/* Main Chrome Metallic Sphere */}
        <mesh ref={sphereRef} castShadow receiveShadow>
          <sphereGeometry args={[isMobile ? 1.15 : 1.42, 40, 40]} />
          <MeshDistortMaterial
            color="#d8dde8"
            metalness={0.96}
            roughness={0.09}
            envMapIntensity={2.1}
            distort={reducedMotion ? 0 : 0.12}
            speed={1.6}
            clearcoat={1}
            clearcoatRoughness={0.08}
          />
        </mesh>

        {/* Outer Geometric Chrome Lattice */}
        <mesh ref={wireRef} scale={isMobile ? 1.24 : 1.54}>
          <icosahedronGeometry args={[1, 2]} />
          <meshStandardMaterial
            color="#1769FF"
            emissive="#1769FF"
            emissiveIntensity={0.45}
            wireframe
            transparent
            opacity={0.18}
          />
        </mesh>

        {/* Glowing Crimson Ring */}
        <mesh ref={crimsonRingRef} rotation={[Math.PI / 3, 0.3, 0]}>
          <torusGeometry args={[isMobile ? 1.68 : 2.08, 0.024, 16, 120]} />
          <meshStandardMaterial
            color="#FF2638"
            emissive="#FF2638"
            emissiveIntensity={2.8}
            toneMapped={false}
          />
        </mesh>

        {/* Glowing Electric Blue Ring */}
        <mesh ref={blueRingRef} rotation={[-Math.PI / 3, -0.45, 0.2]}>
          <torusGeometry args={[isMobile ? 1.88 : 2.34, 0.022, 16, 120]} />
          <meshStandardMaterial
            color="#1769FF"
            emissive="#1769FF"
            emissiveIntensity={2.8}
            toneMapped={false}
          />
        </mesh>

        {/* Subtle Neon Cyan Gyro Ring */}
        <mesh ref={cyanRingRef} rotation={[Math.PI / 2, 0.5, 0]}>
          <torusGeometry args={[isMobile ? 2.08 : 2.6, 0.012, 12, 120]} />
          <meshStandardMaterial
            color="#00D9FF"
            emissive="#00D9FF"
            emissiveIntensity={2.1}
            transparent
            opacity={0.75}
            toneMapped={false}
          />
        </mesh>
      </Float>

      {/* Orbiting Metallic Satellites / Geometric Objects */}
      <Float speed={2.2} floatIntensity={0.8}>
        <mesh position={[-2.4, 1.35, -0.6]} rotation={[0.6, 0.4, 0]}>
          <octahedronGeometry args={[0.18, 0]} />
          <meshStandardMaterial
            color="#FF2638"
            emissive="#FF2638"
            emissiveIntensity={1.4}
            metalness={0.85}
            roughness={0.2}
          />
        </mesh>
      </Float>

      <Float speed={1.9} floatIntensity={0.7}>
        <mesh position={[2.2, -1.45, 0.5]} rotation={[0.2, 0.9, 0.4]}>
          <dodecahedronGeometry args={[0.16, 0]} />
          <meshStandardMaterial
            color="#00D9FF"
            emissive="#1769FF"
            emissiveIntensity={1.5}
            metalness={0.9}
            roughness={0.15}
          />
        </mesh>
      </Float>

      {/* Subtle Core Particles */}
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
          size={isMobile ? 0.028 : 0.024}
          color="#00D9FF"
          transparent
          opacity={0.65}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </group>
  );
}
