import React, { Component, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { useSceneActive } from '../hooks/useSceneActive';
import { useReducedMotion } from '../hooks/useReducedMotion';

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <div className="w-full h-full flex items-center justify-center bg-[#0a0b10]/60 rounded-2xl border border-white/10">
            <span className="font-mono text-xs text-softgrey tracking-widest uppercase">
              3D Viewport Standby
            </span>
          </div>
        )
      );
    }
    return this.props.children;
  }
}

export function ProceduralStudioEnvironment() {
  return (
    <Environment resolution={64} frames={1}>
      <group rotation={[-Math.PI / 3, 0, 1]}>
        <Lightformer
          form="rect"
          intensity={3.5}
          color="#FF2638"
          scale={[10, 4, 1]}
          position={[-6, 4, 4]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={3.5}
          color="#1769FF"
          scale={[10, 4, 1]}
          position={[6, -3, 4]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="circle"
          intensity={2.4}
          color="#00D9FF"
          scale={5}
          position={[0, 7, -4]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="ring"
          intensity={2.2}
          color="#ffffff"
          scale={6}
          position={[0, 2, 8]}
          target={[0, 0, 0]}
        />
      </group>
    </Environment>
  );
}

export default function SceneCanvas({
  children,
  camera = { position: [0, 0, 6], fov: 45 },
  className = '',
  fallback = null,
  withEnvironment = true,
  rootMargin = '120px 0px',
  glProps = {},
}) {
  const { containerRef, inView, active, isMobile } = useSceneActive(rootMargin);
  const reducedMotion = useReducedMotion();

  return (
    <div ref={containerRef} className={`relative w-full h-full ${className}`}>
      <WebGLErrorBoundary fallback={fallback}>
        {inView ? (
          <Canvas
            dpr={isMobile ? [1, 1.15] : [1, 1.5]}
            camera={camera}
            frameloop={active && !reducedMotion ? 'always' : 'demand'}
            gl={{
              antialias: !isMobile,
              alpha: true,
              powerPreference: 'high-performance',
              ...glProps,
            }}
            style={{ width: '100%', height: '100%' }}
          >
            <Suspense fallback={null}>
              {withEnvironment && <ProceduralStudioEnvironment />}
              {typeof children === 'function'
                ? children({ active, isMobile, reducedMotion })
                : children}
            </Suspense>
          </Canvas>
        ) : (
          fallback || <div className="w-full h-full" />
        )}
      </WebGLErrorBoundary>
    </div>
  );
}
