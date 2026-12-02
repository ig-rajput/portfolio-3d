import React, { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

interface CoreProps {
  mouse: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
}

const MetallicCyberCore: React.FC<CoreProps> = ({ mouse, reducedMotion }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const lightRef = useRef<THREE.PointLight>(null);

  const { viewport } = useThree();
  const isMobile = viewport.width < 5.5;
  const coreScale = isMobile ? 1.35 : 2.05;
  const sphereSegments = isMobile ? 40 : 64;

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const targetX = (mouse.current.x * Math.PI) / 4;
    const targetY = (mouse.current.y * Math.PI) / 4;
    const clampedDelta = Math.min(delta, 0.05);

    if (meshRef.current) {
      if (!reducedMotion) {
        meshRef.current.rotation.y += clampedDelta * 0.22;
      }
      meshRef.current.rotation.x = THREE.MathUtils.lerp(
        meshRef.current.rotation.x,
        targetY + (reducedMotion ? 0 : Math.sin(t * 0.5) * 0.08),
        0.05
      );
      meshRef.current.rotation.z = THREE.MathUtils.lerp(meshRef.current.rotation.z, targetX * 0.45, 0.05);
    }

    if (ring1Ref.current) {
      if (!reducedMotion) {
        ring1Ref.current.rotation.x += clampedDelta * 0.14;
        ring1Ref.current.rotation.y += clampedDelta * 0.26;
      }
      ring1Ref.current.rotation.z = THREE.MathUtils.lerp(ring1Ref.current.rotation.z, -targetX * 0.25, 0.05);
    }

    if (ring2Ref.current) {
      if (!reducedMotion) {
        ring2Ref.current.rotation.x -= clampedDelta * 0.18;
        ring2Ref.current.rotation.z += clampedDelta * 0.22;
      }
      ring2Ref.current.rotation.y = THREE.MathUtils.lerp(ring2Ref.current.rotation.y, targetY * 0.25, 0.05);
    }

    if (lightRef.current) {
      lightRef.current.position.x = THREE.MathUtils.lerp(lightRef.current.position.x, mouse.current.x * 4, 0.08);
      lightRef.current.position.y = THREE.MathUtils.lerp(lightRef.current.position.y, mouse.current.y * 4, 0.08);
    }
  });

  return (
    <group position={[0, 0, 0]}>
      <pointLight ref={lightRef} position={[0, 0, 4]} intensity={42} distance={12} color="#ffffff" />

      <Float
        speed={reducedMotion ? 0 : 1.6}
        rotationIntensity={reducedMotion ? 0 : 0.45}
        floatIntensity={reducedMotion ? 0 : 0.65}
      >
        <mesh ref={meshRef} scale={coreScale}>
          <sphereGeometry args={[1, sphereSegments, sphereSegments]} />
          <MeshDistortMaterial
            color="#d4d4d8"
            roughness={0.14}
            metalness={0.92}
            distort={reducedMotion ? 0.18 : 0.34}
            speed={reducedMotion ? 0 : 1.2}
            reflectivity={0.9}
            clearcoat={0.3}
            clearcoatRoughness={0.12}
          />
        </mesh>

        <mesh ref={ring1Ref} scale={coreScale * 1.52}>
          <torusGeometry args={[1, 0.011, 16, 96]} />
          <meshStandardMaterial color="#ffffff" metalness={0.95} roughness={0.1} />
        </mesh>

        <mesh ref={ring2Ref} scale={coreScale * 1.82} rotation={[Math.PI / 3, Math.PI / 4, 0]}>
          <torusGeometry args={[1, 0.008, 16, 96]} />
          <meshStandardMaterial color="#888888" metalness={0.9} roughness={0.22} />
        </mesh>
      </Float>
    </group>
  );
};

const CyberDust: React.FC<{ reducedMotion: boolean; isCompact: boolean }> = ({
  reducedMotion,
  isCompact,
}) => {
  const count = isCompact ? 60 : 120;
  const points = useMemo(() => {
    const coords = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = 3.5 + Math.random() * 4.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      coords[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      coords[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      coords[i * 3 + 2] = radius * Math.cos(phi);
    }
    return coords;
  }, [count]);

  const pointsRef = useRef<THREE.Points>(null);

  useFrame((_, delta) => {
    if (pointsRef.current && !reducedMotion) {
      const clampedDelta = Math.min(delta, 0.05);
      pointsRef.current.rotation.y += clampedDelta * 0.025;
      pointsRef.current.rotation.x += clampedDelta * 0.012;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={points} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.032} color="#ffffff" transparent opacity={0.35} sizeAttenuation />
    </points>
  );
};

export const Scene3D: React.FC = () => {
  const mouse = useRef({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isCompact, setIsCompact] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sizeQuery = window.matchMedia('(max-width: 768px)');
    const updateFlags = () => {
      setReducedMotion(motionQuery.matches);
      setIsCompact(sizeQuery.matches);
    };
    updateFlags();
    motionQuery.addEventListener('change', updateFlags);
    sizeQuery.addEventListener('change', updateFlags);
    return () => {
      motionQuery.removeEventListener('change', updateFlags);
      sizeQuery.removeEventListener('change', updateFlags);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    mouse.current = { x, y };
  };

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-auto" onPointerMove={handlePointerMove}>
      <Canvas
        camera={{ position: [0, 0, 6.5], fov: 45 }}
        dpr={isCompact ? [1, 1.5] : [1, 2]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        className="w-full h-full"
      >
        <color attach="background" args={['#000000']} />

        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 6, 4]} intensity={2.2} color="#ffffff" />
        <directionalLight position={[-6, -4, -3]} intensity={1.7} color="#e4e4e7" />
        <directionalLight position={[0, 8, 2]} intensity={0.9} color="#888888" />

        <MetallicCyberCore mouse={mouse} reducedMotion={reducedMotion} />
        <CyberDust reducedMotion={reducedMotion} isCompact={isCompact} />
      </Canvas>
    </div>
  );
};
