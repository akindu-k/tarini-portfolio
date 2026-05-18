import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Float, Stars, MeshDistortMaterial } from '@react-three/drei'

function Gem({ position, scale = 0.4, color = '#3b82f6', speed = 2, distort = 0 }) {
  return (
    <Float speed={speed} rotationIntensity={0.9} floatIntensity={0.8} floatingRange={[-0.3, 0.3]}>
      <mesh position={position} scale={scale}>
        <octahedronGeometry args={[1, 0]} />
        {distort > 0 ? (
          <MeshDistortMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.25}
            metalness={0.9}
            roughness={0.08}
            distort={distort}
            speed={2}
          />
        ) : (
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.2}
            metalness={0.9}
            roughness={0.08}
          />
        )}
      </mesh>
    </Float>
  )
}

function ThreadSpool({ position }) {
  return (
    <Float speed={1.3} rotationIntensity={0.5} floatIntensity={0.6}>
      <mesh position={position} rotation={[Math.PI / 2.2, 0.3, 0.5]}>
        <torusGeometry args={[1.1, 0.28, 20, 50]} />
        <meshStandardMaterial
          color="#818cf8"
          emissive="#6366f1"
          emissiveIntensity={0.3}
          metalness={0.85}
          roughness={0.12}
        />
      </mesh>
    </Float>
  )
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.25} />
      <pointLight position={[5, 4, 3]} color="#60a5fa" intensity={6} />
      <pointLight position={[-5, -3, 2]} color="#818cf8" intensity={4} />
      <pointLight position={[0, -5, 4]} color="#3b82f6" intensity={2.5} />

      <Stars radius={90} depth={60} count={350} factor={3} saturation={0.2} fade speed={0.4} />

      <Gem position={[3.5, 1.8, -1.5]} scale={0.38} color="#60a5fa" speed={2.4} />
      <Gem position={[-3.2, -1.2, -2.5]} scale={0.52} color="#818cf8" speed={1.7} distort={0.25} />
      <Gem position={[2.2, -2.8, -1]} scale={0.28} color="#3b82f6" speed={3.1} />
      <Gem position={[-1.8, 2.8, -3.5]} scale={0.44} color="#a5b4fc" speed={2.1} />
      <Gem position={[0.5, 3.2, -4.5]} scale={0.55} color="#6366f1" speed={1.5} distort={0.15} />

      <ThreadSpool position={[-3.8, -2.8, -4.5]} />
    </>
  )
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 0 }}>
      <Canvas
        camera={{ position: [0, 0, 6], fov: 55 }}
        gl={{ alpha: true, antialias: true }}
        dpr={[1, 1.5]}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  )
}
