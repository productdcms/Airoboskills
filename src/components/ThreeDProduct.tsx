import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { 
  Cpu, 
  Gauge, 
  Layers, 
  RefreshCw, 
  Sliders, 
  Sparkles as SparklesIcon, 
  Zap, 
  Eye, 
  Compass, 
  ShieldCheck, 
  Wifi, 
  Battery, 
  ArrowRight,
  CheckCircle2,
  Columns,
  Square
} from 'lucide-react';
import { Link } from 'react-router-dom';
import './ThreeDProduct.css';

// =========================================================================
// 1. ADVANCED 3D ARTICULATED STEM SPIDER BOT (QUADRUPED KINEMATICS KIT)
// =========================================================================
interface SpiderBotProps {
  actionMode: 'walk' | 'scan' | 'crouch';
  isWireframe: boolean;
  isNeon: boolean;
  speedMultiplier: number;
}

function SpiderBot({ actionMode, isWireframe, isNeon, speedMultiplier }: SpiderBotProps) {
  const bodyRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  
  // 4 Legs Refs for precision inverse-kinematic walking simulation
  const legFL = useRef<THREE.Group>(null);
  const legFR = useRef<THREE.Group>(null);
  const legBL = useRef<THREE.Group>(null);
  const legBR = useRef<THREE.Group>(null);

  // Material helpers based on mode
  const carbonColor = isNeon ? '#0A0D0C' : '#141816';
  const accentGreen = isNeon ? '#00FF9D' : '#20825A';
  const paprikaColor = isNeon ? '#FF3E00' : '#E55225';
  const creamColor = isNeon ? '#E5F2B0' : '#D1DE9E';
  const metalRoughness = isNeon ? 0.1 : 0.35;
  const metalnessVal = isNeon ? 0.8 : 0.55;

  useFrame((state) => {
    const t = state.clock.elapsedTime * 3.2 * speedMultiplier;

    // 1. Center AI Reactor Core Pulsing
    if (coreRef.current) {
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 4) * 0.18;
      coreRef.current.scale.set(pulse, pulse, pulse);
    }

    // 2. Action Mode Behaviors
    if (actionMode === 'crouch') {
      if (bodyRef.current) {
        bodyRef.current.position.y = -0.42;
        bodyRef.current.rotation.z = 0;
        bodyRef.current.rotation.x = 0.08;
      }
      if (headRef.current) {
        headRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.15;
        headRef.current.rotation.x = 0.2;
      }
      // Compact legs
      if (legFL.current && legFR.current && legBL.current && legBR.current) {
        legFL.current.rotation.set(0.1, 0.6, -0.45);
        legFR.current.rotation.set(0.1, -0.6, -0.45);
        legBL.current.rotation.set(-0.1, 0.6, -0.45);
        legBR.current.rotation.set(-0.1, -0.6, -0.45);
      }
      return;
    }

    // Body weight shift & gentle dynamic breathing bob
    if (bodyRef.current) {
      if (actionMode === 'walk') {
        bodyRef.current.position.y = -0.18 + Math.abs(Math.sin(t * 2)) * 0.06;
        bodyRef.current.rotation.z = Math.sin(t) * 0.04;
        bodyRef.current.rotation.x = Math.sin(t * 2) * 0.02;
      } else {
        // Idle scan breathing
        bodyRef.current.position.y = -0.22 + Math.sin(state.clock.elapsedTime * 1.8) * 0.02;
        bodyRef.current.rotation.z = Math.sin(state.clock.elapsedTime) * 0.015;
      }
    }

    // Ultrasonic sensor head sweeping
    if (headRef.current) {
      if (actionMode === 'scan') {
        headRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 2.8) * 0.75;
        headRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 1.5) * 0.12;
      } else {
        headRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 1.1) * 0.32;
        headRef.current.rotation.x = 0;
      }
    }

    // Diagonal Crawling Gait Simulation (FL+BR vs FR+BL)
    if (actionMode === 'walk' && legFL.current && legBR.current && legFR.current && legBL.current) {
      const stepA = Math.sin(t);
      const stepB = Math.sin(t + Math.PI);

      // Pair A (Front-Left & Back-Right)
      legFL.current.rotation.y = 0.45 + stepA * 0.35;
      legFL.current.rotation.z = -0.18 + (stepA > 0 ? stepA * 0.22 : 0);

      legBR.current.rotation.y = -0.45 - stepA * 0.35;
      legBR.current.rotation.z = -0.18 + (stepA > 0 ? stepA * 0.22 : 0);

      // Pair B (Front-Right & Back-Left)
      legFR.current.rotation.y = -0.45 + stepB * 0.35;
      legFR.current.rotation.z = -0.18 + (stepB > 0 ? stepB * 0.22 : 0);

      legBL.current.rotation.y = 0.45 - stepB * 0.35;
      legBL.current.rotation.z = -0.18 + (stepB > 0 ? stepB * 0.22 : 0);
    } else if (actionMode === 'scan' && legFL.current && legBR.current && legFR.current && legBL.current) {
      // Subtle idle tension
      legFL.current.rotation.set(0, 0.45, -0.18);
      legFR.current.rotation.set(0, -0.45, -0.18);
      legBL.current.rotation.set(0, 0.45, -0.18);
      legBR.current.rotation.set(0, -0.45, -0.18);
    }
  });

  // Leg Sub-assembly (Coxa -> Femur -> Tibia -> Rubber Contact Foot)
  const renderLeg = (isRight: boolean) => {
    const dir = isRight ? 1 : -1;
    return (
      <group>
        {/* Hip Joint Micro-Servo Housing */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.32, 0.26, 0.36]} />
          <meshStandardMaterial 
            color={carbonColor} 
            metalness={0.7} 
            roughness={0.25} 
            wireframe={isWireframe} 
          />
        </mesh>
        {/* Anodized Servo Horn & Fastening Center Screw */}
        <mesh position={[0, 0.15, 0]}>
          <cylinderGeometry args={[0.12, 0.12, 0.06, 16]} />
          <meshStandardMaterial 
            color={paprikaColor} 
            metalness={0.9} 
            roughness={0.2} 
            emissive={isNeon ? paprikaColor : '#000000'}
            emissiveIntensity={isNeon ? 0.4 : 0}
            wireframe={isWireframe} 
          />
        </mesh>

        {/* Upper Leg (Femur) Skeleton Arm */}
        <group position={[dir * 0.38, 0.14, 0]} rotation={[0, 0, dir * 0.42]}>
          {/* Main Anodized Aluminum Bone */}
          <mesh position={[dir * 0.42, 0, 0]}>
            <boxGeometry args={[0.82, 0.13, 0.18]} />
            <meshStandardMaterial 
              color={accentGreen} 
              roughness={metalRoughness} 
              metalness={metalnessVal} 
              wireframe={isWireframe} 
            />
          </mesh>

          {/* Cybernetic Structural Edge Trim */}
          <mesh position={[dir * 0.42, 0.08, 0]}>
            <boxGeometry args={[0.78, 0.03, 0.06]} />
            <meshBasicMaterial color={creamColor} wireframe={isWireframe} />
          </mesh>

          {/* Knee Articulation Servo Joint */}
          <group position={[dir * 0.82, 0, 0]}>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.15, 0.15, 0.22, 16]} />
              <meshStandardMaterial 
                color="#1A1C1B" 
                metalness={0.8} 
                roughness={0.2} 
                wireframe={isWireframe} 
              />
            </mesh>
            <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.07, 0.07, 0.24, 12]} />
              <meshStandardMaterial color={paprikaColor} metalness={0.9} />
            </mesh>

            {/* Lower Leg (Tibia) reaching to ground */}
            <group rotation={[0, 0, dir * -1.05]}>
              {/* Outer Strut Frame */}
              <mesh position={[0, -0.48, 0]}>
                <boxGeometry args={[0.11, 0.96, 0.13]} />
                <meshStandardMaterial 
                  color="#EBEFEA" 
                  roughness={0.25} 
                  metalness={0.2}
                  wireframe={isWireframe} 
                />
              </mesh>

              {/* Internal Hydraulic Shock Rod */}
              <mesh position={[0, -0.42, 0.07]}>
                <cylinderGeometry args={[0.03, 0.03, 0.7, 12]} />
                <meshStandardMaterial color="#D8DFD7" metalness={0.95} roughness={0.1} />
              </mesh>

              {/* Shock Damper Ring */}
              <mesh position={[0, -0.3, 0.07]}>
                <cylinderGeometry args={[0.055, 0.055, 0.12, 12]} />
                <meshStandardMaterial color={paprikaColor} metalness={0.8} />
              </mesh>

              {/* High-Grip Rubber Foot Pad */}
              <group position={[0, -1.0, 0]}>
                <mesh>
                  <sphereGeometry args={[0.11, 16, 16]} />
                  <meshStandardMaterial color="#0D0F0E" roughness={0.9} />
                </mesh>
                {/* Contact Sensor Ring */}
                <mesh position={[0, -0.06, 0]} rotation={[Math.PI / 2, 0, 0]}>
                  <ringGeometry args={[0.06, 0.1, 16]} />
                  <meshBasicMaterial color={accentGreen} />
                </mesh>
              </group>
            </group>
          </group>
        </group>
      </group>
    );
  };

  return (
    <group ref={bodyRef} scale={[1.38, 1.38, 1.38]}>
      {/* ================= MAIN MULTI-TIER CHASSIS ================= */}
      {/* 1. Lower Electronics Tray & Battery Cradle */}
      <mesh position={[0, -0.06, 0]}>
        <boxGeometry args={[1.35, 0.14, 1.45]} />
        <meshStandardMaterial 
          color={carbonColor} 
          metalness={0.7} 
          roughness={0.3} 
          wireframe={isWireframe} 
        />
      </mesh>

      {/* 2. Middle Structural Support Plate */}
      <mesh position={[0, 0.08, 0]}>
        <boxGeometry args={[1.45, 0.08, 1.55]} />
        <meshStandardMaterial 
          color={accentGreen} 
          metalness={metalnessVal} 
          roughness={metalRoughness} 
          wireframe={isWireframe} 
        />
      </mesh>

      {/* 3. Top Carbon-Fiber Shield with Chamfered Corners */}
      <mesh position={[0, 0.22, 0]}>
        <boxGeometry args={[1.2, 0.08, 1.3]} />
        <meshStandardMaterial 
          color="#121513" 
          metalness={0.8} 
          roughness={0.2} 
          wireframe={isWireframe} 
        />
      </mesh>

      {/* 4. Gold Microcontroller PCB (ESP32-WROOM Shield) */}
      <mesh position={[0, 0.27, -0.15]}>
        <boxGeometry args={[0.82, 0.03, 0.85]} />
        <meshStandardMaterial color="#0A2F1D" roughness={0.4} wireframe={isWireframe} />
      </mesh>
      
      {/* ESP32 Dual-Core Metal RF Shield */}
      <mesh position={[0, 0.31, -0.22]}>
        <boxGeometry args={[0.42, 0.04, 0.42]} />
        <meshStandardMaterial color="#C5CDC9" metalness={0.9} roughness={0.15} />
      </mesh>

      {/* Golden Trace Buses */}
      <mesh position={[0.26, 0.29, -0.15]}>
        <boxGeometry args={[0.15, 0.02, 0.65]} />
        <meshStandardMaterial color={creamColor} metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Heartbeat Status LEDs */}
      <mesh position={[0.3, 0.32, -0.42]}>
        <boxGeometry args={[0.06, 0.04, 0.06]} />
        <meshBasicMaterial color={paprikaColor} />
      </mesh>
      <mesh position={[-0.3, 0.32, -0.42]}>
        <boxGeometry args={[0.06, 0.04, 0.06]} />
        <meshBasicMaterial color={accentGreen} />
      </mesh>
      <mesh position={[0, 0.32, -0.44]}>
        <boxGeometry args={[0.05, 0.04, 0.05]} />
        <meshBasicMaterial color="#38BDF8" />
      </mesh>

      {/* 5. Central AI Neural Reactor Core */}
      <group position={[0, 0.28, 0.2]}>
        {/* Anodized Outer Bezel Ring */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.22, 0.22, 0.05, 24]} />
          <meshStandardMaterial color="#1E2220" metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Pulsing Core Sphere */}
        <mesh ref={coreRef} position={[0, 0.03, 0]}>
          <sphereGeometry args={[0.12, 20, 20]} />
          <meshStandardMaterial 
            color={creamColor} 
            emissive={isNeon ? '#00FF9D' : creamColor} 
            emissiveIntensity={isNeon ? 1.5 : 0.8} 
            roughness={0.1} 
          />
        </mesh>
        {/* Outer Laser Projection Ring */}
        <mesh position={[0, 0.05, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.16, 0.2, 24]} />
          <meshBasicMaterial color={accentGreen} />
        </mesh>
      </group>

      {/* 6. Realistic Ribbon Cable Harnesses */}
      {[-0.45, 0.45].map((x, i) => (
        <group key={i} position={[x, 0.12, 0]}>
          <mesh position={[0, 0, 0.3]}>
            <boxGeometry args={[0.08, 0.04, 0.5]} />
            <meshStandardMaterial color="#E55225" />
          </mesh>
          <mesh position={[0, 0, -0.3]}>
            <boxGeometry args={[0.08, 0.04, 0.5]} />
            <meshStandardMaterial color="#1E7B54" />
          </mesh>
        </group>
      ))}

      {/* ================= 7. ARTICULATED HEAD TURRET (ULTRASONIC SONAR) ================= */}
      <group ref={headRef} position={[0, 0.36, 0.76]}>
        {/* Neck Pivot Bracket */}
        <mesh position={[0, -0.08, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 0.12, 16]} />
          <meshStandardMaterial color="#1A1C1B" metalness={0.8} />
        </mesh>

        {/* Sonar Sensor Main Housing */}
        <mesh position={[0, 0.04, 0]}>
          <boxGeometry args={[0.75, 0.3, 0.14]} />
          <meshStandardMaterial 
            color={accentGreen} 
            metalness={metalnessVal} 
            roughness={metalRoughness}
            wireframe={isWireframe}
          />
        </mesh>

        {/* Carbon Front Bezel Mask */}
        <mesh position={[0, 0.04, 0.075]}>
          <boxGeometry args={[0.72, 0.26, 0.02]} />
          <meshStandardMaterial color="#101311" roughness={0.3} metalness={0.6} />
        </mesh>

        {/* Left Ultrasonic Eye Transducer */}
        <group position={[-0.22, 0.04, 0.1]} rotation={[Math.PI / 2, 0, 0]}>
          {/* Chrome Metal Barrel */}
          <mesh>
            <cylinderGeometry args={[0.12, 0.12, 0.16, 24]} />
            <meshStandardMaterial color="#E2E6E4" metalness={0.95} roughness={0.12} />
          </mesh>
          {/* Inner Acoustic Grille */}
          <mesh position={[0, 0.085, 0]}>
            <cylinderGeometry args={[0.09, 0.09, 0.02, 16]} />
            <meshBasicMaterial color="#0A0B0B" />
          </mesh>
          {/* Neon Pupil Ring */}
          <mesh position={[0, 0.095, 0]}>
            <ringGeometry args={[0.05, 0.085, 24]} />
            <meshBasicMaterial color={creamColor} />
          </mesh>
        </group>

        {/* Right Ultrasonic Eye Transducer */}
        <group position={[0.22, 0.04, 0.1]} rotation={[Math.PI / 2, 0, 0]}>
          {/* Chrome Metal Barrel */}
          <mesh>
            <cylinderGeometry args={[0.12, 0.12, 0.16, 24]} />
            <meshStandardMaterial color="#E2E6E4" metalness={0.95} roughness={0.12} />
          </mesh>
          {/* Inner Acoustic Grille */}
          <mesh position={[0, 0.085, 0]}>
            <cylinderGeometry args={[0.09, 0.09, 0.02, 16]} />
            <meshBasicMaterial color="#0A0B0B" />
          </mesh>
          {/* Neon Pupil Ring */}
          <mesh position={[0, 0.095, 0]}>
            <ringGeometry args={[0.05, 0.085, 24]} />
            <meshBasicMaterial color={creamColor} />
          </mesh>
        </group>

        {/* Center Optical LiDAR/Laser Dot */}
        <mesh position={[0, 0.04, 0.09]}>
          <circleGeometry args={[0.035, 16]} />
          <meshBasicMaterial color={paprikaColor} />
        </mesh>

        {/* Micro Telemetry Antenna with Glowing Beacon Tip */}
        <group position={[0.3, 0.22, -0.02]}>
          <mesh>
            <cylinderGeometry args={[0.012, 0.018, 0.24, 8]} />
            <meshStandardMaterial color="#88928E" metalness={0.8} />
          </mesh>
          <mesh position={[0, 0.13, 0]}>
            <sphereGeometry args={[0.035, 12, 12]} />
            <meshBasicMaterial color={paprikaColor} />
          </mesh>
        </group>
      </group>

      {/* ================= 8. ARTICULATED 4 LEGS ================= */}
      <group ref={legFL} position={[-0.72, 0.04, 0.62]}>
        {renderLeg(false)}
      </group>
      <group ref={legFR} position={[0.72, 0.04, 0.62]}>
        {renderLeg(true)}
      </group>
      <group ref={legBL} position={[-0.72, 0.04, -0.62]}>
        {renderLeg(false)}
      </group>
      <group ref={legBR} position={[0.72, 0.04, -0.62]}>
        {renderLeg(true)}
      </group>
    </group>
  );
}

// =========================================================================
// 2. ADVANCED 3D STEM SMART RC CAR (AUTONOMOUS 4WD VISION ROVER)
// =========================================================================
interface SmartRCCarProps {
  actionMode: 'drive' | 'scan' | 'boost';
  isWireframe: boolean;
  isNeon: boolean;
  speedMultiplier: number;
}

function SmartRCCar({ actionMode, isWireframe, isNeon, speedMultiplier }: SmartRCCarProps) {
  const carRef = useRef<THREE.Group>(null);
  const wheelsRef = useRef<THREE.Group>(null);
  const frontWheelsRef = useRef<THREE.Group>(null);
  const turretRef = useRef<THREE.Group>(null);
  const lidarRef = useRef<THREE.Mesh>(null);

  // Mode based colors
  const chassisColor = isNeon ? '#0A0D0C' : '#141715';
  const greenAccent = isNeon ? '#00FF9D' : '#20825A';
  const paprikaAccent = isNeon ? '#FF3E00' : '#E55225';
  const rimColor = isNeon ? '#E5F2B0' : '#DDE8AB';

  useFrame((state, delta) => {
    const driveSpeed = actionMode === 'boost' ? 12 : actionMode === 'drive' ? 6 : 1.2;
    const actualDelta = delta * driveSpeed * speedMultiplier;

    // 1. Vehicle suspension vibration & pitch tilt
    if (carRef.current) {
      if (actionMode === 'boost') {
        carRef.current.position.y = -0.32 + Math.sin(state.clock.elapsedTime * 18) * 0.025;
        carRef.current.rotation.x = -0.04; // Nose down acceleration pitch
      } else if (actionMode === 'drive') {
        carRef.current.position.y = -0.32 + Math.sin(state.clock.elapsedTime * 8) * 0.015;
        carRef.current.rotation.x = 0;
      } else {
        // Idle scan breathing
        carRef.current.position.y = -0.32 + Math.sin(state.clock.elapsedTime * 2) * 0.008;
        carRef.current.rotation.x = 0;
      }
    }

    // 2. Continuous realistic wheel rolling
    if (wheelsRef.current) {
      wheelsRef.current.children.forEach((w) => {
        w.rotation.x += actualDelta;
      });
    }

    // 3. Dynamic front wheel steering oscillation
    if (frontWheelsRef.current) {
      if (actionMode === 'drive' || actionMode === 'boost') {
        frontWheelsRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 2.5) * 0.18;
      } else {
        frontWheelsRef.current.rotation.y = 0;
      }
    }

    // 4. Autonomous 360° LiDAR / AI Sensor Turret Sweep
    if (turretRef.current) {
      if (actionMode === 'scan') {
        turretRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 3) * 0.65;
      } else {
        turretRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 1.5) * 0.35;
      }
    }

    // 5. High-speed spinning LiDAR puck
    if (lidarRef.current) {
      lidarRef.current.rotation.y += delta * 15;
    }
  });

  return (
    <group ref={carRef} scale={[1.35, 1.35, 1.35]} position={[0, -0.32, 0]}>
      
      {/* ================= DUAL AERODYNAMIC CHASSIS DECKS ================= */}
      {/* 1. Lower Carbon Skid-Plate */}
      <mesh position={[0, 0.22, 0]}>
        <boxGeometry args={[1.5, 0.08, 2.6]} />
        <meshStandardMaterial 
          color={chassisColor} 
          roughness={0.25} 
          metalness={0.7} 
          wireframe={isWireframe} 
        />
      </mesh>

      {/* Front Aggressive Splitter with Impact Bumper */}
      <mesh position={[0, 0.18, 1.38]}>
        <boxGeometry args={[1.65, 0.05, 0.24]} />
        <meshStandardMaterial color={paprikaAccent} roughness={0.3} metalness={0.6} />
      </mesh>

      {/* 2. Middle Reinforced Structure & Motor Frame */}
      <mesh position={[0, 0.36, -0.05]}>
        <boxGeometry args={[1.38, 0.14, 2.2]} />
        <meshStandardMaterial color="#1E2220" metalness={0.6} roughness={0.35} wireframe={isWireframe} />
      </mesh>

      {/* 3. Upper Aerodynamic Composite Deck */}
      <mesh position={[0, 0.54, -0.15]}>
        <boxGeometry args={[1.28, 0.08, 1.95]} />
        <meshStandardMaterial 
          color={greenAccent} 
          roughness={0.3} 
          metalness={0.5} 
          wireframe={isWireframe} 
        />
      </mesh>

      {/* Spicy Paprika Center Racing Accent Stripe */}
      <mesh position={[0, 0.59, -0.15]}>
        <boxGeometry args={[0.24, 0.02, 1.96]} />
        <meshStandardMaterial color={paprikaAccent} metalness={0.6} />
      </mesh>

      {/* 4. Rear Downforce Aerodynamic Wing / Spoiler */}
      <group position={[0, 0.85, -1.25]}>
        {/* Main Wing Foil */}
        <mesh>
          <boxGeometry args={[1.6, 0.04, 0.38]} />
          <meshStandardMaterial color={chassisColor} metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Wing Endplates */}
        {[-0.8, 0.8].map((x, idx) => (
          <mesh key={idx} position={[x, 0.02, 0]}>
            <boxGeometry args={[0.04, 0.18, 0.44]} />
            <meshStandardMaterial color={paprikaAccent} />
          </mesh>
        ))}
        {/* Vertical Wing Upright Mounts */}
        {[-0.45, 0.45].map((x, idx) => (
          <mesh key={idx} position={[x, -0.18, 0]}>
            <boxGeometry args={[0.05, 0.36, 0.14]} />
            <meshStandardMaterial color="#A5B0AB" metalness={0.9} />
          </mesh>
        ))}
        {/* Rear Neon Brake Light Bar */}
        <mesh position={[0, 0.01, -0.19]}>
          <boxGeometry args={[1.4, 0.03, 0.02]} />
          <meshBasicMaterial color="#FF1A1A" />
        </mesh>
      </group>

      {/* 5. Electronics: ESP32 + L298N Dual Motor Driver */}
      <mesh position={[0, 0.62, -0.32]}>
        <boxGeometry args={[0.75, 0.06, 1.05]} />
        <meshStandardMaterial color="#0A2F1D" roughness={0.4} wireframe={isWireframe} />
      </mesh>

      {/* Aluminum Extruded Heatsink on Motor Driver */}
      <group position={[0, 0.72, -0.5]}>
        <mesh>
          <boxGeometry args={[0.42, 0.12, 0.35]} />
          <meshStandardMaterial color="#C5CDC9" metalness={0.95} roughness={0.15} />
        </mesh>
        {/* Cooling Fins */}
        {[-0.14, -0.07, 0, 0.07, 0.14].map((x, i) => (
          <mesh key={i} position={[x, 0.08, 0]}>
            <boxGeometry args={[0.02, 0.08, 0.35]} />
            <meshStandardMaterial color="#E2E6E4" metalness={0.95} />
          </mesh>
        ))}
      </group>

      {/* Dual High-Capacity 18650 Li-ion Battery Cells */}
      <group position={[0, 0.45, 0.55]}>
        {[-0.22, 0.22].map((x, i) => (
          <group key={i} position={[x, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <mesh>
              <cylinderGeometry args={[0.13, 0.13, 0.72, 18]} />
              <meshStandardMaterial color={greenAccent} metalness={0.4} roughness={0.3} />
            </mesh>
            {/* Battery Terminal Caps */}
            <mesh position={[0, 0.37, 0]}>
              <cylinderGeometry args={[0.06, 0.06, 0.03, 16]} />
              <meshStandardMaterial color="#E5F2B0" metalness={0.9} />
            </mesh>
          </group>
        ))}
      </group>

      {/* 6. Front High-Intensity Projector Headlights */}
      <group position={[0, 0.38, 1.3]}>
        {[-0.52, 0.52].map((x, i) => (
          <group key={i} position={[x, 0, 0]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.1, 0.1, 0.08, 16]} />
              <meshStandardMaterial color="#E2E6E4" metalness={0.9} />
            </mesh>
            {/* Glowing High-Beam Lens */}
            <mesh position={[0, 0, 0.045]}>
              <circleGeometry args={[0.08, 16]} />
              <meshBasicMaterial color="#E5F2B0" />
            </mesh>
            {/* Light Cone Glow in Neon Mode */}
            {isNeon && (
              <mesh position={[0, -0.05, 0.5]} rotation={[Math.PI / 2, 0, 0]}>
                <coneGeometry args={[0.35, 1.0, 16, 1, true]} />
                <meshBasicMaterial color="#E5F2B0" transparent opacity={0.15} />
              </mesh>
            )}
          </group>
        ))}
      </group>

      {/* 7. Front Pan-Tilt LiDAR / AI Camera Sensor Turret */}
      <group ref={turretRef} position={[0, 0.72, 0.78]}>
        {/* Turret Base Bracket */}
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.22, 0.25, 0.1, 20]} />
          <meshStandardMaterial color="#1E2220" metalness={0.8} />
        </mesh>
        
        {/* Sonar Eyes Faceplate */}
        <mesh position={[0, 0.14, 0]}>
          <boxGeometry args={[0.62, 0.22, 0.14]} />
          <meshStandardMaterial color={greenAccent} metalness={0.6} wireframe={isWireframe} />
        </mesh>

        {/* Dual Sonic Transducer Barrels */}
        {[-0.18, 0.18].map((x, i) => (
          <group key={i} position={[x, 0.14, 0.08]} rotation={[Math.PI / 2, 0, 0]}>
            <mesh>
              <cylinderGeometry args={[0.09, 0.09, 0.12, 16]} />
              <meshStandardMaterial color="#E2E6E4" metalness={0.9} />
            </mesh>
            <mesh position={[0, 0.065, 0]}>
              <ringGeometry args={[0.04, 0.07, 16]} />
              <meshBasicMaterial color={rimColor} />
            </mesh>
          </group>
        ))}

        {/* Top 360° Spinning Mini-LiDAR Sensor Puck */}
        <group position={[0, 0.32, 0]}>
          <mesh>
            <cylinderGeometry args={[0.15, 0.15, 0.12, 20]} />
            <meshStandardMaterial color="#0E1110" metalness={0.8} />
          </mesh>
          <mesh ref={lidarRef} position={[0, 0.07, 0]}>
            <cylinderGeometry args={[0.13, 0.13, 0.06, 16]} />
            <meshStandardMaterial color={paprikaAccent} emissive={paprikaAccent} emissiveIntensity={0.6} />
          </mesh>
        </group>
      </group>

      {/* 8. Twin Rear Flexible Telemetry Antennas */}
      <group position={[0, 0.65, -0.95]}>
        {[-0.45, 0.45].map((x, i) => (
          <group key={i} position={[x, 0, 0]}>
            <mesh position={[0, 0.25, 0]}>
              <cylinderGeometry args={[0.012, 0.02, 0.5, 8]} />
              <meshStandardMaterial color="#7D8A85" metalness={0.9} />
            </mesh>
            <mesh position={[0, 0.52, 0]}>
              <sphereGeometry args={[0.035, 12, 12]} />
              <meshBasicMaterial color={greenAccent} />
            </mesh>
          </group>
        ))}
      </group>

      {/* ================= 9. 4-WHEEL INDEPENDENT COIL-OVER SUSPENSION ================= */}
      {[
        { x: -0.68, z: 0.72 },
        { x: 0.68, z: 0.72 },
        { x: -0.68, z: -0.72 },
        { x: 0.68, z: -0.72 }
      ].map((sus, idx) => (
        <group key={idx} position={[sus.x, 0.32, sus.z]}>
          {/* Hydraulic Strut Damper */}
          <mesh rotation={[0, 0, sus.x > 0 ? -0.25 : 0.25]}>
            <cylinderGeometry args={[0.04, 0.04, 0.38, 12]} />
            <meshStandardMaterial color="#D8E0DC" metalness={0.95} />
          </mesh>
          {/* Red Anodized Suspension Spring Coil */}
          <mesh rotation={[0, 0, sus.x > 0 ? -0.25 : 0.25]}>
            <cylinderGeometry args={[0.07, 0.07, 0.3, 12, 1, true]} />
            <meshStandardMaterial color={paprikaAccent} metalness={0.8} roughness={0.2} wireframe />
          </mesh>
        </group>
      ))}

      {/* ================= 10. 4 RUGGED ALL-TERRAIN RUBBER WHEELS ================= */}
      {/* Front Wheels (With Steering Pivot) */}
      <group ref={frontWheelsRef} position={[0, 0, 0.72]}>
        <group ref={wheelsRef}>
          {[-0.92, 0.92].map((x, idx) => (
            <group key={idx} position={[x, 0.22, 0]}>
              {/* Massive All-Terrain Tire */}
              <mesh rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.46, 0.46, 0.36, 24]} />
                <meshStandardMaterial color="#101311" roughness={0.9} />
              </mesh>
              {/* Outer Deep Knobby Tread Lugs */}
              <mesh rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.48, 0.48, 0.28, 16]} />
                <meshStandardMaterial color="#161A18" roughness={0.95} wireframe />
              </mesh>
              {/* Multi-Spoke Alloy Rim */}
              <mesh rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.28, 0.28, 0.38, 16]} />
                <meshStandardMaterial 
                  color={rimColor} 
                  metalness={0.6} 
                  roughness={0.3} 
                  wireframe={isWireframe} 
                />
              </mesh>
              {/* Red Anodized Center Hex Nut */}
              <mesh position={[x > 0 ? 0.2 : -0.2, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.08, 0.08, 0.04, 6]} />
                <meshStandardMaterial color={paprikaAccent} metalness={0.9} />
              </mesh>
            </group>
          ))}
        </group>
      </group>

      {/* Rear Wheels */}
      <group position={[0, 0, -0.72]}>
        <group ref={wheelsRef}>
          {[-0.92, 0.92].map((x, idx) => (
            <group key={idx} position={[x, 0.22, 0]}>
              {/* Massive All-Terrain Tire */}
              <mesh rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.46, 0.46, 0.36, 24]} />
                <meshStandardMaterial color="#101311" roughness={0.9} />
              </mesh>
              {/* Outer Deep Knobby Tread Lugs */}
              <mesh rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.48, 0.48, 0.28, 16]} />
                <meshStandardMaterial color="#161A18" roughness={0.95} wireframe />
              </mesh>
              {/* Multi-Spoke Alloy Rim */}
              <mesh rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.28, 0.28, 0.38, 16]} />
                <meshStandardMaterial 
                  color={rimColor} 
                  metalness={0.6} 
                  roughness={0.3} 
                  wireframe={isWireframe} 
                />
              </mesh>
              {/* Red Anodized Center Hex Nut */}
              <mesh position={[x > 0 ? 0.2 : -0.2, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.08, 0.08, 0.04, 6]} />
                <meshStandardMaterial color={paprikaAccent} metalness={0.9} />
              </mesh>
            </group>
          ))}
        </group>
      </group>
    </group>
  );
}

// =========================================================================
// 3. MAIN COMPONENT: ULTRA-PREMIUM HARDWARE SHOWCASE & DUAL PRODUCT CARDS
// =========================================================================
export default function ThreeDProduct() {
  const [modelType, setModelType] = useState<'spider' | 'rccar'>('spider');
  const [viewLayout, setViewLayout] = useState<'master' | 'dual'>('master');
  
  // Interactive 3D State Controls
  const [actionModeSpider, setActionModeSpider] = useState<'walk' | 'scan' | 'crouch'>('walk');
  const [actionModeCar, setActionModeCar] = useState<'drive' | 'scan' | 'boost'>('drive');
  const [isWireframe, setIsWireframe] = useState<boolean>(false);
  const [isNeon, setIsNeon] = useState<boolean>(false);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [activeHotspot, setActiveHotspot] = useState<number | null>(null);

  // Model Specs & Features Data
  const spiderSpecs = {
    title: 'AI Spider Bot Pro',
    category: 'Bio-Inspired Kinematics & Quadruped Walking',
    badge: 'ESP32 DUAL-CORE • 8-SERVO KINEMATICS',
    difficulty: 'Intermediate',
    gradeLevel: 'Grades 6–12 & STEM Colleges',
    buildTime: '3.5 Hours Assembly',
    processor: 'ESP32-WROOM-32 (240MHz 32-bit Tensilica)',
    actuators: '8x SG90 Metal-Gear High-Torque Servos',
    sensors: 'HC-SR04 Dual Ultrasonic Sonar + 6-Axis IMU',
    power: '7.4V 2200mAh 2S Li-ion + USB-C Smart BMS',
    connectivity: 'Wi-Fi 802.11 b/g/n + BLE 5.0 Gamepad',
    languages: 'MicroPython, Arduino C++, Scratch Blockly',
    highlights: [
      'Real-time inverse-kinematic walking gait generation',
      'Autonomous ultrasonic obstacle detection & mapping',
      'Mobile App & Bluetooth gamepad teleoperation',
      'Curriculum aligned to IEEE & CS Curriculum Framework'
    ],
    hotspots: [
      { id: 1, title: 'Stereo Ultrasonic Eyes', desc: 'HC-SR04 sonar pulses measure distances from 2cm to 400cm with 3mm precision.' },
      { id: 2, title: '8-Axis Articulated Joints', desc: 'Metal-gear micro-servos orchestrated through trigonometry & gait state machines.' },
      { id: 3, title: 'ESP32 Neural Brain', desc: 'Dual-core MCU processes kinematics algorithms while streaming live telemetry.' }
    ]
  };

  const carSpecs = {
    title: 'Smart RC Vision Rover',
    category: 'Autonomous Driving, Vision & Mobile Robotics',
    badge: '4WD TT GEARMOTORS • LIDAR & PWM DRIVER',
    difficulty: 'Intermediate',
    gradeLevel: 'Grades 6–12 & STEM Colleges',
    buildTime: '2.5 Hours Assembly',
    processor: 'ESP32-S3 AI Core with USB-OTG & Bluetooth 5',
    actuators: '4x High-Torque 200RPM TT Motors + L298N Dual H-Bridge',
    sensors: 'Pan-Tilt Ultrasonic Sonar + 360° LiDAR + 5-Ch Optical Line Trackers',
    power: '7.4V High-Drain Rechargeable 18650 Battery Pack',
    connectivity: 'Wi-Fi Live Camera Streaming + Bluetooth Web Telemetry',
    languages: 'Python / MicroPython, Arduino C++, Blockly',
    highlights: [
      'High-speed autonomous line tracking & lane following',
      'Dynamic collision avoidance via rotating sensor turret',
      'Independent 4-wheel coil-over shock absorber suspension',
      'PWM speed acceleration curves & PID closed-loop control'
    ],
    hotspots: [
      { id: 1, title: '360° LiDAR & Pan-Tilt Turret', desc: 'Sweeping radar detects room boundaries and computes collision-free trajectories.' },
      { id: 2, title: '4-Wheel Coil Suspension', desc: 'Independent spring-damped struts absorb shocks across rough terrain and ramps.' },
      { id: 3, title: 'L298N High-Power Driver', desc: 'Dual H-bridge delivers up to 2A per channel with continuous PWM velocity modulation.' }
    ]
  };

  const currentSpecs = modelType === 'spider' ? spiderSpecs : carSpecs;

  return (
    <div className="three-d-product-master-wrapper">
      
      {/* ================= 1. MASTER TOP CONTROL BAR ================= */}
      <div className="hardware-top-bar">
        {/* Model Tabs (Spider Bot vs Smart RC Car) */}
        <div className="model-selector-pills">
          <button 
            className={`model-pill-btn ${modelType === 'spider' ? 'active' : ''}`}
            onClick={() => setModelType('spider')}
            type="button"
          >
            <span className="pill-icon">🕷️</span>
            <div className="pill-text-group">
              <span className="pill-main">AI SPIDER BOT</span>
              <span className="pill-sub">8-Axis Quadruped</span>
            </div>
          </button>

          <button 
            className={`model-pill-btn ${modelType === 'rccar' ? 'active' : ''}`}
            onClick={() => setModelType('rccar')}
            type="button"
          >
            <span className="pill-icon">🏎️</span>
            <div className="pill-text-group">
              <span className="pill-main">SMART RC CAR</span>
              <span className="pill-sub">4WD Vision Rover</span>
            </div>
          </button>
        </div>

        {/* Live System Status Pill */}
        <div className="telemetry-status-pill">
          <span className="pulse-dot-beacon"></span>
          <span className="telemetry-label">SYSTEM: <strong>ONLINE</strong></span>
          <span className="telemetry-divider">|</span>
          <span className="telemetry-fps">60 FPS 3D</span>
        </div>

        {/* View Layout Switcher (Showcase vs Compare Side-by-Side) */}
        <div className="layout-toggle-group">
          <button 
            className={`layout-btn ${viewLayout === 'master' ? 'active' : ''}`}
            onClick={() => setViewLayout('master')}
            title="Interactive Showcase View"
            type="button"
          >
            <Square size={16} />
            <span>Showcase Hub</span>
          </button>
          <button 
            className={`layout-btn ${viewLayout === 'dual' ? 'active' : ''}`}
            onClick={() => setViewLayout('dual')}
            title="Side-by-Side Dual Card View"
            type="button"
          >
            <Columns size={16} />
            <span>Compare Both Kits</span>
          </button>
        </div>
      </div>

      {/* ================= 2. MASTER SHOWCASE CARD ================= */}
      {viewLayout === 'master' ? (
        <div className="master-hardware-card">
          
          {/* Card Top Header */}
          <div className="hardware-card-header">
            <div className="card-header-info">
              <span className="card-category-tag">
                <SparklesIcon size={13} color="var(--color-primary-accent)" />
                {currentSpecs.category}
              </span>
              <h3 className="card-robot-title">{currentSpecs.title}</h3>
              <div className="card-badges-row">
                <span className="spec-badge-pill">{currentSpecs.badge}</span>
                <span className="spec-badge-sub">⏱️ {currentSpecs.buildTime}</span>
                <span className="spec-badge-sub">🎓 {currentSpecs.gradeLevel}</span>
              </div>
            </div>

            {/* Quick 3D Shading & Camera Controls */}
            <div className="canvas-quick-controls">
              <button 
                className={`control-toggle-btn ${isNeon ? 'active' : ''}`}
                onClick={() => setIsNeon(!isNeon)}
                type="button"
                title="Toggle Cyber Neon Mode"
              >
                <Zap size={14} />
                <span>{isNeon ? 'Neon: ON' : 'Neon: OFF'}</span>
              </button>

              <button 
                className={`control-toggle-btn ${isWireframe ? 'active' : ''}`}
                onClick={() => setIsWireframe(!isWireframe)}
                type="button"
                title="Toggle Wireframe CAD Mesh"
              >
                <Layers size={14} />
                <span>{isWireframe ? 'Wireframe' : 'Solid CAD'}</span>
              </button>

              <button 
                className={`control-toggle-btn ${autoRotate ? 'active' : ''}`}
                onClick={() => setAutoRotate(!autoRotate)}
                type="button"
                title="Toggle 360° Auto-Rotation"
              >
                <RefreshCw size={14} className={autoRotate ? 'spin-icon' : ''} />
                <span>{autoRotate ? 'Rotating' : 'Paused'}</span>
              </button>
            </div>
          </div>

          {/* 3D Interactive Viewport Container */}
          <div className={`three-d-viewport-box ${isNeon ? 'neon-active' : ''}`}>
            
            {/* Action Simulator Controls Overlay */}
            <div className="action-simulator-bar">
              <span className="action-sim-title">Interactive Motion:</span>
              {modelType === 'spider' ? (
                <div className="action-pills">
                  <button 
                    className={`sim-btn ${actionModeSpider === 'walk' ? 'active' : ''}`}
                    onClick={() => setActionModeSpider('walk')}
                    type="button"
                  >
                    🐾 Crawl Gait
                  </button>
                  <button 
                    className={`sim-btn ${actionModeSpider === 'scan' ? 'active' : ''}`}
                    onClick={() => setActionModeSpider('scan')}
                    type="button"
                  >
                    👀 Sonar Scan
                  </button>
                  <button 
                    className={`sim-btn ${actionModeSpider === 'crouch' ? 'active' : ''}`}
                    onClick={() => setActionModeSpider('crouch')}
                    type="button"
                  >
                    🛡️ Low Stance
                  </button>
                </div>
              ) : (
                <div className="action-pills">
                  <button 
                    className={`sim-btn ${actionModeCar === 'drive' ? 'active' : ''}`}
                    onClick={() => setActionModeCar('drive')}
                    type="button"
                  >
                    🚗 4WD Cruise
                  </button>
                  <button 
                    className={`sim-btn ${actionModeCar === 'scan' ? 'active' : ''}`}
                    onClick={() => setActionModeCar('scan')}
                    type="button"
                  >
                    📡 LiDAR Radar
                  </button>
                  <button 
                    className={`sim-btn ${actionModeCar === 'boost' ? 'active' : ''}`}
                    onClick={() => setActionModeCar('boost')}
                    type="button"
                  >
                    ⚡ Turbo Sprint
                  </button>
                </div>
              )}
            </div>

            {/* Three.js Canvas */}
            <Canvas camera={{ position: [2.8, 2.4, 3.4], fov: 40 }}>
              <ambientLight intensity={isNeon ? 0.35 : 0.85} />
              <directionalLight position={[8, 14, 8]} intensity={isNeon ? 1.0 : 1.9} color="#FFFFFF" />
              <directionalLight position={[-8, 6, -6]} intensity={0.9} color={isNeon ? '#00FF9D' : '#20825A'} />
              <pointLight position={[0, 3, 0]} intensity={isNeon ? 1.2 : 0.6} color={isNeon ? '#FF3E00' : '#E5F2B0'} />
              
              {modelType === 'spider' ? (
                <SpiderBot 
                  actionMode={actionModeSpider} 
                  isWireframe={isWireframe} 
                  isNeon={isNeon} 
                  speedMultiplier={1} 
                />
              ) : (
                <SmartRCCar 
                  actionMode={actionModeCar} 
                  isWireframe={isWireframe} 
                  isNeon={isNeon} 
                  speedMultiplier={1} 
                />
              )}
              
              <Sparkles 
                count={isNeon ? 60 : 35} 
                scale={7} 
                size={isNeon ? 3 : 2} 
                speed={0.4} 
                color={isNeon ? '#00FF9D' : '#E5F2B0'} 
              />
              <Environment preset={isNeon ? 'night' : 'city'} />
              <OrbitControls 
                enableZoom={false} 
                autoRotate={autoRotate} 
                autoRotateSpeed={0.8} 
                maxPolarAngle={Math.PI / 2 - 0.05} 
                minPolarAngle={Math.PI / 6} 
              />
            </Canvas>

            {/* Interactive Hotspot Buttons Overlay */}
            <div className="viewport-hotspots-overlay">
              {currentSpecs.hotspots.map((h, i) => (
                <div 
                  key={h.id} 
                  className={`hotspot-marker hotspot-${i + 1} ${activeHotspot === h.id ? 'active' : ''}`}
                  onMouseEnter={() => setActiveHotspot(h.id)}
                  onMouseLeave={() => setActiveHotspot(null)}
                  onClick={() => setActiveHotspot(activeHotspot === h.id ? null : h.id)}
                >
                  <div className="hotspot-pulse-ring"></div>
                  <div className="hotspot-dot-core">
                    <span>{i + 1}</span>
                  </div>
                  
                  {/* Floating Glass Tooltip */}
                  <div className="hotspot-glass-card">
                    <span className="hotspot-card-badge">HOTSPOT #{i + 1}</span>
                    <h5 className="hotspot-card-title">{h.title}</h5>
                    <p className="hotspot-card-desc">{h.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive Orbit Hint Pill */}
            <div className="three-d-hint-pill">
              <Compass size={14} color="var(--color-primary-accent)" />
              <span>Click & Drag to rotate 360° • Scroll down to review hardware telemetry</span>
            </div>
          </div>

          {/* ================= 3. HARDWARE SPECIFICATIONS & LEARNING MATRIX ================= */}
          <div className="hardware-specs-matrix">
            <div className="specs-grid">
              
              {/* Spec 1: Processor & MCU */}
              <div className="spec-card-item">
                <div className="spec-icon-box">
                  <Cpu size={20} color="var(--color-primary-accent)" />
                </div>
                <div className="spec-info-text">
                  <span className="spec-param-name">PROCESSING UNIT</span>
                  <span className="spec-param-val">{currentSpecs.processor}</span>
                </div>
              </div>

              {/* Spec 2: Actuation & Motors */}
              <div className="spec-card-item">
                <div className="spec-icon-box">
                  <Gauge size={20} color="var(--color-primary-accent)" />
                </div>
                <div className="spec-info-text">
                  <span className="spec-param-name">ACTUATION & MOTORS</span>
                  <span className="spec-param-val">{currentSpecs.actuators}</span>
                </div>
              </div>

              {/* Spec 3: Sensory Array */}
              <div className="spec-card-item">
                <div className="spec-icon-box">
                  <Eye size={20} color="var(--color-primary-accent)" />
                </div>
                <div className="spec-info-text">
                  <span className="spec-param-name">SENSORY ARRAY</span>
                  <span className="spec-param-val">{currentSpecs.sensors}</span>
                </div>
              </div>

              {/* Spec 4: Battery & Power */}
              <div className="spec-card-item">
                <div className="spec-icon-box">
                  <Battery size={20} color="var(--color-primary-accent)" />
                </div>
                <div className="spec-info-text">
                  <span className="spec-param-name">POWER MANAGEMENT</span>
                  <span className="spec-param-val">{currentSpecs.power}</span>
                </div>
              </div>

              {/* Spec 5: Wireless Protocol */}
              <div className="spec-card-item">
                <div className="spec-icon-box">
                  <Wifi size={20} color="var(--color-primary-accent)" />
                </div>
                <div className="spec-info-text">
                  <span className="spec-param-name">WIRELESS TELEMETRY</span>
                  <span className="spec-param-val">{currentSpecs.connectivity}</span>
                </div>
              </div>

              {/* Spec 6: Programming Languages */}
              <div className="spec-card-item">
                <div className="spec-icon-box">
                  <Sliders size={20} color="var(--color-primary-accent)" />
                </div>
                <div className="spec-info-text">
                  <span className="spec-param-name">CODING PLATFORMS</span>
                  <span className="spec-param-val">{currentSpecs.languages}</span>
                </div>
              </div>
            </div>

            {/* Curriculum Highlights Row */}
            <div className="curriculum-highlights-deck">
              <div className="curriculum-title-side">
                <ShieldCheck size={20} color="var(--color-spicy-paprika)" />
                <div>
                  <h4>Student Learning Outcomes</h4>
                  <p>Practical engineering skills mastered through kit assembly & coding</p>
                </div>
              </div>
              <div className="curriculum-tags-list">
                {currentSpecs.highlights.map((item, idx) => (
                  <div key={idx} className="curriculum-tag-item">
                    <CheckCircle2 size={16} color="var(--color-primary-accent)" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Card Action CTA Footer */}
            <div className="hardware-action-footer">
              <div className="footer-left-info">
                <span className="kit-includes-label">Includes: Acrylic chassis, servos/motors, ESP32, battery, sensor suite & modular cables</span>
              </div>
              <div className="footer-action-buttons">
                <Link to="/programs" className="btn-secondary">
                  <span>Explore Robotics Syllabus</span>
                </Link>
                <Link to="/book-a-demo" className="btn-paprika">
                  <span>Book Kit Demonstration</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>

        </div>
      ) : (
        /* ================= 4. DUAL SIDE-BY-SIDE HARDWARE CARDS ================= */
        <div className="dual-hardware-cards-grid">
          
          {/* Card A: Spider Bot Card */}
          <div className="individual-hardware-card">
            <div className="ind-card-top">
              <span className="ind-badge">🕷️ QUADRUPED KINEMATICS</span>
              <h3 className="ind-card-title">AI Spider Bot Pro</h3>
              <p className="ind-card-desc">
                8-axis servo quadruped kit teaching inverse kinematics, walking gaits, and ultrasonic ranging.
              </p>
            </div>

            <div className="ind-card-viewport">
              <Canvas camera={{ position: [2.8, 2.4, 3.4], fov: 42 }}>
                <ambientLight intensity={0.8} />
                <directionalLight position={[8, 12, 6]} intensity={1.8} color="#FFFFFF" />
                <directionalLight position={[-8, 6, -6]} intensity={0.7} color="#20825A" />
                <pointLight position={[0, 2.5, 0]} intensity={0.6} color="#E5F2B0" />
                <SpiderBot actionMode="walk" isWireframe={false} isNeon={false} speedMultiplier={1} />
                <Sparkles count={25} scale={6} size={2} color="#E5F2B0" />
                <Environment preset="city" />
                <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1.0} />
              </Canvas>
              <div className="ind-viewport-hint">Click & rotate 3D</div>
            </div>

            <div className="ind-specs-mini-list">
              <div className="mini-spec-row">
                <span>Microcontroller:</span>
                <strong>ESP32 Dual-Core 240MHz</strong>
              </div>
              <div className="mini-spec-row">
                <span>Servos:</span>
                <strong>8x SG90 Metal-Gear Servos</strong>
              </div>
              <div className="mini-spec-row">
                <span>Sensors:</span>
                <strong>HC-SR04 Ultrasonic Sonar</strong>
              </div>
              <div className="mini-spec-row">
                <span>Curriculum:</span>
                <strong>Inverse Kinematics & Walking Gaits</strong>
              </div>
            </div>

            <div className="ind-card-actions">
              <button 
                className="btn-select-kit"
                onClick={() => { setModelType('spider'); setViewLayout('master'); }}
                type="button"
              >
                <span>Open Detailed Showcase</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>

          {/* Card B: Smart RC Car Card */}
          <div className="individual-hardware-card">
            <div className="ind-card-top">
              <span className="ind-badge">🏎️ 4WD VISION ROVER</span>
              <h3 className="ind-card-title">Smart RC Vision Rover</h3>
              <p className="ind-card-desc">
                High-speed autonomous rover featuring 4WD TT gearmotors, rotating LiDAR turret, and coil-over suspension.
              </p>
            </div>

            <div className="ind-card-viewport">
              <Canvas camera={{ position: [2.8, 2.4, 3.4], fov: 42 }}>
                <ambientLight intensity={0.8} />
                <directionalLight position={[8, 12, 6]} intensity={1.8} color="#FFFFFF" />
                <directionalLight position={[-8, 6, -6]} intensity={0.7} color="#20825A" />
                <pointLight position={[0, 2.5, 0]} intensity={0.6} color="#E5F2B0" />
                <SmartRCCar actionMode="drive" isWireframe={false} isNeon={false} speedMultiplier={1} />
                <Sparkles count={25} scale={6} size={2} color="#E5F2B0" />
                <Environment preset="city" />
                <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1.0} />
              </Canvas>
              <div className="ind-viewport-hint">Click & rotate 3D</div>
            </div>

            <div className="ind-specs-mini-list">
              <div className="mini-spec-row">
                <span>Microcontroller:</span>
                <strong>ESP32-S3 AI Processing Core</strong>
              </div>
              <div className="mini-spec-row">
                <span>Motors & Driver:</span>
                <strong>4x TT Motors + Dual L298N</strong>
              </div>
              <div className="mini-spec-row">
                <span>Sensors:</span>
                <strong>LiDAR Radar + Optical Line Tracking</strong>
              </div>
              <div className="mini-spec-row">
                <span>Curriculum:</span>
                <strong>Autonomous Navigation & PID Loops</strong>
              </div>
            </div>

            <div className="ind-card-actions">
              <button 
                className="btn-select-kit"
                onClick={() => { setModelType('rccar'); setViewLayout('master'); }}
                type="button"
              >
                <span>Open Detailed Showcase</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
