import React, { Suspense, useState, useEffect, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { NetworkCore3D } from './NetworkCore3D';
import { FallbackCanvas } from './FallbackCanvas';

interface AISystemsCoreProps {
  className?: string;
  isHovered?: boolean;
}

export const AISystemsCore: React.FC<AISystemsCoreProps> = ({ className = '', isHovered = false }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isWebGLAvailable, setIsWebGLAvailable] = useState<boolean | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check WebGL support
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      setIsWebGLAvailable(!!gl);
    } catch {
      setIsWebGLAvailable(false);
    }

    // Check reduced motion preference
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(motionQuery.matches);
    const handleMotionChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    motionQuery.addEventListener('change', handleMotionChange);

    // Pause rendering when canvas is outside viewport
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      motionQuery.removeEventListener('change', handleMotionChange);
      observer.disconnect();
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  // If WebGL is not supported or user prefers reduced motion, render FallbackCanvas
  if (isWebGLAvailable === false || prefersReducedMotion) {
    return (
      <div ref={containerRef} className={`relative ${className}`}>
        <FallbackCanvas />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative w-full h-full min-h-[380px] lg:min-h-[480px] select-none ${className}`}
      aria-label="Interactive 3D AI Systems Core visual"
    >
      {/* Ambient background glow behind 3D canvas */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-accent-cyan/5 rounded-full blur-[100px] pointer-events-none" />

      {isVisible && (
        <Suspense fallback={<FallbackCanvas />}>
          <Canvas
            camera={{ position: [0, 0, 4.2], fov: 45 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            dpr={[1, 2]}
            className="w-full h-full"
          >
            <ambientLight intensity={0.6} />
            <pointLight position={[10, 10, 10]} intensity={1.2} color="#ffffff" />
            <pointLight position={[-10, -10, -5]} intensity={0.8} color="#00f0a8" />
            <pointLight position={[0, 5, -10]} intensity={0.6} color="#00d2ff" />
            
            <NetworkCore3D mousePos={mousePos} isHovered={isHovered} />
          </Canvas>
        </Suspense>
      )}

      {/* Floating System Metadata Badge */}
      <div className="absolute bottom-4 right-4 z-10 flex items-center gap-2 px-3 py-1.5 rounded-full bg-background-elevated/80 border border-background-border backdrop-blur-md text-[11px] font-mono text-text-secondary">
        <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
        <span>SYS.CORE: ACTIVE</span>
      </div>
    </div>
  );
};
