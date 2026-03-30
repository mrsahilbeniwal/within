import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'

import * as THREE from 'three'

function AbstractShape() {
  const meshRef = useRef<THREE.Mesh>(null!)

  useFrame((state, delta) => {
    meshRef.current.rotation.x += delta * 0.2
    meshRef.current.rotation.y += delta * 0.3
    // Simulate floating
    meshRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.2
  })

  return (
    <mesh ref={meshRef}>
      <octahedronGeometry args={[2, 0]} />
      <meshStandardMaterial 
        color="#8545e8" // primary
        roughness={0.1}
        metalness={0.8}
        envMapIntensity={2}
      />
      {/* Wireframe overlay for abstract tech look */}
      <mesh scale={1.01}>
        <octahedronGeometry args={[2, 0]} />
        <meshBasicMaterial color="#5DADE2" wireframe transparent opacity={0.3} />
      </mesh>
    </mesh>
  )
}

function FloatingRing() {
    const meshRef = useRef<THREE.Mesh>(null!)
  
    useFrame((_state, delta) => {
      meshRef.current.rotation.x -= delta * 0.4
      meshRef.current.rotation.y += delta * 0.1
    })
  
    return (
      <mesh ref={meshRef}>
        <torusGeometry args={[3, 0.05, 16, 100]} />
        <meshStandardMaterial 
          color="#FFD700" // accent
          roughness={0.3}
          metalness={1.0}
        />
      </mesh>
    )
  }

export default function Scene3D() {
  return (
    <div className="absolute inset-0 pointer-events-none -z-10">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} color="#E6E6FA" />
        <pointLight position={[-10, -10, -5]} intensity={1} color="#FFD700" />
        <AbstractShape />
        <FloatingRing />
      </Canvas>
    </div>
  )
}
