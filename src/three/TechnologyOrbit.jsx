import React, { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import SceneCanvas from './SceneCanvas';
import { skillCategories, skillsList } from '../data/skills';

function OrbitNode({
  skill,
  radius,
  angle,
  accent,
  isSelected,
  isHighlighted,
  onSelect,
  onHover,
}) {
  const [hovered, setHovered] = useState(false);

  const pos = useMemo(() => {
    return [Math.cos(angle) * radius, 0, Math.sin(angle) * radius];
  }, [angle, radius]);

  const active = hovered || isSelected;

  return (
    <group position={pos}>
      <mesh
        onClick={(e) => {
          e.stopPropagation();
          onSelect(skill);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          onHover(skill);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          onHover(null);
          document.body.style.cursor = 'auto';
        }}
        scale={active ? 1.5 : isHighlighted ? 1.15 : 0.9}
      >
        <sphereGeometry args={[0.14, 20, 20]} />
        <meshStandardMaterial
          color={active ? '#ffffff' : accent}
          emissive={accent}
          emissiveIntensity={active ? 3.2 : isHighlighted ? 1.6 : 0.7}
          toneMapped={false}
        />
      </mesh>

      {/* Lightweight crisp floating label */}
      <Html
        center
        distanceFactor={9.5}
        style={{
          pointerEvents: 'auto',
        }}
      >
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelect(skill);
          }}
          onMouseEnter={() => {
            setHovered(true);
            onHover(skill);
          }}
          onMouseLeave={() => {
            setHovered(false);
            onHover(null);
          }}
          className={`px-2 py-0.5 rounded-md font-mono text-[10px] tracking-wider whitespace-nowrap transition-all duration-200 border backdrop-blur-md ${
            active
              ? 'scale-125 bg-[#101116]/95 text-white border-[#00D9FF] shadow-[0_0_16px_rgba(0,217,255,0.45)]'
              : isHighlighted
                ? 'bg-[#0a0b10]/85 text-white/95 border-white/25 hover:scale-115'
                : 'bg-[#0a0b10]/45 text-white/40 border-white/10'
          }`}
        >
          {skill.name}
        </button>
      </Html>
    </group>
  );
}

function OrbitRingGroup({
  category,
  skills,
  selectedSkill,
  activeCategory,
  onSelect,
  onHover,
  paused,
  reducedMotion,
}) {
  const groupRef = useRef();

  useFrame((_, delta) => {
    if (!groupRef.current || paused || reducedMotion) return;
    groupRef.current.rotation.y += delta * category.orbitSpeed;
  });

  const isCatHighlighted = activeCategory === 'all' || activeCategory === category.id;

  return (
    <group rotation={category.tilt}>
      {/* Torus orbit track */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[category.orbitRadius, 0.011, 10, 120]} />
        <meshStandardMaterial
          color={category.accent}
          emissive={category.accent}
          emissiveIntensity={isCatHighlighted ? 1.5 : 0.35}
          transparent
          opacity={isCatHighlighted ? 0.55 : 0.16}
          toneMapped={false}
        />
      </mesh>

      {/* Rotating nodes */}
      <group ref={groupRef}>
        {skills.map((skill, index) => {
          const angle = (index / skills.length) * Math.PI * 2;
          return (
            <OrbitNode
              key={skill.id}
              skill={skill}
              radius={category.orbitRadius}
              angle={angle}
              accent={category.accent}
              isSelected={selectedSkill?.id === skill.id}
              isHighlighted={isCatHighlighted}
              onSelect={onSelect}
              onHover={onHover}
            />
          );
        })}
      </group>
    </group>
  );
}

function CoreAndConstellation({
  selectedSkill,
  activeCategory,
  onSelect,
  onHover,
  paused,
  reducedMotion,
  isMobile,
}) {
  const earthCoreRef = useRef();
  const earthGridRef = useRef();
  const atmosphereRef = useRef();

  useFrame((state, delta) => {
    if (reducedMotion) return;
    // Continuous Earth-like planetary spin on its tilted axis
    if (earthCoreRef.current) {
      earthCoreRef.current.rotation.y += delta * 0.42;
    }
    if (earthGridRef.current) {
      earthGridRef.current.rotation.y += delta * 0.42;
    }
    if (atmosphereRef.current) {
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 1.8) * 0.035;
      atmosphereRef.current.scale.setScalar(pulse);
    }
  });

  const grouped = useMemo(() => {
    return skillCategories.map((cat) => ({
      category: cat,
      skills: skillsList.filter((s) => s.categoryId === cat.id),
    }));
  }, []);

  return (
    <group scale={isMobile ? 0.68 : 0.92}>
      {/* Earth-Tilted Spinning Technology Globe (23.4° axial tilt) */}
      <group rotation={[0.08, 0, -0.408]}>
        {/* Dark Metallic Planetary Core */}
        <mesh ref={earthCoreRef}>
          <sphereGeometry args={[0.82, 36, 36]} />
          <meshStandardMaterial
            color="#0b1736"
            emissive="#1769FF"
            emissiveIntensity={0.75}
            metalness={0.85}
            roughness={0.22}
          />
        </mesh>

        {/* Glowing Latitude / Longitude Cyber-Earth Grid */}
        <mesh ref={earthGridRef} scale={1.03}>
          <sphereGeometry args={[0.84, 24, 18]} />
          <meshStandardMaterial
            color="#00D9FF"
            emissive="#00D9FF"
            emissiveIntensity={1.5}
            wireframe
            transparent
            opacity={0.75}
            toneMapped={false}
          />
        </mesh>

        {/* Equatorial Crimson Energy Ring */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.06, 0.018, 12, 84]} />
          <meshStandardMaterial
            color="#FF2638"
            emissive="#FF2638"
            emissiveIntensity={2.2}
            toneMapped={false}
          />
        </mesh>

        {/* Atmospheric Rim Halo */}
        <mesh ref={atmosphereRef}>
          <sphereGeometry args={[0.96, 32, 32]} />
          <meshBasicMaterial
            color="#00D9FF"
            transparent
            opacity={0.14}
            side={THREE.BackSide}
          />
        </mesh>
      </group>

      {/* Orbital Category Rings */}
      {grouped.map(({ category, skills }) => (
        <OrbitRingGroup
          key={category.id}
          category={category}
          skills={skills}
          selectedSkill={selectedSkill}
          activeCategory={activeCategory}
          onSelect={onSelect}
          onHover={onHover}
          paused={paused}
          reducedMotion={reducedMotion}
        />
      ))}
    </group>
  );
}

export default function TechnologyOrbit({
  selectedSkill,
  activeCategory,
  onSelectSkill,
}) {
  const [hoveredSkill, setHoveredSkill] = useState(null);

  return (
    <div className="relative w-full h-[460px] sm:h-[540px] lg:h-[600px] rounded-3xl glass-panel neon-border-dual overflow-hidden">
      {hoveredSkill && (
        <div className="absolute top-4 left-4 z-10 pointer-events-none px-3 py-1.5 rounded-lg bg-[#050505]/75 border border-[#00D9FF]/40">
          <span className="font-mono text-xs text-white">
            {hoveredSkill.name}
          </span>
        </div>
      )}

      <SceneCanvas
        camera={{ position: [0, 4.4, 10.6], fov: 46 }}
        withEnvironment={false}
      >
        {({ isMobile, reducedMotion }) => (
          <>
            <ambientLight intensity={0.45} />
            <pointLight position={[0, 0, 0]} intensity={25} color="#FF2638" distance={14} />
            <pointLight position={[6, 5, 6]} intensity={18} color="#1769FF" distance={18} />
            <pointLight position={[-6, -4, 4]} intensity={14} color="#00D9FF" distance={16} />

            <CoreAndConstellation
              selectedSkill={selectedSkill}
              activeCategory={activeCategory}
              onSelect={onSelectSkill}
              onHover={setHoveredSkill}
              paused={Boolean(hoveredSkill)}
              reducedMotion={reducedMotion}
              isMobile={isMobile}
            />

            <OrbitControls
              enableZoom={false}
              enablePan={false}
              rotateSpeed={0.65}
              autoRotate={!hoveredSkill && !reducedMotion}
              autoRotateSpeed={0.35}
            />
          </>
        )}
      </SceneCanvas>
    </div>
  );
}
