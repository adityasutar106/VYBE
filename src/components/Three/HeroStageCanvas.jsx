import { Component, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useReducedMotion } from 'framer-motion';

function ArchitecturalRings() {
  const outerRingRef = useRef(null);
  const innerRingRef = useRef(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (outerRingRef.current) {
      outerRingRef.current.rotation.x = 1.18 + Math.sin(t * 0.22) * 0.08;
      outerRingRef.current.rotation.z = t * 0.05;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.x = 1.05 + Math.cos(t * 0.18) * 0.06;
      innerRingRef.current.rotation.y = t * 0.04;
    }
  });

  return (
    <group position={[2.4, 0.15, -1.6]}>
      <mesh ref={outerRingRef}>
        <torusGeometry args={[2.35, 0.008, 16, 120]} />
        <meshBasicMaterial color="#a50032" transparent opacity={0.18} />
      </mesh>
      <mesh ref={innerRingRef}>
        <torusGeometry args={[1.65, 0.006, 16, 100]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.08} />
      </mesh>
    </group>
  );
}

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
      return this.props.fallback || null;
    }
    return this.props.children;
  }
}

export function HeroStageCanvas() {
  const prefersReduced = useReducedMotion();

  const canUseWebGL = useMemo(() => {
    if (typeof window === 'undefined' || prefersReduced) return false;
    try {
      const canvas = document.createElement('canvas');
      return Boolean(
        window.WebGLRenderingContext &&
          (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
      );
    } catch {
      return false;
    }
  }, [prefersReduced]);

  if (!canUseWebGL) {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-burgundy/25"
      />
    );
  }

  return (
    <div aria-hidden="true" className="absolute inset-0 pointer-events-none opacity-85">
      <WebGLErrorBoundary
        fallback={<div className="absolute inset-0 bg-burgundy/25" />}
      >
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 5.5], fov: 50 }}
          gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
        >
          <ArchitecturalRings />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
