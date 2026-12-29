// src/components/layout/RootLayout.jsx
import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { motion, MotionConfig } from 'framer-motion'
import Navbar from './Navbar'
import Footer from './Footer'
import { useSmoothScroll } from '../../hooks/useSmoothScroll'

export default function RootLayout() {
  useSmoothScroll()
  const location = useLocation()

  // Scroll to top on route change
  useEffect(() => { window.scrollTo(0, 0) }, [location.pathname])

  return (
    // reducedMotion="user": animations respect the visitor's "reduce motion" setting.
    // Each page section sets its own colour band (.band-paper / .band-ink / .band-cyan).
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="flex-1"
        >
          <Outlet />
        </motion.main>
        <Footer />
      </div>
    </MotionConfig>
  )
}
