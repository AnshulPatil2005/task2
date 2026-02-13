import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

interface EquipmentModelProps {
  modelPath: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  autoRotate?: boolean;
  rotationSpeed?: number;
  float?: boolean;
}

export const EquipmentModel: React.FC<EquipmentModelProps> = ({
  modelPath,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  autoRotate = true,
  rotationSpeed = 0.5,
  float = false,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const floatRef = useRef(0);

  // For now, we'll create a placeholder geometry since we don't have actual .glb models
  // In production, you would use: const { scene } = useGLTF(modelPath);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    if (autoRotate) {
      groupRef.current.rotation.y += delta * rotationSpeed;
    }

    if (float) {
      floatRef.current += delta;
      groupRef.current.position.y = position[1] + Math.sin(floatRef.current) * 0.2;
    }
  });

  // Placeholder: Create a dumbbell-like shape using primitive geometries
  // In production, replace this with actual GLTF loading
  return (
    <group ref={groupRef} position={position} rotation={rotation} scale={scale}>
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.05, 0.05, 1.5, 16]} />
        <meshStandardMaterial
          color="#ff3b30"
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
      <mesh position={[-0.8, 0, 0]} castShadow>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshStandardMaterial
          color="#ff9500"
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>
      <mesh position={[0.8, 0, 0]} castShadow>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshStandardMaterial
          color="#ff9500"
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>
    </group>
  );
};
