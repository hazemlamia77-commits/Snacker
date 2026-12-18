import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function GoldenArch() {
  const group = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.16;
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.45) * 0.08;
      group.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.09;
    }
    if (ring.current) ring.current.rotation.z += delta * 0.12;
  });

  const gold = <meshStandardMaterial color="#d5a45d" metalness={0.72} roughness={0.24} emissive="#5b2d12" emissiveIntensity={0.16} />;
  const blue = <meshStandardMaterial color="#174d78" metalness={0.45} roughness={0.3} />;

  return (
    <group ref={group} rotation={[0.08, -0.35, 0]} scale={0.82}>
      <mesh position={[0, 0.45, 0]}>
        <torusGeometry args={[1.22, 0.14, 20, 96, Math.PI]} />
        {gold}
      </mesh>
      <mesh position={[-1.22, -0.48, 0]}>
        <boxGeometry args={[0.28, 1.85, 0.3]} />
        {gold}
      </mesh>
      <mesh position={[1.22, -0.48, 0]}>
        <boxGeometry args={[0.28, 1.85, 0.3]} />
        {gold}
      </mesh>
      <mesh position={[-1.22, -1.43, 0]}>
        <boxGeometry args={[0.52, 0.16, 0.52]} />
        {gold}
      </mesh>
      <mesh position={[1.22, -1.43, 0]}>
        <boxGeometry args={[0.52, 0.16, 0.52]} />
        {gold}
      </mesh>
      <mesh position={[0, 1.69, 0]} rotation={[0, 0, 0]}>
        <boxGeometry args={[2.95, 0.16, 0.34]} />
        {gold}
      </mesh>
      <mesh ref={ring} position={[0, 0.1, -0.28]} rotation={[0.2, 0.2, 0]}>
        <torusGeometry args={[1.72, 0.025, 8, 96]} />
        {blue}
      </mesh>
      {[-1.75, 1.75].map((x) => (
        <mesh key={x} position={[x, 0.65, -0.1]}>
          <sphereGeometry args={[0.07, 16, 16]} />
          <meshStandardMaterial color="#f2cf8b" emissive="#d5a45d" emissiveIntensity={0.7} />
        </mesh>
      ))}
    </group>
  );
}

export default function HeroScene() {
  return (
    <div className="hero-scene" aria-hidden="true">
      <Canvas camera={{ position: [0, 0.1, 5.4], fov: 42 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }}>
        <ambientLight intensity={1.4} />
        <directionalLight position={[3, 4, 5]} intensity={3.2} color="#ffe2ad" />
        <pointLight position={[-3, -1, 2]} intensity={2} color="#3b77a8" />
        <GoldenArch />
      </Canvas>
    </div>
  );
}
