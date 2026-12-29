import { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { RoundedBox, Environment, ContactShadows, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import './AiroboCompanion.css';

function createGradientTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 512, 512);
    grad.addColorStop(0, '#3BB3FF');
    grad.addColorStop(0.28, '#22D3EE');
    grad.addColorStop(0.52, '#DCFF50');
    grad.addColorStop(0.76, '#F59E0B');
    grad.addColorStop(1, '#EC4899');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createScreenGridTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#06070A';
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.045)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 256; i += 16) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 256);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(256, i);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function CompanionBotMesh({
  pointerPos,
  isWaving,
}: {
  pointerPos: React.MutableRefObject<{ x: number; y: number }>;
  isWaving: boolean;
}) {
  const bodyRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const leftEyeRef = useRef<THREE.Mesh>(null);
  const rightEyeRef = useRef<THREE.Mesh>(null);
  const blinkTimer = useRef(0);
  const waveTime = useRef(0);

  const bezelTexture = useMemo(() => createGradientTexture(), []);
  const screenTexture = useMemo(() => createScreenGridTexture(), []);

  useEffect(() => {
    return () => {
      bezelTexture.dispose();
    };
  }, [bezelTexture]);

  useEffect(() => {
    return () => {
      screenTexture.dispose();
    };
  }, [screenTexture]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    // Gentle breathing / hover on torso
    if (bodyRef.current) {
      bodyRef.current.position.y = Math.sin(t * 1.6) * 0.05 + 0.12;
    }

    // Smooth head cursor tracking + subtle idle sway + happy wave tilt
    if (headRef.current) {
      const targetY = pointerPos.current.x * 0.42 + Math.sin(t * 0.7) * 0.04;
      const targetX = -pointerPos.current.y * 0.24 + Math.cos(t * 0.9) * 0.025;
      const targetZ = isWaving ? Math.sin(t * 6) * 0.07 - 0.08 : 0;
      headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, targetY, delta * 4.5);
      headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, targetX, delta * 4.5);
      headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, targetZ, delta * 5);
    }

    // Waving hand animation triggered on scroll
    if (isWaving) {
      waveTime.current += delta;
    } else {
      waveTime.current = 0;
    }

    if (rightArmRef.current) {
      const targetArmZ = isWaving ? 2.45 + Math.sin(waveTime.current * 10) * 0.34 : 0.06;
      const targetArmX = isWaving ? 0.15 : 0;
      rightArmRef.current.rotation.z = THREE.MathUtils.lerp(
        rightArmRef.current.rotation.z,
        targetArmZ,
        delta * 6
      );
      rightArmRef.current.rotation.x = THREE.MathUtils.lerp(
        rightArmRef.current.rotation.x,
        targetArmX,
        delta * 6
      );
    }

    if (leftArmRef.current) {
      const targetLeftZ = isWaving ? -0.35 - Math.sin(waveTime.current * 5) * 0.08 : -0.06;
      leftArmRef.current.rotation.z = THREE.MathUtils.lerp(
        leftArmRef.current.rotation.z,
        targetLeftZ,
        delta * 5
      );
    }

    // Natural eye blinking
    blinkTimer.current += delta;
    let scaleY = 1;
    if (blinkTimer.current > 3.6) {
      const phase = blinkTimer.current - 3.6;
      if (phase < 0.09) {
        scaleY = 1 - (phase / 0.09) * 0.88;
      } else if (phase < 0.18) {
        scaleY = 0.12 + ((phase - 0.09) / 0.09) * 0.88;
      } else {
        blinkTimer.current = 0;
      }
    }

    if (leftEyeRef.current && rightEyeRef.current) {
      leftEyeRef.current.scale.y = scaleY;
      rightEyeRef.current.scale.y = scaleY;
      // Subtle eye tracking shift inside visor
      const ex = pointerPos.current.x * 0.065;
      const ey = pointerPos.current.y * 0.045;
      leftEyeRef.current.position.x = -0.26 + ex;
      leftEyeRef.current.position.y = 0.02 + ey;
      rightEyeRef.current.position.x = 0.26 + ex;
      rightEyeRef.current.position.y = 0.02 + ey;
    }
  });

  const shellColor = '#C9C4BE';
  const darkTrim = '#2A292C';

  return (
    <group ref={bodyRef} position={[0, 0.12, 0]} scale={0.74}>
      {/* HEAD GROUP */}
      <group ref={headRef} position={[0, 0.95, 0]}>
        {/* Outer Matte Head Shell */}
        <RoundedBox args={[1.92, 1.66, 1.48]} radius={0.38} smoothness={6} castShadow receiveShadow>
          <meshStandardMaterial color={shellColor} roughness={0.42} metalness={0.08} />
        </RoundedBox>

        {/* Glowing Multi-Color Gradient Frame Bezel (front) */}
        <RoundedBox args={[1.64, 1.38, 0.14]} radius={0.26} smoothness={6} position={[0, 0, 0.72]}>
          <meshStandardMaterial
            map={bezelTexture}
            emissiveMap={bezelTexture}
            emissive="#FFFFFF"
            emissiveIntensity={0.85}
            roughness={0.25}
            metalness={0.1}
          />
        </RoundedBox>

        {/* Glossy Dark Screen Faceplate */}
        <RoundedBox args={[1.34, 1.08, 0.16]} radius={0.18} smoothness={6} position={[0, 0, 0.74]}>
          <meshPhysicalMaterial
            map={screenTexture}
            color="#07080B"
            roughness={0.12}
            metalness={0.3}
            clearcoat={1}
            clearcoatRoughness={0.08}
          />
        </RoundedBox>

        {/* Left Glowing Eye */}
        <mesh ref={leftEyeRef} position={[-0.26, 0.02, 0.83]}>
          <sphereGeometry args={[0.105, 24, 24]} />
          <meshBasicMaterial color="#FFFFFF" />
        </mesh>

        {/* Right Glowing Eye */}
        <mesh ref={rightEyeRef} position={[0.26, 0.02, 0.83]}>
          <sphereGeometry args={[0.105, 24, 24]} />
          <meshBasicMaterial color="#FFFFFF" />
        </mesh>

        {/* Left Side Ear Pod */}
        <group position={[-1.02, 0.02, 0]}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.3, 0.24, 0.22, 32]} />
            <meshStandardMaterial color={shellColor} roughness={0.4} metalness={0.12} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]} position={[-0.1, 0, 0]}>
            <cylinderGeometry args={[0.17, 0.17, 0.06, 24]} />
            <meshStandardMaterial color={darkTrim} roughness={0.35} metalness={0.4} />
          </mesh>
        </group>

        {/* Right Side Ear Pod */}
        <group position={[1.02, 0.02, 0]}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.24, 0.3, 0.22, 32]} />
            <meshStandardMaterial color={shellColor} roughness={0.4} metalness={0.12} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]} position={[0.1, 0, 0]}>
            <cylinderGeometry args={[0.17, 0.17, 0.06, 24]} />
            <meshStandardMaterial color={darkTrim} roughness={0.35} metalness={0.4} />
          </mesh>
        </group>
      </group>

      {/* NECK */}
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.32, 0.38, 0.38, 24]} />
        <meshStandardMaterial color="#8E8983" roughness={0.5} metalness={0.2} />
      </mesh>

      {/* TORSO */}
      <group position={[0, -0.78, 0]}>
        <RoundedBox args={[1.62, 1.38, 1.1]} radius={0.32} smoothness={6} castShadow receiveShadow>
          <meshStandardMaterial color={shellColor} roughness={0.44} metalness={0.08} />
        </RoundedBox>

        {/* Collar Ring */}
        <RoundedBox args={[1.18, 0.22, 0.9]} radius={0.09} smoothness={4} position={[0, 0.62, 0]}>
          <meshStandardMaterial color="#A8A39D" roughness={0.4} metalness={0.15} />
        </RoundedBox>

        {/* Subtle Chest Seams */}
        <RoundedBox args={[0.32, 0.56, 0.06]} radius={0.06} smoothness={4} position={[-0.24, -0.14, 0.54]}>
          <meshStandardMaterial color="#B3AEA8" roughness={0.5} metalness={0.1} />
        </RoundedBox>
        <RoundedBox args={[0.32, 0.56, 0.06]} radius={0.06} smoothness={4} position={[0.24, -0.14, 0.54]}>
          <meshStandardMaterial color="#B3AEA8" roughness={0.5} metalness={0.1} />
        </RoundedBox>

        {/* 3 Glowing Chest Status Dots (matching reference) */}
        <mesh position={[0.28, 0.36, 0.56]}>
          <sphereGeometry args={[0.042, 16, 16]} />
          <meshBasicMaterial color="#3BB3FF" />
        </mesh>
        <mesh position={[0.42, 0.36, 0.56]}>
          <sphereGeometry args={[0.042, 16, 16]} />
          <meshBasicMaterial color="#DCFF50" />
        </mesh>
        <mesh position={[0.56, 0.36, 0.56]}>
          <sphereGeometry args={[0.042, 16, 16]} />
          <meshBasicMaterial color="#F472B6" />
        </mesh>

        {/* Left Arm (pivots from shoulder) */}
        <group ref={leftArmRef} position={[-0.94, 0.24, 0]}>
          <mesh>
            <sphereGeometry args={[0.28, 24, 24]} />
            <meshStandardMaterial color={shellColor} roughness={0.42} metalness={0.1} />
          </mesh>
          <mesh position={[-0.04, -0.49, 0]}>
            <cylinderGeometry args={[0.2, 0.17, 0.72, 24]} />
            <meshStandardMaterial color="#ABA6A0" roughness={0.48} metalness={0.12} />
          </mesh>
          <mesh position={[-0.06, -0.9, 0]}>
            <sphereGeometry args={[0.17, 20, 20]} />
            <meshStandardMaterial color={darkTrim} roughness={0.4} metalness={0.35} />
          </mesh>
        </group>

        {/* Right Arm (pivots from shoulder for waving hello) */}
        <group ref={rightArmRef} position={[0.94, 0.24, 0]}>
          <mesh>
            <sphereGeometry args={[0.28, 24, 24]} />
            <meshStandardMaterial color={shellColor} roughness={0.42} metalness={0.1} />
          </mesh>
          <mesh position={[0.04, -0.49, 0]}>
            <cylinderGeometry args={[0.2, 0.17, 0.72, 24]} />
            <meshStandardMaterial color="#ABA6A0" roughness={0.48} metalness={0.12} />
          </mesh>
          <mesh position={[0.06, -0.9, 0]}>
            <sphereGeometry args={[0.17, 20, 20]} />
            <meshStandardMaterial color={darkTrim} roughness={0.4} metalness={0.35} />
          </mesh>
        </group>

        {/* Waist / Pelvis */}
        <RoundedBox args={[1.18, 0.34, 0.86]} radius={0.14} smoothness={4} position={[0, -0.78, 0]}>
          <meshStandardMaterial color="#8E8983" roughness={0.48} metalness={0.18} />
        </RoundedBox>

        {/* LEFT LEG */}
        <group position={[-0.38, -1.0, 0]}>
          {/* Hip joint */}
          <mesh position={[0, 0.02, 0]}>
            <sphereGeometry args={[0.22, 20, 20]} />
            <meshStandardMaterial color={darkTrim} roughness={0.4} metalness={0.3} />
          </mesh>
          {/* Leg cylinder */}
          <mesh position={[0, -0.42, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.22, 0.2, 0.78, 24]} />
            <meshStandardMaterial color={shellColor} roughness={0.44} metalness={0.08} />
          </mesh>
          {/* Ankle ring */}
          <mesh position={[0, -0.82, 0]}>
            <cylinderGeometry args={[0.23, 0.23, 0.1, 24]} />
            <meshStandardMaterial color={darkTrim} roughness={0.4} metalness={0.35} />
          </mesh>
          {/* Foot */}
          <RoundedBox args={[0.48, 0.24, 0.74]} radius={0.1} smoothness={5} position={[0, -0.96, 0.12]} castShadow receiveShadow>
            <meshStandardMaterial color={shellColor} roughness={0.42} metalness={0.1} />
          </RoundedBox>
        </group>

        {/* RIGHT LEG */}
        <group position={[0.38, -1.0, 0]}>
          {/* Hip joint */}
          <mesh position={[0, 0.02, 0]}>
            <sphereGeometry args={[0.22, 20, 20]} />
            <meshStandardMaterial color={darkTrim} roughness={0.4} metalness={0.3} />
          </mesh>
          {/* Leg cylinder */}
          <mesh position={[0, -0.42, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.22, 0.2, 0.78, 24]} />
            <meshStandardMaterial color={shellColor} roughness={0.44} metalness={0.08} />
          </mesh>
          {/* Ankle ring */}
          <mesh position={[0, -0.82, 0]}>
            <cylinderGeometry args={[0.23, 0.23, 0.1, 24]} />
            <meshStandardMaterial color={darkTrim} roughness={0.4} metalness={0.35} />
          </mesh>
          {/* Foot */}
          <RoundedBox args={[0.48, 0.24, 0.74]} radius={0.1} smoothness={5} position={[0, -0.96, 0.12]} castShadow receiveShadow>
            <meshStandardMaterial color={shellColor} roughness={0.42} metalness={0.1} />
          </RoundedBox>
        </group>
      </group>
    </group>
  );
}

export default function AiroboCompanion() {
  const [isWaving, setIsWaving] = useState(false);
  const pointerPos = useRef({ x: 0, y: 0 });
  const stageRef = useRef<HTMLDivElement>(null);
  const waveTimeoutRef = useRef<number | null>(null);

  const triggerWave = () => {
    setIsWaving(true);
    if (waveTimeoutRef.current) {
      window.clearTimeout(waveTimeoutRef.current);
    }
    waveTimeoutRef.current = window.setTimeout(() => {
      setIsWaving(false);
    }, 3400);
  };

  // Trigger wave whenever the user scrolls this robot into view
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          triggerWave();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (waveTimeoutRef.current) {
        window.clearTimeout(waveTimeoutRef.current);
      }
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    pointerPos.current = {
      x: THREE.MathUtils.clamp(x, -1, 1),
      y: THREE.MathUtils.clamp(y, -1, 1),
    };
  };

  const handleMouseLeave = () => {
    pointerPos.current = { x: 0, y: 0 };
  };

  return (
    <section className="robo-showcase-section">
      <div
        ref={stageRef}
        className="robo-showcase-stage"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {/* Subtle Blueprint Grid Overlay */}
        <div className="robo-grid-overlay" aria-hidden="true" />

        {/* Ambient Radial Glow */}
        <div
          className="robo-ambient-glow"
          style={{
            background: 'radial-gradient(circle at 50% 48%, rgba(244, 161, 89, 0.16) 0%, transparent 60%)',
          }}
          aria-hidden="true"
        />

        {/* Floating Hello Speech Bubble */}
        <div
          className={`robo-hello-bubble ${isWaving ? 'visible' : ''}`}
          role="status"
          aria-live="polite"
        >
          Hello! 👋
        </div>

        {/* 3D Interactive Robot Canvas */}
        <div className="robo-canvas-wrap" onClick={triggerWave}>
          <Canvas camera={{ position: [0, 0.15, 5.8], fov: 38 }} shadows dpr={[1, 2]}>
            <ambientLight intensity={0.62} />
            <directionalLight position={[4, 6, 5]} intensity={1.35} castShadow />
            <directionalLight position={[-4, 2, -3]} intensity={0.55} color="#F4A159" />
            <pointLight position={[0, 1.2, 2.8]} intensity={0.75} color="#F4A159" />

            <CompanionBotMesh pointerPos={pointerPos} isWaving={isWaving} />

            <ContactShadows
              position={[0, -2.02, 0]}
              opacity={0.5}
              scale={6}
              blur={2.4}
              far={4}
            />
            <Environment preset="studio" />
            <OrbitControls
              enableZoom={false}
              enablePan={false}
              minPolarAngle={Math.PI / 2.6}
              maxPolarAngle={Math.PI / 1.85}
              minAzimuthAngle={-0.65}
              maxAzimuthAngle={0.65}
            />
          </Canvas>
        </div>

        {/* Bottom Left Headline (Reference Style) */}
        <div className="robo-bottom-left">
          <div className="robo-kicker">••</div>
          <div className="robo-tagline-pill">Your Gateway</div>
          <h2 className="robo-headline">To AI &amp; Robotics</h2>
          <p className="robo-caption">
            Published AI, robotics, drones, and IoT guides crafted for the next generation of builders.
          </p>
        </div>

        {/* Bottom Right CTA */}
        <div className="robo-bottom-right">
          <span className="robo-hint">Move cursor or drag to interact</span>
          <Link to="/programs" className="btn-lime-pill">
            <span>Explore Curriculum</span>
            <span className="btn-lime-circle">
              <ArrowUpRight size={16} strokeWidth={2.4} />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
