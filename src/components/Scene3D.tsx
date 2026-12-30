import { Component, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";
import { prefersReducedMotion } from "@/lib/smooth-scroll";

// Pointer position in -1..1, shared with the render loop (the canvas itself ignores pointer events).
const pointer = { x: 0, y: 0 };

const damp = (dt: number, speed = 4) => 1 - Math.exp(-dt * speed);

/** Drifting star field that parallaxes with scroll. */
function Particles({ count = 1300 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 30;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 22;
      arr[i * 3 + 2] = -Math.random() * 16 + 3;
    }
    return arr;
  }, [count]);

  useFrame((_, dt) => {
    const p = ref.current;
    if (!p) return;
    p.rotation.y += dt * 0.012;
    p.position.y = window.scrollY * 0.0011;
    p.rotation.x = THREE.MathUtils.lerp(p.rotation.x, pointer.y * 0.04, damp(dt, 2));
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.035} color="#c4b5fd" transparent opacity={0.75} sizeAttenuation depthWrite={false} />
    </points>
  );
}

/** The centrepiece: a liquid purple core inside a wireframe shell with orbiting rings. */
function Core({ home }: { home: boolean }) {
  const group = useRef<THREE.Group>(null);
  const spin = useRef<THREE.Group>(null);
  const shell = useRef<THREE.Mesh>(null);
  const ringA = useRef<THREE.Group>(null);
  const ringB = useRef<THREE.Group>(null);
  const { viewport } = useThree();
  const target = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, dt) => {
    const g = group.current;
    if (!g) return;

    const narrow = viewport.width < 7;
    const scroll = window.scrollY / window.innerHeight;
    const lift = scroll * viewport.height * 0.6;
    let scale: number;

    if (home && !narrow) {
      target.set(viewport.width * 0.25, 0.05 + lift, 0);
      scale = Math.min(1, viewport.width / 11.5);
    } else if (home) {
      target.set(viewport.width * 0.22, viewport.height * 0.3 + lift, -1.5);
      scale = 0.5;
    } else {
      target.set(viewport.width * 0.36, viewport.height * 0.3 + lift, -2);
      scale = narrow ? 0.34 : 0.5;
    }

    const k = damp(dt);
    g.position.lerp(target, k);
    g.scale.setScalar(THREE.MathUtils.lerp(g.scale.x, scale, k));

    if (spin.current) {
      spin.current.rotation.y += dt * 0.18;
      spin.current.rotation.x = THREE.MathUtils.lerp(spin.current.rotation.x, scroll * 0.9 - pointer.y * 0.25, k);
      spin.current.rotation.z = THREE.MathUtils.lerp(spin.current.rotation.z, pointer.x * 0.2, k);
    }
    if (shell.current) {
      shell.current.rotation.y -= dt * 0.08;
      shell.current.rotation.x += dt * 0.04;
    }
    if (ringA.current) ringA.current.rotation.z += dt * 0.35;
    if (ringB.current) ringB.current.rotation.z -= dt * 0.22;
  });

  return (
    <group ref={group} position={[6, 0, 0]} scale={0.6}>
      <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.7}>
        <group ref={spin}>
          <mesh>
            <icosahedronGeometry args={[1.2, 24]} />
            <MeshDistortMaterial
              color="#6d28d9"
              emissive="#2e1065"
              emissiveIntensity={0.55}
              roughness={0.18}
              metalness={0.35}
              distort={0.38}
              speed={1.6}
            />
          </mesh>

          <mesh ref={shell}>
            <icosahedronGeometry args={[1.85, 1]} />
            <meshBasicMaterial color="#a78bfa" wireframe transparent opacity={0.16} />
          </mesh>

          <group rotation={[Math.PI / 2.4, 0.3, 0]}>
            <group ref={ringA}>
              <mesh>
                <torusGeometry args={[2.3, 0.01, 12, 160]} />
                <meshBasicMaterial color="#c4b5fd" transparent opacity={0.7} />
              </mesh>
              <mesh position={[2.3, 0, 0]}>
                <sphereGeometry args={[0.07, 16, 16]} />
                <meshBasicMaterial color="#f0abfc" />
              </mesh>
            </group>
          </group>

          <group rotation={[Math.PI / 1.7, -0.5, 0]}>
            <group ref={ringB}>
              <mesh>
                <torusGeometry args={[2.65, 0.007, 12, 160]} />
                <meshBasicMaterial color="#8b5cf6" transparent opacity={0.5} />
              </mesh>
              <mesh position={[-2.65, 0, 0]}>
                <sphereGeometry args={[0.05, 16, 16]} />
                <meshBasicMaterial color="#ddd6fe" />
              </mesh>
            </group>
          </group>
        </group>
      </Float>
    </group>
  );
}

const floaters: { position: [number, number, number]; shape: "octa" | "torus" | "tetra" | "box"; size: number }[] = [
  { position: [-6.2, 2.4, -4], shape: "octa", size: 0.55 },
  { position: [-4.6, -3.2, -3], shape: "torus", size: 0.45 },
  { position: [6.4, -3.6, -5], shape: "tetra", size: 0.6 },
  { position: [1.6, 3.9, -6], shape: "box", size: 0.45 },
  { position: [-1.8, -4.6, -7], shape: "octa", size: 0.5 },
];

/** Small wireframe solids drifting in the background at different depths. */
function Floaters() {
  const ref = useRef<THREE.Group>(null);

  useFrame((_, dt) => {
    const g = ref.current;
    if (!g) return;
    g.position.y = THREE.MathUtils.lerp(g.position.y, window.scrollY * 0.0022, damp(dt));
    g.position.x = THREE.MathUtils.lerp(g.position.x, pointer.x * 0.25, damp(dt, 2));
    g.children.forEach((child, i) => {
      child.rotation.x += dt * (0.1 + i * 0.03);
      child.rotation.y += dt * (0.14 + i * 0.02);
    });
  });

  return (
    <group ref={ref}>
      {floaters.map((f, i) => (
        <mesh key={i} position={f.position}>
          {f.shape === "octa" && <octahedronGeometry args={[f.size]} />}
          {f.shape === "torus" && <torusGeometry args={[f.size, f.size * 0.32, 10, 28]} />}
          {f.shape === "tetra" && <tetrahedronGeometry args={[f.size]} />}
          {f.shape === "box" && <boxGeometry args={[f.size, f.size, f.size]} />}
          <meshBasicMaterial color={i % 2 ? "#e879f9" : "#a78bfa"} wireframe transparent opacity={0.35} />
        </mesh>
      ))}
    </group>
  );
}

/** If WebGL is unavailable the site simply shows the CSS backdrop. */
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

const Scene3D = ({ home }: { home: boolean }) => {
  const [ready, setReady] = useState(false);
  const still = useMemo(prefersReducedMotion, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <SceneBoundary>
      <div
        aria-hidden
        className="fixed inset-0 -z-10 pointer-events-none transition-opacity duration-1000"
        style={{ opacity: ready ? 1 : 0 }}
      >
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 7], fov: 45 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          frameloop={still ? "demand" : "always"}
          onCreated={() => setReady(true)}
        >
          <ambientLight intensity={0.55} />
          <directionalLight position={[3, 4, 5]} intensity={2.2} />
          <pointLight position={[-4, -2, 3]} intensity={60} color="#e879f9" />
          <pointLight position={[5, 3, -1]} intensity={50} color="#818cf8" />
          <Particles />
          <Floaters />
          <Core home={home} />
        </Canvas>
      </div>
    </SceneBoundary>
  );
};

export default Scene3D;
