import { Component, useMemo, useRef, type ReactNode } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import type { MotionValue } from 'framer-motion';
import * as THREE from 'three';
import { SECTION_THEMES, type SectionId } from '../data/portfolio';

interface Scene3DProps {
  activeSection: SectionId;
  scrollYProgress: MotionValue<number>;
}

class WebGLErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

function DynamicLighting({ activeSection }: { activeSection: SectionId }) {
  const keyLightRef = useRef<THREE.PointLight>(null);
  const rimLightRef = useRef<THREE.PointLight>(null);

  const targetPrimary = useMemo(() => new THREE.Color(), []);
  const targetSecondary = useMemo(() => new THREE.Color(), []);

  useFrame((_, delta) => {
    const theme = SECTION_THEMES[activeSection];
    targetPrimary.set(theme.lightPrimary);
    targetSecondary.set(theme.lightSecondary);

    const step = Math.min(1, delta * 2.5);
    if (keyLightRef.current) {
      keyLightRef.current.color.lerp(targetPrimary, step);
    }
    if (rimLightRef.current) {
      rimLightRef.current.color.lerp(targetSecondary, step);
    }
  });

  return (
    <>
      <ambientLight intensity={0.45} color="#cbd5e1" />
      <directionalLight position={[4, 6, 5]} intensity={1.15} color="#e2e8f0" />
      <pointLight
        ref={keyLightRef}
        position={[-5, 3, 4]}
        intensity={28}
        distance={24}
        color={SECTION_THEMES[activeSection].lightPrimary}
      />
      <pointLight
        ref={rimLightRef}
        position={[5, -3, 3]}
        intensity={26}
        distance={24}
        color={SECTION_THEMES[activeSection].lightSecondary}
      />
    </>
  );
}

function CameraRig({
  scrollYProgress,
}: {
  scrollYProgress: MotionValue<number>;
}) {
  const targetPos = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    const scrollProgress = scrollYProgress.get();
    const px = state.pointer.x * 0.65;
    const py = state.pointer.y * 0.45;
    const scrollYOffset = -scrollProgress * 2.6;
    const scrollZOffset = Math.sin(scrollProgress * Math.PI) * -1.4;

    targetPos.set(px, py + scrollYOffset, 9.2 + scrollZOffset);
    state.camera.position.lerp(targetPos, Math.min(1, delta * 3.2));
    state.camera.lookAt(px * 0.25, scrollYOffset * 0.65, 0);
  });

  return null;
}

function AbstractSculpture({
  activeSection,
  scrollYProgress,
}: {
  activeSection: SectionId;
  scrollYProgress: MotionValue<number>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const knotRef = useRef<THREE.Mesh>(null);
  const glassRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const accentColor = useMemo(() => new THREE.Color(), []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const scrollProgress = scrollYProgress.get();
    const theme = SECTION_THEMES[activeSection];
    accentColor.set(theme.accentHex);

    if (groupRef.current) {
      const targetY = -scrollProgress * 2.2 + Math.sin(t * 0.5) * 0.14;
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        targetY,
        Math.min(1, delta * 3),
      );
    }

    if (knotRef.current) {
      knotRef.current.rotation.x = t * 0.18 + scrollProgress * 1.4;
      knotRef.current.rotation.y = t * 0.24;
    }

    if (glassRef.current) {
      glassRef.current.rotation.y = -t * 0.28;
      glassRef.current.rotation.z = t * 0.16;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.14;
      ring1Ref.current.rotation.x = Math.PI * 0.36 + Math.sin(t * 0.35) * 0.12;
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.18;
      ring2Ref.current.rotation.y = Math.PI * 0.22 + Math.cos(t * 0.3) * 0.14;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Hero Metallic Abstract Torus Knot */}
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.55}>
        <mesh ref={knotRef} position={[3.6, 0.3, -2.4]} scale={0.9}>
          <torusKnotGeometry args={[1.05, 0.28, 128, 24]} />
          <meshStandardMaterial
            color="#a5b4fc"
            metalness={0.9}
            roughness={0.16}
          />
        </mesh>
      </Float>

      {/* Glass Geometric Polyhedron Left */}
      <Float speed={1.8} rotationIntensity={0.45} floatIntensity={0.65}>
        <group position={[-4.2, 1.3, -2.8]}>
          <mesh ref={glassRef}>
            <icosahedronGeometry args={[1.05, 0]} />
            <meshPhysicalMaterial
              color="#7dd3fc"
              metalness={0.15}
              roughness={0.08}
              transparent
              opacity={0.28}
              clearcoat={1}
              clearcoatRoughness={0.08}
            />
          </mesh>
          <mesh scale={1.03}>
            <icosahedronGeometry args={[1.05, 0]} />
            <meshBasicMaterial
              color="#a78bfa"
              wireframe
              transparent
              opacity={0.22}
            />
          </mesh>
        </group>
      </Float>

      {/* Floating Metallic Spheres */}
      <Float speed={1.4} floatIntensity={0.7}>
        <mesh position={[-3.3, -2.4, -1.9]}>
          <sphereGeometry args={[0.42, 32, 32]} />
          <meshStandardMaterial
            color="#c4b5fd"
            metalness={0.95}
            roughness={0.12}
          />
        </mesh>
      </Float>

      <Float speed={1.9} floatIntensity={0.8}>
        <mesh position={[4.5, -2.6, -3.1]}>
          <sphereGeometry args={[0.56, 32, 32]} />
          <meshStandardMaterial
            color="#38bdf8"
            metalness={0.92}
            roughness={0.15}
          />
        </mesh>
      </Float>

      <Float speed={1.2} floatIntensity={0.5}>
        <mesh position={[0.4, 2.9, -4.2]}>
          <sphereGeometry args={[0.32, 28, 28]} />
          <meshStandardMaterial
            color="#e2e8f0"
            metalness={0.95}
            roughness={0.1}
          />
        </mesh>
      </Float>

      {/* Glass Octahedron Mid-Depth */}
      <Float speed={1.6} rotationIntensity={0.5} floatIntensity={0.6}>
        <mesh position={[-1.4, -4.1, -2.6]} rotation={[0.5, 0.7, 0.2]}>
          <octahedronGeometry args={[0.72, 0]} />
          <meshPhysicalMaterial
            color="#a78bfa"
            metalness={0.2}
            roughness={0.1}
            transparent
            opacity={0.32}
            clearcoat={1}
          />
        </mesh>
      </Float>

      {/* Volumetric Orbital Rings */}
      <mesh ref={ring1Ref} position={[2.8, -0.6, -3.8]}>
        <torusGeometry args={[2.5, 0.014, 16, 120]} />
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.38} />
      </mesh>

      <mesh ref={ring2Ref} position={[-2.6, -1.5, -4.4]}>
        <torusGeometry args={[2.9, 0.012, 16, 120]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.28} />
      </mesh>
    </group>
  );
}

function ParticleAtmosphere({ activeSection }: { activeSection: SectionId }) {
  const color = SECTION_THEMES[activeSection].accentHex;
  return (
    <>
      <Sparkles
        count={95}
        scale={[18, 16, 10]}
        size={1.8}
        speed={0.3}
        opacity={0.55}
        color={color}
      />
      <Sparkles
        count={65}
        scale={[16, 14, 8]}
        size={1.2}
        speed={0.2}
        opacity={0.35}
        color="#e2e8f0"
      />
    </>
  );
}

export default function Scene3D({
  activeSection,
  scrollYProgress,
}: Scene3DProps) {
  return (
    <WebGLErrorBoundary>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
      >
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 9.2], fov: 42 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
        >
          <DynamicLighting activeSection={activeSection} />
          <CameraRig scrollYProgress={scrollYProgress} />
          <AbstractSculpture
            activeSection={activeSection}
            scrollYProgress={scrollYProgress}
          />
          <ParticleAtmosphere activeSection={activeSection} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
