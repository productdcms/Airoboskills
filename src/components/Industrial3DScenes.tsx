import { useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, RoundedBox, Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

/* ============================================================
   1. HERO 3D INTERACTIVE PICK-CARRY-PLACE ROBOTIC ARM (PC + PHONE)
   ============================================================ */
interface PropBody {
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  rot: THREE.Euler;
  angVel: THREE.Vector3;
  color: string;
  accent?: boolean;
  size: [number, number, number];
}

const FLOOR_TOP_Y = -1.92;

const INITIAL_PROPS: Array<{
  pos: [number, number, number];
  color: string;
  accent?: boolean;
  size: [number, number, number];
}> = [
  // Front row (10 blocks spanning across the full screen)
  { pos: [-4.05, FLOOR_TOP_Y + 0.21, 0.25], color: '#4A4E52', accent: true, size: [0.78, 0.42, 0.7] },
  { pos: [-3.15, FLOOR_TOP_Y + 0.21, 0.25], color: '#363A3E', size: [0.78, 0.42, 0.7] },
  { pos: [-2.25, FLOOR_TOP_Y + 0.21, 0.25], color: '#555A5F', accent: true, size: [0.78, 0.42, 0.7] },
  { pos: [-1.35, FLOOR_TOP_Y + 0.21, 0.25], color: '#2F3337', size: [0.78, 0.42, 0.7] },
  { pos: [-0.45, FLOOR_TOP_Y + 0.21, 0.25], color: '#4D5257', accent: true, size: [0.78, 0.42, 0.7] },
  { pos: [0.45, FLOOR_TOP_Y + 0.21, 0.25], color: '#3B3F44', size: [0.78, 0.42, 0.7] },
  { pos: [1.35, FLOOR_TOP_Y + 0.21, 0.25], color: '#4A4E52', accent: true, size: [0.78, 0.42, 0.7] },
  { pos: [2.25, FLOOR_TOP_Y + 0.21, 0.25], color: '#363A3E', size: [0.78, 0.42, 0.7] },
  { pos: [3.15, FLOOR_TOP_Y + 0.21, 0.25], color: '#555A5F', accent: true, size: [0.78, 0.42, 0.7] },
  { pos: [4.05, FLOOR_TOP_Y + 0.21, 0.25], color: '#2F3337', size: [0.78, 0.42, 0.7] },
  // Back reserve row (8 blocks)
  { pos: [-3.6, FLOOR_TOP_Y + 0.21, -0.58], color: '#3F4449', size: [0.76, 0.42, 0.68] },
  { pos: [-2.6, FLOOR_TOP_Y + 0.21, -0.58], color: '#5A6065', accent: true, size: [0.76, 0.42, 0.68] },
  { pos: [-1.55, FLOOR_TOP_Y + 0.21, -0.58], color: '#313538', size: [0.76, 0.42, 0.68] },
  { pos: [-0.55, FLOOR_TOP_Y + 0.21, -0.58], color: '#4F5459', accent: true, size: [0.76, 0.42, 0.68] },
  { pos: [0.55, FLOOR_TOP_Y + 0.21, -0.58], color: '#383C40', size: [0.76, 0.42, 0.68] },
  { pos: [1.55, FLOOR_TOP_Y + 0.21, -0.58], color: '#53585D', accent: true, size: [0.76, 0.42, 0.68] },
  { pos: [2.6, FLOOR_TOP_Y + 0.21, -0.58], color: '#32363A', size: [0.76, 0.42, 0.68] },
  { pos: [3.6, FLOOR_TOP_Y + 0.21, -0.58], color: '#494E53', accent: true, size: [0.76, 0.42, 0.68] },
];

type ArmPhase = 'idle' | 'swoop' | 'grab' | 'carrying' | 'moveToDrop' | 'release';

interface ArmAction {
  type: 'pick' | 'drop';
  index?: number;
  ndcX?: number;
  ndcY?: number;
}

function IndustrialGripperArm({
  pointer,
  actionRef,
}: {
  pointer: React.MutableRefObject<{ x: number; y: number }>;
  actionRef: React.MutableRefObject<ArmAction | null>;
}) {
  const { viewport } = useThree();
  const rigRef = useRef<THREE.Group>(null);
  const jawLeftRef = useRef<THREE.Group>(null);
  const jawRightRef = useRef<THREE.Group>(null);
  const propRefs = useRef<(THREE.Group | null)[]>([]);

  const phaseRef = useRef<ArmPhase>('idle');
  const phaseTimer = useRef(0);
  const targetIdx = useRef(0);
  const heldIdx = useRef<number | null>(null);
  const dropGoalRef = useRef({ x: 0, y: 0.4 });

  const bodiesRef = useRef<PropBody[]>(
    INITIAL_PROPS.map((p) => ({
      pos: new THREE.Vector3(...p.pos),
      vel: new THREE.Vector3(),
      rot: new THREE.Euler(0, 0, 0),
      angVel: new THREE.Vector3(),
      color: p.color,
      accent: p.accent,
      size: p.size,
    }))
  );

  // Scale down scene neatly on narrow portrait phones so blocks fit cleanly in frame
  const isMobile = viewport.width < 5.8;
  const sceneScale = isMobile ? 0.58 : 1;

  // Convert normalized cursor/tap (-1..1) directly to full viewport world coordinates
  const halfW = Math.max((viewport.width / sceneScale) / 2 - 0.55, 3.0);
  const halfH = Math.max((viewport.height / sceneScale) / 2, 2.2);

  const ndcToWorld = (ndcX: number, ndcY: number) => ({
    x: THREE.MathUtils.clamp((ndcX * (viewport.width / 2)) / sceneScale, -halfW, halfW),
    y: THREE.MathUtils.clamp((ndcY * (viewport.height / 2)) / sceneScale + 0.35, -0.65, halfH + 0.2),
  });

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.getElapsedTime();
    const bodies = bodiesRef.current;

    // Exact surface height beneath (x, z) for a block of given size
    const getSupportCenterY = (
      x: number,
      z: number,
      size: [number, number, number],
      ignoreIdx: number,
      currentY?: number
    ) => {
      let supportY = FLOOR_TOP_Y + size[1] / 2;
      for (let j = 0; j < bodies.length; j++) {
        if (j === ignoreIdx || heldIdx.current === j) continue;
        const other = bodies[j];
        if (currentY !== undefined && other.pos.y > currentY + 0.05) continue;
        const overlapX = Math.abs(x - other.pos.x) < (size[0] + other.size[0]) * 0.49;
        const overlapZ = Math.abs(z - other.pos.z) < (size[2] + other.size[2]) * 0.49;
        if (overlapX && overlapZ) {
          const topY = other.pos.y + other.size[1] / 2 + size[1] / 2;
          if (topY > supportY) {
            supportY = topY;
          }
        }
      }
      return supportY;
    };

    // Process explicit click/tap actions
    const pending = actionRef.current;
    if (pending) {
      actionRef.current = null;
      if (pending.type === 'pick' && pending.index !== undefined && phaseRef.current === 'idle') {
        targetIdx.current = pending.index;
        phaseRef.current = 'swoop';
        phaseTimer.current = 0;
      } else if (pending.type === 'drop' && phaseRef.current === 'carrying' && heldIdx.current !== null) {
        // Use the EXACT second click/tap coordinates (works identically on phone touch AND PC mouse!)
        const tx = pending.ndcX ?? pointer.current.x;
        const ty = pending.ndcY ?? pointer.current.y;
        const worldGoal = ndcToWorld(tx, ty);
        dropGoalRef.current = worldGoal;
        pointer.current = { x: tx, y: ty };
        phaseRef.current = 'moveToDrop';
        phaseTimer.current = 0;
      }
    }

    phaseTimer.current += delta;

    const cursor = ndcToWorld(pointer.current.x, pointer.current.y);

    // Default idle pose follows cursor/finger
    let goalX = cursor.x;
    let goalY = cursor.y + Math.sin(t * 1.1) * 0.06;
    let goalZ = 0.25;
    let goalRotY = THREE.MathUtils.clamp(pointer.current.x * 0.22, -0.25, 0.25);
    let jawOpen = 0.34 + Math.sin(t * 1.3) * 0.03;

    const targetBody = bodies[targetIdx.current];

    if (phaseRef.current === 'swoop') {
      goalX = targetBody.pos.x;
      goalY = targetBody.pos.y + 1.25;
      goalZ = targetBody.pos.z;
      goalRotY = 0;
      jawOpen = 0.44;
      if (phaseTimer.current > 0.36) {
        phaseRef.current = 'grab';
        phaseTimer.current = 0;
      }
    } else if (phaseRef.current === 'grab') {
      goalX = targetBody.pos.x;
      goalY = targetBody.pos.y + 0.88;
      goalZ = targetBody.pos.z;
      jawOpen = 0.06;
      if (phaseTimer.current > 0.16) {
        heldIdx.current = targetIdx.current;
        targetBody.vel.set(0, 0, 0);
        targetBody.angVel.set(0, 0, 0);
        targetBody.rot.set(0, 0, 0);
        phaseRef.current = 'carrying';
        phaseTimer.current = 0;
      }
    } else if (phaseRef.current === 'carrying') {
      goalX = cursor.x;
      goalZ = 0.25;
      const carriedBody = heldIdx.current !== null ? bodies[heldIdx.current] : null;
      if (carriedBody && heldIdx.current !== null) {
        const minCenterY = getSupportCenterY(goalX, goalZ, carriedBody.size, heldIdx.current);
        goalY = Math.max(cursor.y, minCenterY + 0.88);
      } else {
        goalY = cursor.y;
      }
      goalRotY = 0;
      jawOpen = 0.06;
    } else if (phaseRef.current === 'moveToDrop') {
      // Carry the block smoothly directly to the exact 2nd-click/tap location before opening jaws!
      goalX = dropGoalRef.current.x;
      goalZ = 0.25;
      const carriedBody = heldIdx.current !== null ? bodies[heldIdx.current] : null;
      if (carriedBody && heldIdx.current !== null) {
        const minCenterY = getSupportCenterY(goalX, goalZ, carriedBody.size, heldIdx.current);
        goalY = Math.max(dropGoalRef.current.y, minCenterY + 0.88);
        if (
          rigRef.current &&
          (Math.abs(rigRef.current.position.x - goalX) < 0.09 || phaseTimer.current > 0.55)
        ) {
          // Arrived at the exact spot — release cleanly straight down!
          rigRef.current.position.x = goalX;
          carriedBody.pos.set(goalX, Math.max(rigRef.current.position.y - 0.88, minCenterY), 0.25);
          carriedBody.vel.set(0, -0.35, 0);
          carriedBody.angVel.set(0, 0, 0);
          carriedBody.rot.set(0, 0, 0);
          heldIdx.current = null;
          phaseRef.current = 'release';
          phaseTimer.current = 0;
        }
      } else {
        phaseRef.current = 'idle';
      }
      goalRotY = 0;
      jawOpen = 0.06;
    } else if (phaseRef.current === 'release') {
      goalX = dropGoalRef.current.x;
      goalY = dropGoalRef.current.y + 0.48;
      goalZ = 0.25;
      jawOpen = 0.46;
      if (phaseTimer.current > 0.34) {
        phaseRef.current = 'idle';
        phaseTimer.current = 0;
      }
    }

    // Move gripper rig smoothly
    if (rigRef.current) {
      const speed =
        phaseRef.current === 'moveToDrop'
          ? 16
          : phaseRef.current === 'carrying'
          ? 14
          : phaseRef.current === 'swoop'
          ? 10
          : 8;
      rigRef.current.position.x = THREE.MathUtils.lerp(rigRef.current.position.x, goalX, delta * speed);
      rigRef.current.position.y = THREE.MathUtils.lerp(rigRef.current.position.y, goalY, delta * speed);
      rigRef.current.position.z = THREE.MathUtils.lerp(rigRef.current.position.z, goalZ, delta * speed);
      rigRef.current.rotation.y = THREE.MathUtils.lerp(rigRef.current.rotation.y, goalRotY, delta * speed);
    }

    if (jawLeftRef.current && jawRightRef.current) {
      jawLeftRef.current.rotation.z = THREE.MathUtils.lerp(jawLeftRef.current.rotation.z, jawOpen, delta * 14);
      jawRightRef.current.rotation.z = THREE.MathUtils.lerp(jawRightRef.current.rotation.z, -jawOpen, delta * 14);
    }

    // Physics update with non-penetrating vertical stacking
    const gravity = -11;

    for (let i = 0; i < bodies.length; i++) {
      const b = bodies[i];
      if (heldIdx.current === i && rigRef.current) {
        const targetX = rigRef.current.position.x;
        const targetZ = rigRef.current.position.z;
        const minCenterY = getSupportCenterY(targetX, targetZ, b.size, i);
        const clampedY = Math.max(rigRef.current.position.y - 0.88, minCenterY);
        b.pos.set(targetX, clampedY, targetZ);
        if (rigRef.current.position.y - 0.88 < minCenterY) {
          rigRef.current.position.y = minCenterY + 0.88;
        }
        b.rot.set(0, 0, 0);
      } else {
        const supportY = getSupportCenterY(b.pos.x, b.pos.z, b.size, i, b.pos.y);

        b.vel.y += gravity * delta;
        b.pos.y += b.vel.y * delta;
        b.pos.x = THREE.MathUtils.clamp(b.pos.x + b.vel.x * delta, -halfW, halfW);

        if (b.pos.y <= supportY) {
          b.pos.y = supportY;
          if (Math.abs(b.vel.y) > 0.85) {
            b.vel.y = -b.vel.y * 0.22;
          } else {
            b.vel.y = 0;
            b.vel.x = 0;
          }
          b.rot.x = THREE.MathUtils.lerp(b.rot.x, 0, delta * 10);
          b.rot.y = THREE.MathUtils.lerp(b.rot.y, 0, delta * 10);
          b.rot.z = THREE.MathUtils.lerp(b.rot.z, 0, delta * 10);
        }
      }

      const mesh = propRefs.current[i];
      if (mesh) {
        mesh.position.copy(b.pos);
        mesh.rotation.copy(b.rot);
      }
    }
  });

  const steel = '#A8ADB2';
  const darkMetal = '#26292C';
  const orange = '#FF5511';

  return (
    <group scale={sceneScale}>
      {/* Suspended Robotic Gripper Assembly */}
      <group ref={rigRef} position={[0, 0.72, 0.25]}>
        <mesh position={[0, 3.2, 0]}>
          <cylinderGeometry args={[0.2, 0.23, 5.2, 28]} />
          <meshStandardMaterial color={steel} metalness={0.85} roughness={0.22} />
        </mesh>

        {[0, 0.24, 0.48, 0.72, 0.96, 1.2, 1.44].map((y, i) => (
          <mesh key={i} position={[0.4, 1.35 + y, -0.1]} rotation={[Math.PI / 2.2, 0.15, 0]}>
            <torusGeometry args={[0.15, 0.04, 12, 24]} />
            <meshStandardMaterial color={orange} roughness={0.35} metalness={0.15} />
          </mesh>
        ))}

        <mesh position={[0, 0.92, 0]}>
          <cylinderGeometry args={[0.36, 0.32, 0.36, 28]} />
          <meshStandardMaterial color={darkMetal} metalness={0.7} roughness={0.35} />
        </mesh>

        <RoundedBox args={[1.28, 0.24, 0.44]} radius={0.07} smoothness={4} position={[0, 0.6, 0]}>
          <meshStandardMaterial color={darkMetal} metalness={0.75} roughness={0.32} />
        </RoundedBox>

        <group ref={jawLeftRef} position={[-0.5, 0.5, 0]}>
          <mesh position={[-0.12, -0.56, 0]} rotation={[0, 0, -0.16]}>
            <boxGeometry args={[0.13, 1.08, 0.18]} />
            <meshStandardMaterial color={steel} metalness={0.88} roughness={0.2} />
          </mesh>
          <mesh position={[0.04, -1.08, 0]} rotation={[0, 0, 0.65]}>
            <boxGeometry args={[0.11, 0.42, 0.18]} />
            <meshStandardMaterial color={darkMetal} metalness={0.75} roughness={0.3} />
          </mesh>
        </group>

        <group ref={jawRightRef} position={[0.5, 0.5, 0]}>
          <mesh position={[0.12, -0.56, 0]} rotation={[0, 0, 0.16]}>
            <boxGeometry args={[0.13, 1.08, 0.18]} />
            <meshStandardMaterial color={steel} metalness={0.88} roughness={0.2} />
          </mesh>
          <mesh position={[-0.04, -1.08, 0]} rotation={[0, 0, -0.65]}>
            <boxGeometry args={[0.11, 0.42, 0.18]} />
            <meshStandardMaterial color={darkMetal} metalness={0.75} roughness={0.3} />
          </mesh>
        </group>
      </group>

      {/* Full-Width Matte Dark Ground Platform Strip */}
      <mesh position={[0, FLOOR_TOP_Y - 0.04, -0.15]} receiveShadow>
        <boxGeometry args={[Math.max((viewport.width / sceneScale) * 1.2, 12), 0.08, 2.6]} />
        <meshStandardMaterial color="#3A3D3F" roughness={0.78} metalness={0.2} />
      </mesh>

      {/* 18 Individually Clickable & Stackable Hardware Blocks */}
      {INITIAL_PROPS.map((prop, i) => (
        <group
          key={i}
          ref={(el) => {
            propRefs.current[i] = el;
          }}
          position={prop.pos}
          onClick={(e) => {
            e.stopPropagation();
            if (phaseRef.current === 'carrying') {
              // Drop right onto the exact X/Y of the clicked block!
              const other = bodiesRef.current[i];
              actionRef.current = {
                type: 'drop',
                ndcX: (other.pos.x * sceneScale) / (viewport.width / 2),
                ndcY: ((other.pos.y + 1.05 - 0.35) * sceneScale) / (viewport.height / 2),
              };
            } else if (phaseRef.current === 'idle') {
              actionRef.current = { type: 'pick', index: i };
            }
          }}
          onPointerOver={() => {
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={() => {
            document.body.style.cursor = 'auto';
          }}
        >
          <RoundedBox args={prop.size} radius={0.07} smoothness={4} castShadow receiveShadow>
            <meshStandardMaterial color={prop.color} metalness={0.74} roughness={0.28} />
          </RoundedBox>
          {prop.accent && (
            <RoundedBox
              args={[prop.size[0] * 0.62, prop.size[1] * 0.5, 0.06]}
              radius={0.03}
              position={[0, 0, prop.size[2] / 2 + 0.01]}
            >
              <meshStandardMaterial
                color={orange}
                emissive={orange}
                emissiveIntensity={0.65}
                roughness={0.25}
              />
            </RoundedBox>
          )}
        </group>
      ))}
    </group>
  );
}

export function IndustrialHeroArmScene() {
  const pointer = useRef({ x: 0, y: 0 });
  const actionRef = useRef<ArmAction | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  const updatePointerFromClient = (clientX: number, clientY: number) => {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return { x: pointer.current.x, y: pointer.current.y };
    const x = ((clientX - rect.left) / rect.width) * 2 - 1;
    const y = -(((clientY - rect.top) / rect.height) * 2 - 1);
    pointer.current = { x, y };
    return { x, y };
  };

  return (
    <div
      ref={wrapRef}
      className="ind-hero-canvas-wrap"
      title="Click any block to pick that exact block, move or tap where you want it, and click/tap again to place it!"
      onPointerMove={(e) => {
        updatePointerFromClient(e.clientX, e.clientY);
      }}
      onPointerDown={(e) => {
        // Update pointer immediately on touch/click BEFORE R3F processes onPointerMissed
        updatePointerFromClient(e.clientX, e.clientY);
      }}
      onMouseLeave={() => {
        pointer.current = { x: 0, y: 0 };
      }}
    >
      <Canvas
        camera={{ position: [0, 0.25, 6.4], fov: 42 }}
        dpr={[1, 2]}
        onPointerMissed={(e) => {
          const ev = e as MouseEvent;
          const pt = updatePointerFromClient(ev.clientX, ev.clientY);
          actionRef.current = { type: 'drop', ndcX: pt.x, ndcY: pt.y };
        }}
      >
        <ambientLight intensity={0.68} />
        <directionalLight position={[5, 8, 6]} intensity={1.6} />
        <directionalLight position={[-5, 2, 4]} intensity={0.6} color="#FFFFFF" />
        <pointLight position={[0.2, 0.2, 2.5]} intensity={1.8} color="#FF5511" distance={6} />
        <IndustrialGripperArm pointer={pointer} actionRef={actionRef} />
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
      <mesh position={[0, 0.12, 0]}>
        <cylinderGeometry args={[1.65, 1.85, 0.24, 24]} />
        <meshBasicMaterial {...wireMat} opacity={0.35} />
      </mesh>
      <mesh position={[0, 0.42, 0]}>
        <cylinderGeometry args={[0.72, 0.88, 0.48, 16]} />
        <meshBasicMaterial {...wireMat} />
      </mesh>
      <mesh position={[0, 0.82, 0]}>
        <sphereGeometry args={[0.22, 16, 16]} />
        <meshBasicMaterial color="#FF5511" />
      </mesh>
      <group position={[0, 0.82, 0]} rotation={[0, 0, 0.36]}>
        <mesh position={[0, 0.95, 0]}>
          <boxGeometry args={[0.42, 1.9, 0.42]} />
          <meshBasicMaterial {...wireMat} />
        </mesh>
        <group ref={upperRef} position={[0, 1.9, 0]}>
          <mesh>
            <cylinderGeometry args={[0.26, 0.26, 0.56, 16]} />
            <meshBasicMaterial color="#FF5511" wireframe />
          </mesh>
          <mesh position={[0.92, 0.18, 0]} rotation={[0, 0, -1.35]}>
            <boxGeometry args={[0.3, 1.85, 0.3]} />
            <meshBasicMaterial {...wireMat} />
          </mesh>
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
