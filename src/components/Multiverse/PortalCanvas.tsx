'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

interface VortexProps {
  scrollProgress: number;
}

function PortalVortex({ scrollProgress }: VortexProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const particleCount = 2000;

  // Generate spiral positions
  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    const cols = new Float32Array(particleCount * 3);
    const colorInside = new THREE.Color('#9333ea'); // purple core
    const colorOutside = new THREE.Color('#00d2ff'); // cyan outer

    for (let i = 0; i < particleCount; i++) {
      // Spiral math
      const i3 = i * 3;
      const r = Math.pow(Math.random(), 1.5) * 4.5;
      const spinAngle = r * 3.5;
      const branchAngle = ((i % 3) * 2 * Math.PI) / 3;

      pos[i3] = Math.cos(branchAngle + spinAngle) * r;
      pos[i3 + 1] = (Math.random() - 0.5) * 0.4 * (4.5 - r); // flatten vortex
      pos[i3 + 2] = Math.sin(branchAngle + spinAngle) * r;

      // Color interpolation from core to outer edge
      const mixedColor = colorInside.clone().lerp(colorOutside, r / 4.5);
      cols[i3] = mixedColor.r;
      cols[i3 + 1] = mixedColor.g;
      cols[i3 + 2] = mixedColor.b;
    }
    return [pos, cols];
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const time = state.clock.getElapsedTime();

    // Spin speed accelerates on scroll progress
    const spinMultiplier = 1 + scrollProgress * 3;
    pointsRef.current.rotation.y = time * 0.08 * spinMultiplier;

    // Zoom depth of portal based on scroll
    // Move the portal mesh closer to the camera (along Z) as scroll progress increases
    pointsRef.current.position.z = scrollProgress * 4.5;
  });

  return (
    <Points ref={pointsRef} positions={positions} colors={colors} stride={3}>
      <PointMaterial
        transparent
        vertexColors
        size={0.05}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
}

export default function PortalCanvas({ scrollProgress }: VortexProps) {
  return (
    <div className="absolute inset-0 w-full h-full z-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 2, 6], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.8} />
        <PortalVortex scrollProgress={scrollProgress} />
      </Canvas>
    </div>
  );
}
