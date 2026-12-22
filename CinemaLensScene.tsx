import { useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import * as THREE from 'three';

function LensAssembly() {
  const groupRef = useRef<THREE.Group>(null);
  const apertureRef = useRef<THREE.Mesh>(null);
  const haloRef = useRef<THREE.Mesh>(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  useFrame((state, delta) => {
    const grp = groupRef.current;
    if (grp) {
      const targetY = -0.35 + pointerRef.current.x * 0.72 + Math.sin(state.clock.elapsedTime * 0.4) * 0.16;
      const targetX = 0.14 + pointerRef.current.y * 0.35 + Math.cos(state.clock.elapsedTime * 0.3) * 0.08;
      grp.rotation.y = THREE.MathUtils.lerp(grp.rotation.y, targetY, 0.06);
      grp.rotation.x = THREE.MathUtils.lerp(grp.rotation.x, targetX, 0.06);
    }
    if (apertureRef.current) apertureRef.current.rotation.z += delta * 0.35;
    if (haloRef.current) {
      haloRef.current.rotation.z -= delta * 0.2;
      haloRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.28) * 0.35;
    }
  });

  return (
    <group ref={groupRef} rotation={[0.18, -0.45, 0]}>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.8]}>
        <cylinderGeometry args={[1.15, 1.05, 1.2, 48]} />
        <meshStandardMaterial color="#161619" metalness={0.65} roughness={0.42} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.05]}>
        <cylinderGeometry args={[1.24, 1.24, 0.52, 48]} />
        <meshStandardMaterial color="#C8A97E" metalness={0.92} roughness={0.24} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.68]}>
        <cylinderGeometry args={[1.42, 1.22, 1.05, 48, 1, true]} />
        <meshStandardMaterial color="#161619" metalness={0.65} roughness={0.42} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0, 1.2]}>
        <torusGeometry args={[1.42, 0.04, 16, 64]} />
        <meshStandardMaterial color="#C8A97E" metalness={0.92} roughness={0.22} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.08]}>
        <sphereGeometry args={[1.06, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2.6]} />
        <meshPhysicalMaterial color="#1F2B38" metalness={0.1} roughness={0.06} transparent opacity={0.88} reflectivity={1} />
      </mesh>
      <mesh ref={apertureRef} position={[0, 0, 0.35]}>
        <torusGeometry args={[0.62, 0.09, 12, 6]} />
        <meshStandardMaterial color="#0E0E10" metalness={0.9} roughness={0.25} />
      </mesh>
      <mesh ref={haloRef} rotation={[0, 0.4, 0]}>
        <torusGeometry args={[1.95, 0.012, 12, 80]} />
        <meshStandardMaterial color="#C8A97E" metalness={0.92} roughness={0.2} />
      </mesh>
    </group>
  );
}

export function CinemaLensScene() {
  return (
    <div className="relative h-[360px] sm:h-[420px] border hairline bg-obsidian/90 overflow-hidden">
      <div className="light-streak" style={{ animationDelay: '-5s', opacity: 0.3 }} />
      <Canvas dpr={[1, 2]} camera={{ position: [0, 0.35, 6.2], fov: 40 }} gl={{ alpha: true, antialias: true }}>
        <ambientLight intensity={0.5} color="#F5F0E8" />
        <directionalLight position={[4, 4, 5]} intensity={2.1} color="#FFDCA8" />
        <directionalLight position={[-5, 2, -2]} intensity={1.4} color="#76A9E6" />
        <LensAssembly />
        <Environment preset="studio" />
      </Canvas>
      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[10px] tracking-[0.22em] uppercase text-stone/80 pointer-events-none">
        <span>Anamorphic 50mm T1.5 &bull; Brass Barrel</span>
        <span className="text-brass">Scroll &amp; Hover Reactive</span>
      </div>
    </div>
  );
}
