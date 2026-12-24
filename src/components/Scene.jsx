import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";

const starPositions = new Float32Array(
  Array.from({ length: 130 }, (_, index) => {
    const angle = index * 2.399;
    const radius = 2.8 + (index % 8) * 0.34;
    return [
      Math.cos(angle) * radius,
      Math.sin(angle * 1.17) * radius,
      Math.sin(angle) * radius,
    ];
  }).flat(),
);

function useMotionPreference() {
  const reduceMotion = useRef(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => { reduceMotion.current = preference.matches; };
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  return reduceMotion;
}

function AbstractSculpture({ reduceMotion, scale = 1, position }) {
  const sculpture = useRef();
  const copperRing = useRef();
  const ivoryRing = useRef();
  const core = useRef();
  const satellite = useRef();

  useFrame(({ clock, pointer }) => {
    if (reduceMotion.current) return;
    const time = clock.getElapsedTime();
    sculpture.current.position.y = Math.sin(time * 0.7) * 0.08;
    sculpture.current.rotation.y = time * 0.2 + pointer.x * 0.12;
    sculpture.current.rotation.x = pointer.y * 0.1;
    copperRing.current.rotation.x = time * 0.32;
    copperRing.current.rotation.z = Math.sin(time * 0.45) * 0.24;
    ivoryRing.current.rotation.y = -time * 0.28;
    ivoryRing.current.rotation.x = 0.9 + Math.sin(time * 0.35) * 0.2;
    core.current.rotation.y = -time * 0.38;
    core.current.rotation.z = Math.sin(time * 0.5) * 0.18;
    satellite.current.rotation.y = time * 0.48;
  });

  return (
    <group scale={scale} position={position}>
      <group ref={sculpture}>
        <group ref={copperRing}>
          <mesh>
            <torusGeometry args={[0.92, 0.018, 10, 100]} />
            <meshStandardMaterial color="#C27B4C" metalness={0.78} roughness={0.24} />
          </mesh>
          <mesh position={[0.92, 0, 0]}>
            <icosahedronGeometry args={[0.075, 1]} />
            <meshStandardMaterial color="#E7B86B" metalness={0.52} roughness={0.28} />
          </mesh>
        </group>
        <group ref={ivoryRing} rotation={[0.9, 0.2, 0.35]}>
          <mesh>
            <torusGeometry args={[0.72, 0.014, 8, 96]} />
            <meshStandardMaterial color="#E8DFC9" metalness={0.46} roughness={0.3} />
          </mesh>
        </group>
        <group ref={core}>
          <mesh>
            <icosahedronGeometry args={[0.52, 2]} />
            <meshPhysicalMaterial color="#315B43" metalness={0.34} roughness={0.2} clearcoat={0.9} />
          </mesh>
          <mesh rotation={[0.4, 0.3, 0.2]}>
            <octahedronGeometry args={[0.3, 1]} />
            <meshStandardMaterial color="#D28B55" metalness={0.58} roughness={0.24} />
          </mesh>
        </group>
        <group ref={satellite}>
          <mesh position={[1.08, 0.34, 0]}>
            <sphereGeometry args={[0.09, 20, 16]} />
            <meshStandardMaterial color="#D8BD87" metalness={0.62} roughness={0.26} />
          </mesh>
          <mesh position={[-1.08, -0.34, 0]}>
            <sphereGeometry args={[0.055, 16, 12]} />
            <meshStandardMaterial color="#A8B994" metalness={0.45} roughness={0.32} />
          </mesh>
        </group>
      </group>
      <mesh position={[0, -1.02, 0]}>
        <cylinderGeometry args={[0.66, 0.74, 0.1, 64]} />
        <meshStandardMaterial color="#183425" metalness={0.55} roughness={0.34} />
      </mesh>
      <mesh position={[0, -0.96, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.61, 0.012, 8, 80]} />
        <meshBasicMaterial color="#D28B55" />
      </mesh>
    </group>
  );
}

function SculptureScene({ scale, position }) {
  const reduceMotion = useMotionPreference();
  const stars = useMemo(() => starPositions, []);

  return (
    <>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[stars, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#D8BD87" size={0.014} transparent opacity={0.52} sizeAttenuation />
      </points>
      <ambientLight intensity={0.85} />
      <pointLight position={[2, 2, 3]} color="#F0DFC0" intensity={2.1} />
      <pointLight position={[-2, 1, 1]} color="#C27B4C" intensity={1.5} />
      <pointLight position={[1, -2, 1]} color="#86A98A" intensity={0.8} />
      <AbstractSculpture reduceMotion={reduceMotion} scale={scale} position={position} />
    </>
  );
}

function Scene() {
  return (
    <div className="hero-visual" aria-hidden="true">
      <Canvas
        dpr={[1, 1.4]}
        camera={{ position: [0, 0.25, 5.2], fov: 36 }}
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      >
        <SculptureScene scale={1.05} position={[0, 0.34, 0]} />
      </Canvas>
      <span className="visual-coordinate">KINETIC FORM<br /> / MATERIAL STUDY</span>
      <span className="visual-index">FIG. 01 — ORBITAL OBJECT</span>
    </div>
  );
}

export function AboutScene() {
  return (
    <div className="about-visual" role="img" aria-label="Animated abstract 3D sculpture with rotating rings">
      <Canvas dpr={[1, 1.25]} camera={{ position: [0, 0.2, 4.4], fov: 42 }} gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}>
        <SculptureScene scale={0.75} />
      </Canvas>
      <span className="about-scene-tag tag-interface">01 / IMAGINE</span>
      <span className="about-scene-tag tag-api">02 / BUILD</span>
      <span className="about-scene-tag tag-data">03 / REFINE</span>
    </div>
  );
}

export default Scene;
