import React, { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Float, Environment, useGLTF } from '@react-three/drei'
import styles from './DishViewer.module.css'

// Loaded GLTF model (use this when you have a real .glb)
function DishModel({ modelUrl }) {
  const { scene } = useGLTF(modelUrl)
  return <primitive object={scene} scale={1.5} />
}

// Fallback procedural geometry when no model is available
function ProceduralDish({ dish }) {
  const meshRef = useRef()

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.4
    }
  })

  const geometryProps = {
    sphere:    <sphereGeometry args={[1, 32, 32]} />,
    cylinder:  <cylinderGeometry args={[0.8, 1, 0.6, 32]} />,
    box:       <boxGeometry args={[1.6, 0.5, 1.2]} />,
  }

  return (
    <group>
      {/* Plate */}
      <mesh position={[0, -0.55, 0]}>
        <cylinderGeometry args={[1.4, 1.3, 0.08, 48]} />
        <meshStandardMaterial color="#f5ecd7" metalness={0.1} roughness={0.4} />
      </mesh>
      {/* Plate rim */}
      <mesh position={[0, -0.51, 0]}>
        <torusGeometry args={[1.35, 0.06, 8, 48]} />
        <meshStandardMaterial color="#e8d5b0" metalness={0.2} roughness={0.3} />
      </mesh>
      {/* Food */}
      <mesh ref={meshRef} position={[0, 0, 0]}>
        {geometryProps[dish.shape] || geometryProps.sphere}
        <meshStandardMaterial
          color={dish.color}
          roughness={0.5}
          metalness={0.05}
        />
      </mesh>
      {/* Garnish dots */}
      {[0, 1, 2, 3, 4].map(i => (
        <mesh
          key={i}
          position={[
            Math.cos(i * Math.PI * 0.4) * 0.9,
            -0.48,
            Math.sin(i * Math.PI * 0.4) * 0.9,
          ]}
        >
          <sphereGeometry args={[0.05, 8, 8]} />
          <meshStandardMaterial color={dish.accentColor} />
        </mesh>
      ))}
    </group>
  )
}

export default function DishViewer({ dish }) {
  if (!dish) return null

  return (
    <div className={styles.viewer}>
      <Canvas
        camera={{ position: [0, 1.5, 4], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.4} />
        <spotLight
          position={[5, 8, 5]}
          angle={0.3}
          penumbra={1}
          intensity={2}
          color="#ffe8c0"
          castShadow
        />
        <pointLight position={[-3, 3, -3]} intensity={0.8} color="#c9973a" />

        <Suspense fallback={null}>
          <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.4}>
            {dish.modelUrl ? (
              <DishModel modelUrl={dish.modelUrl} />
            ) : (
              <ProceduralDish dish={dish} />
            )}
          </Float>
          <Environment preset="restaurant" />
        </Suspense>

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 1.8}
          autoRotate
          autoRotateSpeed={0.8}
        />
      </Canvas>

      <div className={styles.hint}>drag to rotate</div>
    </div>
  )
}
