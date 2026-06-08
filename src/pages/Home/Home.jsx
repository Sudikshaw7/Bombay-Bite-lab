import React, { Suspense, useRef } from 'react'
import { Link } from 'react-router-dom'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Environment, Sparkles } from '@react-three/drei'
import { motion } from 'framer-motion'
import styles from './Home.module.css'

function HeroScene() {
  const groupRef = useRef()

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.elapsedTime * 0.15
    }
  })

  return (
    <>
      <ambientLight intensity={0.3} />
      <spotLight position={[10, 10, 5]} angle={0.2} penumbra={1} intensity={3} color="#ffe0a0" />
      <pointLight position={[-5, 5, -5]} intensity={1} color="#c9973a" />

      <group ref={groupRef}>
        <Float speed={1.2} floatIntensity={0.5}>
          {/* Main plate */}
          <mesh position={[0, 0, 0]}>
            <cylinderGeometry args={[1.6, 1.5, 0.1, 64]} />
            <meshStandardMaterial color="#f5ecd7" roughness={0.3} metalness={0.1} />
          </mesh>
          {/* Food center */}
          <mesh position={[0, 0.25, 0]}>
            <sphereGeometry args={[0.7, 32, 32]} />
            <meshStandardMaterial color="#7a3520" roughness={0.6} />
          </mesh>
          {/* Garnish */}
          <mesh position={[0.6, 0.1, 0.4]}>
            <sphereGeometry args={[0.12, 16, 16]} />
            <meshStandardMaterial color="#c9973a" />
          </mesh>
          <mesh position={[-0.5, 0.1, 0.6]}>
            <sphereGeometry args={[0.08, 16, 16]} />
            <meshStandardMaterial color="#e8d090" />
          </mesh>
        </Float>

        {/* Side dishes */}
        <Float speed={1.8} floatIntensity={0.3} rotationIntensity={0.2}>
          <mesh position={[2.8, -0.5, -1]}>
            <cylinderGeometry args={[0.7, 0.65, 0.08, 32]} />
            <meshStandardMaterial color="#f5ecd7" roughness={0.3} />
          </mesh>
          <mesh position={[2.8, -0.2, -1]}>
            <sphereGeometry args={[0.35, 16, 16]} />
            <meshStandardMaterial color="#c06030" roughness={0.5} />
          </mesh>
        </Float>

        <Float speed={2} floatIntensity={0.4} rotationIntensity={0.3}>
          <mesh position={[-2.6, -0.3, -0.8]}>
            <cylinderGeometry args={[0.6, 0.55, 0.08, 32]} />
            <meshStandardMaterial color="#f5ecd7" roughness={0.3} />
          </mesh>
          <mesh position={[-2.6, 0, -0.8]}>
            <cylinderGeometry args={[0.3, 0.4, 0.3, 32]} />
            <meshStandardMaterial color="#3a2010" roughness={0.4} />
          </mesh>
        </Float>
      </group>

      <Sparkles count={60} scale={8} size={1.5} speed={0.3} color="#c9973a" opacity={0.6} />
      <Environment preset="restaurant" />
    </>
  )
}

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
}

export default function Home() {
  return (
    <main className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroCanvas}>
          <Canvas camera={{ position: [0, 2, 7], fov: 50 }} gl={{ alpha: true }}>
            <Suspense fallback={null}>
              <HeroScene />
            </Suspense>
          </Canvas>
        </div>

        <div className={styles.heroContent}>
          <motion.p
            className={styles.tag}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={{ delay: 0.2 }}
          >
            Est. 2019 · Fine Dining
          </motion.p>
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={{ delay: 0.35 }}
          >
            Where fire <em>meets</em><br />flavour
          </motion.h1>
          <motion.p
            className={styles.heroSub}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={{ delay: 0.5 }}
          >
            Seasonal tasting menus crafted from the finest ingredients.
            An experience unlike any other.
          </motion.p>
          <motion.div
            className={styles.heroCta}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={{ delay: 0.65 }}
          >
            <Link to="/reservations" className={styles.btnPrimary}>Reserve a Table</Link>
            <Link to="/menu" className={styles.btnGhost}>View Menu</Link>
          </motion.div>
        </div>
      </section>

      {/* Features strip */}
      <section className={styles.features}>
        {[
          { icon: '✦', title: 'Seasonal Menu', desc: 'Changed weekly with local produce' },
          { icon: '◈', title: 'Private Dining', desc: 'Exclusive rooms for up to 20 guests' },
          { icon: '◇', title: 'Wine Cellar', desc: '300+ labels from around the world' },
        ].map((f, i) => (
          <motion.div
            key={f.title}
            className={styles.feature}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12 }}
          >
            <span className={styles.featureIcon}>{f.icon}</span>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </motion.div>
        ))}
      </section>
    </main>
  )
}
