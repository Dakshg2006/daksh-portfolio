
import { useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  Sparkles,
  Environment,
  MeshDistortMaterial,
  MeshWobbleMaterial,
  Torus,
  TorusKnot,
  Octahedron,
  Icosahedron,
} from "@react-three/drei";
import * as THREE from "three";

function MainSculpture() {
  const groupRef = useRef();

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    groupRef.current.rotation.y += delta * 0.16;
    groupRef.current.rotation.x = THREE.MathUtils.damp(
      groupRef.current.rotation.x,
      state.pointer.y * 0.2,
      3,
      delta
    );
    groupRef.current.rotation.z = THREE.MathUtils.damp(
      groupRef.current.rotation.z,
      -state.pointer.x * 0.2,
      3,
      delta
    );
  });

  return (
    <group ref={groupRef}>
      {/* Main abstract sculpture */}
      <TorusKnot args={[0.95, 0.28, 180, 24, 2, 5]}>
        <MeshDistortMaterial
          color="#9b7bff"
          roughness={0.12}
          metalness={0.85}
          distort={0.28}
          speed={2}
        />
      </TorusKnot>

      {/* Inner geometric core */}
      <mesh scale={0.55}>
        <icosahedronGeometry args={[1, 2]} />
        <meshStandardMaterial
          color="#1de2ff"
          metalness={0.9}
          roughness={0.16}
          wireframe
        />
      </mesh>

      {/* Outer sculpture ring */}
      <Torus args={[1.65, 0.018, 16, 160]}>
        <meshStandardMaterial
          color="#b69aff"
          emissive="#7545ff"
          emissiveIntensity={1.5}
        />
      </Torus>

      <Torus args={[1.85, 0.012, 16, 160]}>
        <meshStandardMaterial
          color="#19dfff"
          emissive="#19dfff"
          emissiveIntensity={1.2}
        />
      </Torus>
    </group>
  );
}

function FloatingGeometry() {
  return (
    <>
      <Float speed={2.2} rotationIntensity={2} floatIntensity={1.5}>
        <mesh position={[-2.1, 1.25, -0.7]} scale={0.32}>
          <octahedronGeometry args={[1, 0]} />
          <MeshWobbleMaterial
            color="#18dff5"
            factor={0.3}
            speed={2}
            metalness={0.8}
            roughness={0.15}
          />
        </mesh>
      </Float>

      <Float speed={1.8} rotationIntensity={1.8} floatIntensity={2}>
        <mesh position={[2.1, -1.2, -0.5]} scale={0.42}>
          <icosahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#a17aff"
            metalness={0.9}
            roughness={0.18}
            wireframe
          />
        </mesh>
      </Float>

      <Float speed={2.5} rotationIntensity={2} floatIntensity={1.4}>
        <mesh position={[1.9, 1.35, -1]} scale={0.22}>
          <tetrahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#f2a6ff"
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
      </Float>

      <Float speed={1.5} rotationIntensity={2} floatIntensity={1.8}>
        <mesh position={[-1.9, -1.3, -0.6]} scale={0.28}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#a18aff"
            metalness={0.9}
            roughness={0.15}
          />
        </mesh>
      </Float>
    </>
  );
}

function SceneContents() {
  const sceneRef = useRef();

  useFrame((state, delta) => {
    if (!sceneRef.current) return;

    sceneRef.current.rotation.y = THREE.MathUtils.damp(
      sceneRef.current.rotation.y,
      state.pointer.x * 0.12,
      2,
      delta
    );
  });

  return (
    <group ref={sceneRef}>
      <MainSculpture />
      <FloatingGeometry />

      <Sparkles
        count={100}
        scale={6}
        size={2.5}
        speed={0.35}
        color="#c5aaff"
      />

      <Sparkles
        count={45}
        scale={5}
        size={3}
        speed={0.6}
        color="#20dcff"
      />
    </group>
  );
}

function Lighting() {
  return (
    <>
      <ambientLight intensity={0.65} />

      <directionalLight
        position={[4, 5, 5]}
        intensity={2.5}
        color="#c6aaff"
      />

      <pointLight
        position={[-4, 1, 3]}
        intensity={3}
        color="#18dfff"
      />

      <pointLight
        position={[3, -3, 2]}
        intensity={2.5}
        color="#9b59ff"
      />

      <Environment preset="city" />
    </>
  );
}

export default function Scene3D() {
  return (
    <div className="scene-container">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <Lighting />
          <SceneContents />
        </Suspense>
      </Canvas>
    </div>
  );
}
