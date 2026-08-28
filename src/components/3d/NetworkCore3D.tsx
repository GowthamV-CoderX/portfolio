import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface NetworkCore3DProps {
  mousePos: { x: number; y: number };
  isHovered?: boolean;
}

export const NetworkCore3D: React.FC<NetworkCore3DProps> = ({ mousePos, isHovered = false }) => {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const pulsesRef = useRef<THREE.Points>(null);

  // Define structured node positions representing Data -> Features -> Model Layers -> Inference Decision
  const nodePositions = useMemo(() => [
    // Layer 1: Data Ingestion (Left/Back)
    new THREE.Vector3(-2.2, 0.8, -0.6),
    new THREE.Vector3(-2.4, -0.7, 0.2),
    new THREE.Vector3(-1.8, 1.6, 0.5),
    new THREE.Vector3(-1.9, -1.5, -0.4),

    // Layer 2: Feature Transformation (Mid-Left)
    new THREE.Vector3(-1.1, 0.9, 0.8),
    new THREE.Vector3(-1.2, -0.8, 1.0),
    new THREE.Vector3(-0.9, 1.8, -0.7),
    new THREE.Vector3(-1.0, -1.7, -0.8),

    // Layer 3: Central Intelligence Core (Center)
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0.2, 1.1, 0.3),
    new THREE.Vector3(-0.2, -1.1, -0.3),
    new THREE.Vector3(0.3, 0.2, 1.2),

    // Layer 4: Model Evaluation & Latent Representations (Mid-Right)
    new THREE.Vector3(1.1, 0.8, -0.7),
    new THREE.Vector3(1.2, -0.9, 0.6),
    new THREE.Vector3(1.0, 1.6, 0.7),
    new THREE.Vector3(1.3, -1.5, -0.5),

    // Layer 5: Inference & Deployment Output (Right/Front)
    new THREE.Vector3(2.2, 0.6, 0.4),
    new THREE.Vector3(2.3, -0.7, -0.3),
    new THREE.Vector3(2.0, 1.4, -0.5),
    new THREE.Vector3(2.1, -1.3, 0.6),
  ], []);

  // Compute connections between layers
  const { linePositions, lineColors } = useMemo(() => {
    const positions: number[] = [];
    const colors: number[] = [];

    const emerald = new THREE.Color('#00f0a8');
    const cyan = new THREE.Color('#00d2ff');
    const slate = new THREE.Color('#3b4252');

    // Connect nodes based on proximity and forward pipeline topology
    for (let i = 0; i < nodePositions.length; i++) {
      for (let j = i + 1; j < nodePositions.length; j++) {
        const dist = nodePositions[i].distanceTo(nodePositions[j]);
        if (dist < 1.8) {
          positions.push(
            nodePositions[i].x, nodePositions[i].y, nodePositions[i].z,
            nodePositions[j].x, nodePositions[j].y, nodePositions[j].z
          );

          // Color gradient along the pipeline (X-axis)
          const isCore = nodePositions[i].distanceTo(new THREE.Vector3(0, 0, 0)) < 0.5 || nodePositions[j].distanceTo(new THREE.Vector3(0, 0, 0)) < 0.5;
          const lineColor = isCore ? emerald : (dist < 1.2 ? cyan : slate);

          colors.push(lineColor.r, lineColor.g, lineColor.b);
          colors.push(lineColor.r, lineColor.g, lineColor.b);
        }
      }
    }

    return {
      linePositions: new Float32Array(positions),
      lineColors: new Float32Array(colors)
    };
  }, [nodePositions]);

  // Ambient computational background particles
  const particleCount = 120;
  const particlePositions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 8;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 6;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    return pos;
  }, []);

  // Dynamic pulse particles flowing through the system
  const pulseCount = 30;
  const pulseData = useMemo(() => {
    const points = new Float32Array(pulseCount * 3);
    const velocities: number[] = [];
    for (let i = 0; i < pulseCount; i++) {
      const startNode = nodePositions[Math.floor(Math.random() * nodePositions.length)];
      points[i * 3] = startNode.x;
      points[i * 3 + 1] = startNode.y;
      points[i * 3 + 2] = startNode.z;
      velocities.push(0.01 + Math.random() * 0.02);
    }
    return { points, velocities };
  }, [nodePositions]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    if (groupRef.current) {
      // Smooth interactive parallax to mouse cursor
      const targetRotX = mousePos.y * 0.25;
      const targetRotY = (mousePos.x * 0.35) + time * 0.08 * (isHovered ? 1.4 : 1.0);

      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.05);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.05);

      // Subtle breathing float motion
      groupRef.current.position.y = Math.sin(time * 1.2) * 0.08;
    }

    if (coreRef.current) {
      coreRef.current.rotation.y = time * 0.4;
      coreRef.current.rotation.z = time * 0.2;
      const scale = 1.0 + Math.sin(time * 2.5) * 0.06;
      coreRef.current.scale.set(scale, scale, scale);
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = time * 0.35;
      ring1Ref.current.rotation.y = time * 0.5;
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.x = -time * 0.4;
      ring2Ref.current.rotation.z = time * 0.3;
    }

    if (ring3Ref.current) {
      ring3Ref.current.rotation.y = -time * 0.25;
      ring3Ref.current.rotation.z = -time * 0.45;
    }

    // Animate background particles
    if (particlesRef.current) {
      particlesRef.current.rotation.y = -time * 0.02;
    }

    // Animate dynamic data pulses
    if (pulsesRef.current) {
      const positions = pulsesRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < pulseCount; i++) {
        // Move pulses along X axis (data pipeline trajectory)
        positions[i * 3] += pulseData.velocities[i];
        if (positions[i * 3] > 2.8) {
          positions[i * 3] = -2.8;
          positions[i * 3 + 1] = (Math.random() - 0.5) * 2;
          positions[i * 3 + 2] = (Math.random() - 0.5) * 2;
        }
      }
      pulsesRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central Computational Core (Icosahedron + Shader Glow) */}
      <mesh ref={coreRef} position={[0, 0, 0]}>
        <icosahedronGeometry args={[0.38, 1]} />
        <meshStandardMaterial
          color="#00f0a8"
          emissive="#00f0a8"
          emissiveIntensity={0.8}
          wireframe
          transparent
          opacity={0.85}
        />
      </mesh>

      {/* Inner Solid Glow Core */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.22, 16, 16]} />
        <meshBasicMaterial color="#00f0a8" transparent opacity={0.35} />
      </mesh>

      {/* Concentric Computational Rings (Feature Manifolds) */}
      <mesh ref={ring1Ref} position={[0, 0, 0]}>
        <torusGeometry args={[0.85, 0.012, 16, 64]} />
        <meshBasicMaterial color="#00f0a8" transparent opacity={0.6} />
      </mesh>

      <mesh ref={ring2Ref} position={[0, 0, 0]}>
        <torusGeometry args={[1.35, 0.009, 16, 64]} />
        <meshBasicMaterial color="#00d2ff" transparent opacity={0.4} />
      </mesh>

      <mesh ref={ring3Ref} position={[0, 0, 0]}>
        <torusGeometry args={[1.9, 0.007, 16, 64]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.2} />
      </mesh>

      {/* Neural / Pipeline Node Network Spheres */}
      {nodePositions.map((pos, idx) => {
        const isCoreNeighbor = pos.distanceTo(new THREE.Vector3(0, 0, 0)) < 0.6;
        const isOutput = pos.x > 1.8;
        const color = isCoreNeighbor ? '#00f0a8' : (isOutput ? '#00d2ff' : '#6b7280');
        const size = isCoreNeighbor ? 0.08 : (isOutput ? 0.065 : 0.05);

        return (
          <mesh key={idx} position={pos}>
            <sphereGeometry args={[size, 16, 16]} />
            <meshStandardMaterial
              color={color}
              emissive={color}
              emissiveIntensity={0.6}
              roughness={0.2}
              metalness={0.8}
            />
          </mesh>
        );
      })}

      {/* Interconnection Lines */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={linePositions.length / 3}
            array={linePositions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={lineColors.length / 3}
            array={lineColors}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial
          vertexColors
          transparent
          opacity={0.45}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>

      {/* Dynamic Synaptic Data Pulses */}
      <points ref={pulsesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={pulseCount}
            array={pulseData.points}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.06}
          color="#00f0a8"
          transparent
          opacity={0.9}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Ambient Computational Particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particleCount}
            array={particlePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.035}
          color="#94a3b8"
          transparent
          opacity={0.3}
          sizeAttenuation
        />
      </points>
    </group>
  );
};
