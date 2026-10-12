import React, { useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Icosahedron, MeshDistortMaterial, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

const CoreShape = () => {
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame((state, delta) => {
    // Base rotation
    meshRef.current.rotation.x += delta * 0.2;
    meshRef.current.rotation.y += delta * 0.3;
    
    // Interactive mouse rotation tracking
    meshRef.current.rotation.x += (state.mouse.y * 0.5 - meshRef.current.rotation.x) * 0.05;
    meshRef.current.rotation.y += (state.mouse.x * 0.5 - meshRef.current.rotation.y) * 0.05;

    // Scroll reaction (spins violently on the Z axis when scrolling)
    const scrollTarget = window.scrollY * 0.02;
    meshRef.current.rotation.z += (scrollTarget - meshRef.current.rotation.z) * 0.1;
  });

  return (
    <Icosahedron ref={meshRef} args={[1, 1]} scale={1.8}>
      <meshBasicMaterial color="#f59e0b" wireframe={true} transparent opacity={0.5} />
    </Icosahedron>
  );
};

const InnerCore = () => {
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame((state, delta) => {
    meshRef.current.rotation.x -= delta * 0.5;
    meshRef.current.rotation.y -= delta * 0.1;
    
    // Scroll reaction for inner core (spins opposite direction)
    const scrollTarget = -(window.scrollY * 0.03);
    meshRef.current.rotation.z += (scrollTarget - meshRef.current.rotation.z) * 0.1;
  });

  return (
    <Icosahedron ref={meshRef} args={[0.6, 0]}>
      <MeshDistortMaterial
        color="#f59e0b"
        attach="material"
        distort={0.5}
        speed={3}
        transparent
        opacity={0.9}
        wireframe
      />
    </Icosahedron>
  );
}

export const WireframeCore: React.FC = () => {
  return (
    <div className="w-full h-full min-h-[300px] cursor-grab active:cursor-grabbing">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <CoreShape />
        <InnerCore />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
    </div>
  );
};
