import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, RoundedBox, Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

/* ============================================================
   1. HERO 3D SUSPENDED ROBOTIC GRIPPER ARM + ORANGE CORE MODULE
   ============================================================ */
function IndustrialGripperArm({
  pointer,
}: {
  pointer: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const rigRef = useRef<THREE.Group>(null);
  const cubeRef = useRef<THREE.Group>(null);
  const jawLeftRef = useRef<THREE.Group>(null);
  const jawRightRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (rigRef.current) {
      const targetRotY = pointer.current.x * 0.28 + Math.sin(t * 0.4) * 0.08;
      const targetRotZ = pointer.current.x * 0.06;
      rigRef.current.rotation.y = THREE.MathUtils.lerp(rigRef.current.rotation.y, targetRotY, delta * 3);
      rigRef.current.rotation.z = THREE.MathUtils.lerp(rigRef.current.rotation.z, targetRotZ, delta * 3);
      rigRef.current.position.y = Math.sin(t * 1.1) * 0.08 + 0.55;
    }
    if (cubeRef.current) {
      cubeRef.current.rotation.z = Math.sin(t * 0.8) * 0.04;
    }
    if (jawLeftRef.current && jawRightRef.current) {
      const grip = Math.sin(t * 0.9) * 0.03;
      jawLeftRef.current.rotation.z = 0.22 + grip;
      jawRightRef.current.rotation.z = -0.22 - grip;
    }
  });

  const steel = '#A8ADB2';
  const darkMetal = '#26292C';
  const orange = '#FF5511';

  return (
    <group position={[0.25, -0.35, 0]}>
      {/* Suspended Robotic Gripper Assembly */}
      <group ref={rigRef} position={[0, 0.55, 0]}>
        {/* Upper Telescopic Shaft */}
        <mesh position={[0, 2.35, 0]}>
          <cylinderGeometry args={[0.22, 0.25, 2.4, 28]} />
          <meshStandardMaterial color={steel} metalness={0.85} roughness={0.22} />
        </mesh>

        {/* Orange Coiled Power Cable */}
        {[0, 0.22, 0.44, 0.66, 0.88, 1.1].map((y, i) => (
          <mesh key={i} position={[0.42, 1.45 + y, -0.1]} rotation={[Math.PI / 2.2, 0.15, 0]}>
            <torusGeometry args={[0.16, 0.042, 12, 24]} />
            <meshStandardMaterial color={orange} roughness={0.35} metalness={0.15} />
          </mesh>
        ))}

        {/* Piston Collar */}
        <mesh position={[0, 1.05, 0]}>
          <cylinderGeometry args={[0.38, 0.34, 0.38, 28]} />
          <meshStandardMaterial color={darkMetal} metalness={0.7} roughness={0.35} />
        </mesh>

        {/* Actuator Head Crossbar */}
        <RoundedBox args={[1.5, 0.26, 0.46]} radius={0.08} smoothness={4} position={[0, 0.72, 0]}>
          <meshStandardMaterial color={darkMetal} metalness={0.75} roughness={0.32} />
        </RoundedBox>

        {/* Left Steel Claw Jaw */}
        <group ref={jawLeftRef} position={[-0.62, 0.6, 0]}>
          <mesh position={[-0.14, -0.58, 0]} rotation={[0, 0, -0.2]}>
            <boxGeometry args={[0.14, 1.15, 0.2]} />
            <meshStandardMaterial color={steel} metalness={0.88} roughness={0.2} />
          </mesh>
          <mesh position={[0.04, -1.16, 0]} rotation={[0, 0, 0.65]}>
            <boxGeometry args={[0.12, 0.48, 0.2]} />
            <meshStandardMaterial color={darkMetal} metalness={0.75} roughness={0.3} />
          </mesh>
        </group>

        {/* Right Steel Claw Jaw */}
        <group ref={jawRightRef} position={[0.62, 0.6, 0]}>
          <mesh position={[0.14, -0.58, 0]} rotation={[0, 0, 0.2]}>
            <boxGeometry args={[0.14, 1.15, 0.2]} />
            <meshStandardMaterial color={steel} metalness={0.88} roughness={0.2} />
          </mesh>
          <mesh position={[-0.04, -1.16, 0]} rotation={[0, 0, -0.65]}>
            <boxGeometry args={[0.12, 0.48, 0.2]} />
            <meshStandardMaterial color={darkMetal} metalness={0.75} roughness={0.3} />
          </mesh>
        </group>

        {/* Held Sleek Hardware Core Cube with Glowing Orange Faceplate */}
        <group ref={cubeRef} position={[0, -0.35, 0]} rotation={[0.18, -0.32, 0.08]}>
          <RoundedBox args={[1.18, 1.12, 0.96]} radius={0.14} smoothness={5} castShadow>
            <meshStandardMaterial color="#3A3E42" metalness={0.72} roughness={0.28} />
          </RoundedBox>
          <RoundedBox args={[0.92, 0.86, 0.12]} radius={0.1} smoothness={4} position={[0, 0, 0.46]}>
            <meshStandardMaterial
              color={orange}
              emissive={orange}
              emissiveIntensity={0.65}
              roughness={0.25}
              metalness={0.1}
            />
          </RoundedBox>
          {/* Inner dark badge stripe */}
          <RoundedBox args={[0.56, 0.12, 0.04]} radius={0.02} position={[0, 0.24, 0.53]}>
            <meshStandardMaterial color="#18191B" roughness={0.4} metalness={0.5} />
          </RoundedBox>
        </group>
      </group>

      {/* Bottom Industrial Hardware Cases Resting Below */}
      <group position={[0, -1.78, 0]}>
        <RoundedBox args={[1.1, 0.44, 0.88]} radius={0.08} position={[-1.35, 0.05, 0.2]} rotation={[0.12, 0.35, -0.14]}>
          <meshStandardMaterial color="#4A4E52" metalness={0.7} roughness={0.32} />
        </RoundedBox>
        <RoundedBox args={[1.15, 0.48, 0.92]} radius={0.08} position={[0.05, -0.04, 0.55]} rotation={[0.08, -0.18, 0.05]}>
          <meshStandardMaterial color="#363A3E" metalness={0.78} roughness={0.26} />
        </RoundedBox>
        <RoundedBox args={[0.98, 0.42, 0.82]} radius={0.08} position={[1.4, 0.08, 0.1]} rotation={[0.1, -0.45, 0.18]}>
          <meshStandardMaterial color="#555A5F" metalness={0.68} roughness={0.35} />
        </RoundedBox>
        {/* Subtle orange edge accent */}
        <mesh position={[-0.78, 0.06, 0.58]}>
          <boxGeometry args={[0.06, 0.28, 0.36]} />
          <meshStandardMaterial color={orange} emissive={orange} emissiveIntensity={0.4} />
        </mesh>
      </group>
    </group>
  );
}

export function IndustrialHeroArmScene() {
  const pointer = useRef({ x: 0, y: 0 });

  return (
    <div
      className="ind-hero-canvas-wrap"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointer.current = {
          x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
          y: -(((e.clientY - rect.top) / rect.height) * 2 - 1),
        };
      }}
      onMouseLeave={() => {
        pointer.current = { x: 0, y: 0 };
      }}
    >
      <Canvas camera={{ position: [0, 0.2, 6.2], fov: 40 }} dpr={[1, 2]}>
        <ambientLight intensity={0.65} />
        <directionalLight position={[5, 8, 6]} intensity={1.6} />
        <directionalLight position={[-5, 2, 4]} intensity={0.6} color="#FFFFFF" />
        <pointLight position={[0.2, 0.2, 2.5]} intensity={1.8} color="#FF5511" distance={6} />
        <IndustrialGripperArm pointer={pointer} />
        <Environment preset="studio" />
      </Canvas>
    </div>
  );
}

/* ============================================================
   2. 3D CAD WIREFRAME MULTI-AXIS ROBOTIC ARM (BLUEPRINT SECTION)
   ============================================================ */
function WireframeRobotArmMesh() {
  const groupRef = useRef<THREE.Group>(null);
  const upperRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.2 + Math.sin(t * 0.5) * 0.12;
    }
    if (upperRef.current) {
      upperRef.current.rotation.z = -0.35 + Math.sin(t * 0.8) * 0.1;
    }
  });

  const wireMat = {
    color: '#FFFFFF',
    wireframe: true,
    transparent: true,
    opacity: 0.62,
  };

  return (
    <group ref={groupRef} position={[0, -1.25, 0]}>
      {/* Circular Precision Base Table */}
      <mesh position={[0, 0.12, 0]}>
        <cylinderGeometry args={[1.65, 1.85, 0.24, 24]} />
        <meshBasicMaterial {...wireMat} opacity={0.35} />
      </mesh>
      <mesh position={[0, 0.42, 0]}>
        <cylinderGeometry args={[0.72, 0.88, 0.48, 16]} />
        <meshBasicMaterial {...wireMat} />
      </mesh>

      {/* Orange Joint Core Accent */}
      <mesh position={[0, 0.82, 0]}>
        <sphereGeometry args={[0.22, 16, 16]} />
        <meshBasicMaterial color="#FF5511" />
      </mesh>

      {/* Lower Boom Arm */}
      <group position={[0, 0.82, 0]} rotation={[0, 0, 0.36]}>
        <mesh position={[0, 0.95, 0]}>
          <boxGeometry args={[0.42, 1.9, 0.42]} />
          <meshBasicMaterial {...wireMat} />
        </mesh>

        {/* Elbow Joint */}
        <group ref={upperRef} position={[0, 1.9, 0]}>
          <mesh>
            <cylinderGeometry args={[0.26, 0.26, 0.56, 16]} />
            <meshBasicMaterial color="#FF5511" wireframe />
          </mesh>

          {/* Upper Forearm Boom */}
          <mesh position={[0.92, 0.18, 0]} rotation={[0, 0, -1.35]}>
            <boxGeometry args={[0.3, 1.85, 0.3]} />
            <meshBasicMaterial {...wireMat} />
          </mesh>

          {/* Wrist + End Effector */}
          <group position={[1.82, 0.36, 0]}>
            <mesh>
              <octahedronGeometry args={[0.24, 0]} />
              <meshBasicMaterial color="#FF5511" />
            </mesh>
            <mesh position={[0.26, -0.22, 0]}>
              <boxGeometry args={[0.08, 0.45, 0.24]} />
              <meshBasicMaterial {...wireMat} />
            </mesh>
            <mesh position={[-0.02, -0.22, 0]}>
              <boxGeometry args={[0.08, 0.45, 0.24]} />
              <meshBasicMaterial {...wireMat} />
            </mesh>
          </group>
        </group>
      </group>

      {/* Floating CAD Orbit Rings */}
      <Float speed={1.4} floatIntensity={0.2}>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 1.4, 0]}>
          <torusGeometry args={[2.35, 0.015, 8, 64]} />
          <meshBasicMaterial color="#FFFFFF" transparent opacity={0.24} />
        </mesh>
      </Float>
    </group>
  );
}

export function BlueprintRobotScene() {
  return (
    <div className="ind-blueprint-canvas-wrap">
      <Canvas camera={{ position: [0.4, 1.15, 6.4], fov: 38 }} dpr={[1, 2]}>
        <WireframeRobotArmMesh />
        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
    </div>
  );
}
