import React, { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar/Navbar.jsx'
import Footer from './components/Footer/Footer.jsx'

const Home = lazy(() => import('./pages/Home/Home.jsx'))
const Menu = lazy(() => import('./pages/Menu/Menu.jsx'))
const Order = lazy(() => import('./pages/Order/Order.jsx'))
const Reservations = lazy(() => import('./pages/Reservations/Reservations.jsx'))
const About = lazy(() => import('./pages/About/About.jsx'))

function LoadingScreen() {
  return (
    <div style={{
      height: '100vh', display: 'flex', alignItems: 'center',
      justifyContent: 'center', background: '#0d0c0a',
      fontFamily: "'Cormorant Garamond', serif",
      fontSize: '1.5rem', color: '#c9973a', letterSpacing: '0.2em'
    }}>
      EMBER & OAK
    </div>
  )
}

export default function App() {
  return (
    <>
      <Navbar />
      <AnimatePresence mode="wait">
        <Suspense fallback={<LoadingScreen />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/order" element={<Order />} />
            <Route path="/reservations" element={<Reservations />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </Suspense>
      </AnimatePresence>
      <Footer />
    </>
  )
}
