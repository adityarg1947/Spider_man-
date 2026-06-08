'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

// A component that handles the custom shader lines and particle movement
function WebNet() {
  const pointsRef = useRef<THREE.Points>(null);
  const lineRef = useRef<THREE.LineSegments>(null);
  const { mouse, viewport } = useThree();

  const count = 100;
  
  // Generate random particles inside a sphere
  const [positions, velocities, originalPositions] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const orig = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 3.5 * Math.cbrt(Math.random()); // spread radius
      
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;

      orig[i * 3] = x;
      orig[i * 3 + 1] = y;
      orig[i * 3 + 2] = z;

      vel[i * 3] = (Math.random() - 0.5) * 0.02;
      vel[i * 3 + 1] = (Math.random() - 0.5) * 0.02;
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.02;
    }
    return [pos, vel, orig];
  }, []);

  // Set up lines between close points
  useFrame((state) => {
    if (!pointsRef.current || !lineRef.current) return;

    const time = state.clock.getElapsedTime();
    const posAttr = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute;
    const array = posAttr.array as Float32Array;

    // Track mouse position in 3D space
    const targetX = (mouse.x * viewport.width) / 2;
    const targetY = (mouse.y * viewport.height) / 2;

    // Move points slightly and interact with mouse
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      // Small organic drift
      array[i3] = originalPositions[i3] + Math.sin(time * 0.2 + i) * 0.4;
      array[i3 + 1] = originalPositions[i3 + 1] + Math.cos(time * 0.25 + i * 2) * 0.4;
      array[i3 + 2] = originalPositions[i3 + 2] + Math.sin(time * 0.15 + i * 3) * 0.4;

      // Mouse pull effect (attract points when mouse is active)
      const dx = targetX - array[i3];
      const dy = targetY - array[i3 + 1];
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < 3) {
        const pull = (3 - dist) * 0.15;
        array[i3] += dx * pull;
        array[i3 + 1] += dy * pull;
      }
    }
    posAttr.needsUpdate = true;

    // Rebuild line connections based on updated positions
    const linePositions: number[] = [];
    const maxDistance = 1.8;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const x1 = array[i3];
      const y1 = array[i3 + 1];
      const z1 = array[i3 + 2];

      for (let j = i + 1; j < count; j++) {
        const j3 = j * 3;
        const x2 = array[j3];
        const y2 = array[j3 + 1];
        const z2 = array[j3 + 2];

        const dist = Math.sqrt(
          (x1 - x2) * (x1 - x2) +
          (y1 - y2) * (y1 - y2) +
          (z1 - z2) * (z1 - z2)
        );

        if (dist < maxDistance) {
          linePositions.push(x1, y1, z1);
          linePositions.push(x2, y2, z2);
        }
      }
    }

    lineRef.current.geometry.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(linePositions, 3)
    );
    lineRef.current.geometry.attributes.position.needsUpdate = true;

    // Slow spin the whole group
    pointsRef.current.rotation.y = time * 0.02;
    pointsRef.current.rotation.x = time * 0.01;
    lineRef.current.rotation.y = time * 0.02;
    lineRef.current.rotation.x = time * 0.01;
  });

  return (
    <group>
      {/* Glow Points */}
      <Points ref={pointsRef} positions={positions} stride={3}>
        <PointMaterial
          transparent
          color="#ff003c"
          size={0.08}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </Points>

      {/* Network Connection Lines */}
      <lineSegments ref={lineRef}>
        <bufferGeometry />
        <lineBasicMaterial
          color="#00d2ff"
          transparent
          opacity={0.35}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
    </group>
  );
}

export default function WebStructure() {
  return (
    <div className="absolute inset-0 z-10 w-full h-full pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1.5} />
        <WebNet />
      </Canvas>
    </div>
  );
}
