import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, PerspectiveCamera } from '@react-three/drei';

interface Scene3DProps {
  children: React.ReactNode;
  cameraPosition?: [number, number, number];
  enableControls?: boolean;
  className?: string;
}

export const Scene3D: React.FC<Scene3DProps> = ({
  children,
  cameraPosition = [0, 0, 5],
  enableControls = false,
  className = '',
}) => {
  return (
    <Canvas
      className={className}
      shadows
      gl={{ alpha: true, antialias: true }}
    >
      <PerspectiveCamera makeDefault position={cameraPosition} fov={50} />

      <ambientLight intensity={0.5} />
      <spotLight
        position={[10, 10, 10]}
        angle={0.15}
        penumbra={1}
        intensity={1}
        castShadow
      />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ff3b30" />
      <pointLight position={[10, -10, 10]} intensity={0.5} color="#ff9500" />

      <Suspense fallback={null}>
        <Environment preset="sunset" />
        {children}
      </Suspense>

      {enableControls && (
        <OrbitControls
          enableZoom={true}
          enablePan={false}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 1.5}
        />
      )}
    </Canvas>
  );
};
