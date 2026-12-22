import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import logoCircle from '../../assets/ahp-logo-circle.jpg';

function EmblemMesh() {
  const groupRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const orbitRingRef = useRef<THREE.Mesh>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const scrollRef = useRef(0);

  const discTexture = useMemo(() => {
    const tex = new THREE.TextureLoader().load(logoCircle);
    tex.center.set(0.5, 0.5);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onScroll = () => {
      scrollRef.current = Math.min(window.scrollY / 700, 1.5);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useFrame((state, delta) => {
    const grp = groupRef.current;
    if (!grp) return;
    const t = state.clock.elapsedTime;
    const targetY = Math.sin(t * 0.35) * 0.28 + pointerRef.current.x * 0.48 + scrollRef.current * 0.55;
    const targetX = Math.cos(t * 0.25) * 0.1 + pointerRef.current.y * 0.28 + scrollRef.current * 0.18;

    grp.rotation.y = THREE.MathUtils.lerp(grp.rotation.y, targetY, 0.06);
    grp.rotation.x = THREE.MathUtils.lerp(grp.rotation.x, targetX, 0.06);

    if (outerRingRef.current) {
      outerRingRef.current.rotation.x += delta * 0.24;
      outerRingRef.current.rotation.y -= delta * 0.18;
    }
    if (orbitRingRef.current) {
      orbitRingRef.current.rotation.z += delta * 0.16;
    }
  });

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  return (
    <Float speed={1.2} rotationIntensity={0.18} floatIntensity={0.28}>
      <group
        ref={groupRef}
        position={[isMobile ? 0 : 2.95, isMobile ? 1.25 : 0.12, 0]}
        scale={isMobile ? 0.56 : 0.78}
      >
        <mesh rotation={[Math.PI / 2, Math.PI / 2, 0]}>
          <cylinderGeometry args={[1.38, 1.38, 0.16, 64]} />
          <meshStandardMaterial attach="material-0" color="#C8A97E" metalness={0.92} roughness={0.22} />
          <meshStandardMaterial attach="material-1" map={discTexture} metalness={0.65} roughness={0.28} />
          <meshStandardMaterial attach="material-2" map={discTexture} metalness={0.65} roughness={0.28} />
        </mesh>

        <mesh>
          <torusGeometry args={[1.42, 0.055, 24, 96]} />
          <meshStandardMaterial color="#C8A97E" metalness={0.92} roughness={0.22} />
        </mesh>

        <mesh ref={outerRingRef}>
          <torusGeometry args={[1.88, 0.032, 20, 96]} />
          <meshStandardMaterial color="#D8DCE2" metalness={0.95} roughness={0.16} />
        </mesh>

        <mesh ref={orbitRingRef} rotation={[Math.PI / 3.2, Math.PI / 5, 0]}>
          <torusGeometry args={[2.26, 0.018, 16, 96]} />
          <meshStandardMaterial color="#C8A97E" metalness={0.9} roughness={0.22} />
        </mesh>
      </group>
    </Float>
  );
}

export function HeroEmblemScene() {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  return (
    <div className="absolute inset-0 pointer-events-none z-[5]" aria-hidden="true">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 7.6], fov: 42 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.6} color="#F5F0E8" />
        <directionalLight position={[5, 6, 5]} intensity={2.2} color="#FFDFB0" />
        <directionalLight position={[-6, 2, -3]} intensity={1.3} color="#88A8D8" />
        <EmblemMesh />
        <Sparkles count={isMobile ? 45 : 120} scale={[14, 7, 5]} size={2.3} speed={0.35} color="#DCC39F" opacity={0.65} />
        <Environment preset="studio" />
      </Canvas>
    </div>
  );
}
