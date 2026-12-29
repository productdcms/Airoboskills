import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

/* ============================================================
   1. HERO 3D MAZE SPHERE + WIREFRAME CAGE + GLOWING PEDESTAL
   ============================================================ */
function HeroMazeSphereMesh({
  pointer,
}: {
  pointer: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const cageRef = useRef<THREE.Mesh>(null);

  const wireGeo = useMemo(() => new THREE.IcosahedronGeometry(1.72, 1), []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      const targetY = pointer.current.x * 0.45 + t * 0.18;
      const targetX = -pointer.current.y * 0.25 + Math.sin(t * 0.5) * 0.06;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, delta * 2.8);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, delta * 2.8);
    }
    if (cageRef.current) {
      cageRef.current.rotation.y = -t * 0.12;
      cageRef.current.rotation.z = t * 0.07;
    }
  });

  return (
    <group position={[0, 0.15, 0]}>
      <Float speed={1.5} rotationIntensity={0.08} floatIntensity={0.32}>
        <group ref={groupRef}>
          {/* Glowing Warm Orange Inner Core */}
          <mesh>
            <sphereGeometry args={[1.16, 40, 40]} />
            <meshStandardMaterial
              color="#F4A159"
              emissive="#F4A159"
              emissiveIntensity={0.9}
              roughness={0.3}
            />
          </mesh>

          {/* Upper Matte White Ceramic Hemisphere Cap */}
          <mesh position={[0, 0.08, 0]} castShadow receiveShadow>
            <sphereGeometry args={[1.38, 48, 32, 0, Math.PI * 2, 0, Math.PI * 0.42]} />
            <meshStandardMaterial color="#F7F6F8" roughness={0.32} metalness={0.04} />
          </mesh>

          {/* Lower Matte White Ceramic Hemisphere Cap */}
          <mesh position={[0, -0.08, 0]} castShadow receiveShadow>
            <sphereGeometry args={[1.38, 48, 32, 0, Math.PI * 2, Math.PI * 0.58, Math.PI * 0.42]} />
            <meshStandardMaterial color="#F2F1F4" roughness={0.34} metalness={0.04} />
          </mesh>

          {/* Equatorial Sculpted Maze Bands */}
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
            <torusGeometry args={[1.34, 0.1, 18, 64, Math.PI * 1.55]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.28} metalness={0.05} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0.4, 0.28]} position={[0, 0.22, 0]}>
            <torusGeometry args={[1.29, 0.075, 16, 64, Math.PI * 1.4]} />
            <meshStandardMaterial color="#EAE9ED" roughness={0.3} metalness={0.06} />
          </mesh>
          <mesh rotation={[Math.PI / 2, -0.5, -0.24]} position={[0, -0.22, 0]}>
            <torusGeometry args={[1.29, 0.075, 16, 64, Math.PI * 1.45]} />
            <meshStandardMaterial color="#EAE9ED" roughness={0.3} metalness={0.06} />
          </mesh>

          {/* Outer Vertical Maze Arc Ribs */}
          {[0, 1.05, 2.1, 3.15, 4.2, 5.25].map((rot, i) => (
            <mesh key={i} rotation={[0, rot, 0]}>
              <torusGeometry args={[1.41, 0.036, 12, 48, Math.PI * 0.36]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.25} metalness={0.08} />
            </mesh>
          ))}

          {/* Dark Slate Precision Ring */}
          <mesh rotation={[Math.PI / 2, 0.18, 0]}>
            <torusGeometry args={[1.56, 0.022, 12, 72]} />
            <meshStandardMaterial color="#303638" roughness={0.35} metalness={0.45} />
          </mesh>

          {/* Thin Geodesic Wireframe Cage */}
          <mesh ref={cageRef} geometry={wireGeo}>
            <meshBasicMaterial color="#9CA3A8" wireframe transparent opacity={0.34} />
          </mesh>
        </group>
      </Float>

      {/* Floating Ceramic White & Glass Orbs */}
      <Float speed={2.1} floatIntensity={0.65}>
        <mesh position={[-1.95, 0.72, 0.55]}>
          <sphereGeometry args={[0.2, 24, 24]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.22} metalness={0.05} />
        </mesh>
      </Float>
      <Float speed={1.8} floatIntensity={0.7}>
        <mesh position={[1.85, 0.92, -0.4]}>
          <sphereGeometry args={[0.16, 24, 24]} />
          <meshPhysicalMaterial
            color="#FFFFFF"
            transmission={0.92}
            thickness={0.4}
            roughness={0.05}
            ior={1.35}
          />
        </mesh>
      </Float>
      <Float speed={2.3} floatIntensity={0.5}>
        <mesh position={[1.65, -0.68, 0.85]}>
          <sphereGeometry args={[0.14, 24, 24]} />
          <meshStandardMaterial color="#303638" roughness={0.25} metalness={0.65} />
        </mesh>
      </Float>
      <Float speed={1.6} floatIntensity={0.55}>
        <mesh position={[-1.55, -0.82, 0.7]}>
          <sphereGeometry args={[0.24, 24, 24]} />
          <meshPhysicalMaterial
            color="#F7F6F8"
            transmission={0.85}
            thickness={0.5}
            roughness={0.08}
            ior={1.32}
          />
        </mesh>
      </Float>
      <Float speed={2.0} floatIntensity={0.6}>
        <mesh position={[-1.1, 1.58, -0.3]}>
          <sphereGeometry args={[0.1, 20, 20]} />
          <meshStandardMaterial
            color="#F4A159"
            emissive="#F4A159"
            emissiveIntensity={0.65}
            roughness={0.25}
          />
        </mesh>
      </Float>

      {/* Recessed Pedestal Ring at Bottom */}
      <group position={[0, -2.02, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} receiveShadow>
          <torusGeometry args={[1.28, 0.19, 20, 64]} />
          <meshStandardMaterial color="#F2F1F4" roughness={0.35} metalness={0.04} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.06, 0]}>
          <circleGeometry args={[1.15, 48]} />
          <meshStandardMaterial
            color="#F4A159"
            emissive="#F4A159"
            emissiveIntensity={0.82}
            roughness={0.3}
          />
        </mesh>
      </group>
    </group>
  );
}

export function HeroMazeSphereScene() {
  const pointer = useRef({ x: 0, y: 0 });

  return (
    <div
      className="compit-hero-canvas-wrap"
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
      <Canvas camera={{ position: [0, 0.1, 6.2], fov: 38 }} dpr={[1, 2]}>
        <ambientLight intensity={0.75} />
        <directionalLight position={[5, 6, 5]} intensity={1.35} castShadow />
        <directionalLight position={[-4, -2, 3]} intensity={0.5} color="#FFFFFF" />
        <pointLight position={[0, 0, 2.2]} intensity={1.1} color="#F4A159" distance={5} />
        <HeroMazeSphereMesh pointer={pointer} />
        <Environment preset="studio" />
      </Canvas>
    </div>
  );
}

/* ============================================================
   2. ABOUT 3D HOLLOW CUTOUT SPHERE + ORANGE MAZE CORE
   ============================================================ */
function AboutMazeCoreMesh() {
  const coreRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.25;
      coreRef.current.rotation.x = Math.sin(t * 0.4) * 0.15;
    }
  });

  return (
    <group position={[0, 0.1, 0]}>
      <Float speed={1.4} rotationIntensity={0.1} floatIntensity={0.28}>
        <group ref={coreRef}>
          {/* Inner Warm Glowing Maze Knot */}
          <mesh>
            <torusKnotGeometry args={[0.72, 0.14, 96, 16, 2, 3]} />
            <meshStandardMaterial
              color="#F4A159"
              emissive="#F4A159"
              emissiveIntensity={0.72}
              roughness={0.28}
            />
          </mesh>

          {/* Outer Cutout Matte White Shell Rings */}
          <mesh rotation={[0.45, 0.2, 0]}>
            <torusGeometry args={[1.38, 0.18, 22, 64, Math.PI * 1.48]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.28} metalness={0.04} />
          </mesh>
          <mesh rotation={[-0.75, 1.1, 0.4]}>
            <torusGeometry args={[1.38, 0.16, 22, 64, Math.PI * 1.32]} />
            <meshStandardMaterial color="#F2F1F4" roughness={0.32} metalness={0.04} />
          </mesh>
          <mesh rotation={[1.3, -0.5, 0.9]}>
            <torusGeometry args={[1.22, 0.08, 16, 64]} />
            <meshStandardMaterial color="#303638" roughness={0.35} metalness={0.4} />
          </mesh>
        </group>
      </Float>

      {/* Floating Accent Spheres */}
      <Float speed={2.2} floatIntensity={0.55}>
        <mesh position={[-1.65, 0.85, 0.4]}>
          <sphereGeometry args={[0.2, 24, 24]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.24} />
        </mesh>
      </Float>
      <Float speed={1.9} floatIntensity={0.65}>
        <mesh position={[1.6, 0.65, 0.5]}>
          <sphereGeometry args={[0.14, 24, 24]} />
          <meshStandardMaterial color="#F4A159" emissive="#F4A159" emissiveIntensity={0.6} />
        </mesh>
      </Float>

      {/* Subtle White Wedge Plinths */}
      <mesh position={[-0.85, -1.65, 0]} rotation={[0, 0.4, 0]}>
        <coneGeometry args={[0.62, 0.5, 3]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.3} />
      </mesh>
      <mesh position={[0.7, -1.7, 0.25]} rotation={[0, -0.5, 0]}>
        <coneGeometry args={[0.52, 0.42, 3]} />
        <meshStandardMaterial color="#EAE9ED" roughness={0.32} />
      </mesh>
    </group>
  );
}

export function AboutMazeCoreScene() {
  return (
    <div className="compit-about-canvas-wrap">
      <Canvas camera={{ position: [0, 0.2, 5.4], fov: 38 }} dpr={[1, 2]}>
        <ambientLight intensity={0.78} />
        <directionalLight position={[4, 6, 4]} intensity={1.25} />
        <pointLight position={[0, 0, 1.5]} intensity={1.2} color="#F4A159" distance={4.5} />
        <AboutMazeCoreMesh />
        <Environment preset="studio" />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.6} />
      </Canvas>
    </div>
  );
}

/* ============================================================
   3. NEWS / EVENTS DECORATIVE 3D STACKED SPIRAL RINGS
   ============================================================ */
function SpiralRingsMesh() {
  const ref = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (ref.current) {
      ref.current.rotation.y = t * 0.4;
    }
  });

  return (
    <group ref={ref} rotation={[0.28, 0, -0.18]}>
      {[0, 0.46, 0.92, 1.38].map((y, i) => (
        <mesh key={i} position={[0, y - 0.68, 0]} rotation={[Math.PI / 2, 0, i * 0.7]}>
          <torusGeometry args={[0.72 - i * 0.04, 0.12, 16, 48, Math.PI * 1.65]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.28} metalness={0.04} />
        </mesh>
      ))}
      <mesh rotation={[0, 0, 0.3]}>
        <torusKnotGeometry args={[0.62, 0.025, 80, 10, 1, 4]} />
        <meshStandardMaterial
          color="#F4A159"
          emissive="#F4A159"
          emissiveIntensity={0.85}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
}

export function SpiralRingsAccentScene() {
  return (
    <div className="compit-spiral-canvas-wrap" aria-hidden="true">
      <Canvas camera={{ position: [0, 0.2, 3.8], fov: 40 }} dpr={[1, 2]}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[3, 5, 4]} intensity={1.2} />
        <pointLight position={[0, 0, 2]} intensity={0.9} color="#F4A159" />
        <SpiralRingsMesh />
        <Environment preset="studio" />
      </Canvas>
    </div>
  );
}

/* ============================================================
   4. CONTACT LEFT PANEL DARK GEODESIC HEX DOME
   ============================================================ */
function HexDomeMesh() {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (ref.current) {
      ref.current.rotation.y = t * 0.18;
    }
  });

  return (
    <group ref={ref} position={[0, -0.45, 0]}>
      <mesh>
        <icosahedronGeometry args={[1.55, 2]} />
        <meshStandardMaterial color="#252A2C" roughness={0.5} metalness={0.35} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[1.57, 2]} />
        <meshBasicMaterial color="#F4A159" wireframe transparent opacity={0.22} />
      </mesh>
    </group>
  );
}

export function ContactHexDomeScene() {
  return (
    <div className="compit-contact-dome-wrap" aria-hidden="true">
      <Canvas camera={{ position: [0, 0.1, 3.4], fov: 42 }} dpr={[1, 2]}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[3, 4, 3]} intensity={0.9} color="#F4A159" />
        <HexDomeMesh />
      </Canvas>
    </div>
  );
}
