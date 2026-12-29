import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, Float, RoundedBox, Sphere, Cylinder } from '@react-three/drei';
import * as THREE from 'three';

function CuteRobot() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      // Gentle floating animation
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.1;
    }
  });

  return (
    <group ref={groupRef} scale={[1.2, 1.2, 1.2]} position={[0, -0.5, 0]}>
      {/* Head */}
      <group position={[0, 1.8, 0]}>
        {/* Main Head Casing */}
        <RoundedBox args={[2.2, 1.6, 1.8]} radius={0.4} smoothness={4}>
          <meshStandardMaterial color="#ffffff" metalness={0.1} roughness={0.2} />
        </RoundedBox>

        {/* Black Face Screen */}
        <RoundedBox args={[1.9, 1.0, 1.85]} radius={0.2} smoothness={4} position={[0, 0, 0.05]}>
          <meshStandardMaterial color="#050505" metalness={0.8} roughness={0.1} />
        </RoundedBox>

        {/* Left Eye */}
        <Sphere args={[0.25, 32, 32]} position={[-0.45, 0, 1.0]}>
          <meshBasicMaterial color="#00F0FF" />
        </Sphere>
        {/* Left Eye Glow */}
        <Sphere args={[0.35, 32, 32]} position={[-0.45, 0, 0.95]}>
          <meshBasicMaterial color="#00F0FF" transparent opacity={0.3} />
        </Sphere>

        {/* Right Eye */}
        <Sphere args={[0.25, 32, 32]} position={[0.45, 0, 1.0]}>
          <meshBasicMaterial color="#00F0FF" />
        </Sphere>
        {/* Right Eye Glow */}
        <Sphere args={[0.35, 32, 32]} position={[0.45, 0, 0.95]}>
          <meshBasicMaterial color="#00F0FF" transparent opacity={0.3} />
        </Sphere>

        {/* Left Ear Piece */}
        <Cylinder args={[0.4, 0.4, 0.3, 32]} position={[-1.2, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <meshStandardMaterial color="#333333" metalness={0.7} roughness={0.3} />
        </Cylinder>

        {/* Right Ear Piece */}
        <Cylinder args={[0.4, 0.4, 0.3, 32]} position={[1.2, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <meshStandardMaterial color="#333333" metalness={0.7} roughness={0.3} />
        </Cylinder>
      </group>

      {/* Neck */}
      <Cylinder args={[0.3, 0.3, 0.4, 32]} position={[0, 0.85, 0]}>
        <meshStandardMaterial color="#111111" metalness={0.9} roughness={0.2} />
      </Cylinder>

      {/* Body */}
      <group position={[0, 0, 0]}>
        <RoundedBox args={[1.8, 1.6, 1.2]} radius={0.3} smoothness={4}>
          <meshStandardMaterial color="#eeeeee" metalness={0.2} roughness={0.3} />
        </RoundedBox>
        
        {/* Chest Plate Detail */}
        <RoundedBox args={[1.2, 0.8, 1.25]} radius={0.1} smoothness={4} position={[0, 0.1, 0]}>
          <meshStandardMaterial color="#cccccc" metalness={0.5} roughness={0.2} />
        </RoundedBox>
        
        {/* Chest Light */}
        <Sphere args={[0.15, 32, 32]} position={[0, 0.1, 0.65]}>
          <meshBasicMaterial color="#0070F3" />
        </Sphere>
      </group>

      {/* Left Arm */}
      <group position={[-1.3, 0.2, 0]} rotation={[0, 0, 0.3]}>
        {/* Shoulder */}
        <Sphere args={[0.35, 32, 32]}>
          <meshStandardMaterial color="#333333" metalness={0.8} roughness={0.2} />
        </Sphere>
        {/* Upper Arm */}
        <Cylinder args={[0.2, 0.2, 0.8, 16]} position={[0, -0.6, 0]}>
          <meshStandardMaterial color="#ffffff" metalness={0.2} roughness={0.2} />
        </Cylinder>
        {/* Hand */}
        <Sphere args={[0.25, 32, 32]} position={[0, -1.1, 0]}>
          <meshStandardMaterial color="#111111" metalness={0.9} roughness={0.1} />
        </Sphere>
      </group>

      {/* Right Arm */}
      <group position={[1.3, 0.2, 0]} rotation={[0, 0, -0.3]}>
        {/* Shoulder */}
        <Sphere args={[0.35, 32, 32]}>
          <meshStandardMaterial color="#333333" metalness={0.8} roughness={0.2} />
        </Sphere>
        {/* Upper Arm */}
        <Cylinder args={[0.2, 0.2, 0.8, 16]} position={[0, -0.6, 0]}>
          <meshStandardMaterial color="#ffffff" metalness={0.2} roughness={0.2} />
        </Cylinder>
        {/* Hand */}
        <Sphere args={[0.25, 32, 32]} position={[0, -1.1, 0]}>
          <meshStandardMaterial color="#111111" metalness={0.9} roughness={0.1} />
        </Sphere>
      </group>

      {/* Left Leg */}
      <group position={[-0.5, -1.2, 0]}>
        {/* Upper Leg */}
        <Cylinder args={[0.25, 0.25, 0.8, 16]} position={[0, -0.2, 0]}>
          <meshStandardMaterial color="#ffffff" metalness={0.2} roughness={0.2} />
        </Cylinder>
        {/* Foot */}
        <RoundedBox args={[0.7, 0.3, 0.8]} radius={0.1} smoothness={4} position={[0, -0.7, 0.1]}>
          <meshStandardMaterial color="#333333" metalness={0.8} roughness={0.2} />
        </RoundedBox>
      </group>

      {/* Right Leg */}
      <group position={[0.5, -1.2, 0]}>
        {/* Upper Leg */}
        <Cylinder args={[0.25, 0.25, 0.8, 16]} position={[0, -0.2, 0]}>
          <meshStandardMaterial color="#ffffff" metalness={0.2} roughness={0.2} />
        </Cylinder>
        {/* Foot */}
        <RoundedBox args={[0.7, 0.3, 0.8]} radius={0.1} smoothness={4} position={[0, -0.7, 0.1]}>
          <meshStandardMaterial color="#333333" metalness={0.8} roughness={0.2} />
        </RoundedBox>
      </group>

    </group>
  );
}

export default function Hero3DRobot() {
  return (
    <div style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0, zIndex: 3 }}>
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} />
        <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#00F0FF" />
        
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
          <CuteRobot />
        </Float>
        
        <Environment preset="city" />
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
    </div>
  );
}
