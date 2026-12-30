// src/components/layout/Navbar.jsx
import { useState, useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Home, User, Briefcase, FolderOpen, Mail, ArrowUpRight } from 'lucide-react'
import { cn } from '../../utils/cn'

const navLinks = [
  { label: 'Home',       to: '/',           icon: Home },
  { label: 'About',      to: '/about',      icon: User },
  { label: 'Experience', to: '/experience', icon: Briefcase },
  { label: 'Portfolio',  to: '/portfolio',  icon: FolderOpen },
  { label: 'Contact',    to: '/contact',    icon: Mail },
]

export default function Navbar() {
  const [scrolled, setScrolled]     = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const location = useLocation()

  // Close drawer on route change
  useEffect(() => { setDrawerOpen(false) }, [location])

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [drawerOpen])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* ── Top Bar ── */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0,   opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          // Centred with margins, not -translate-x-1/2: framer-motion's transform would override that class
          'fixed top-5 inset-x-0 mx-auto z-50',
          'transition-all duration-500',
          // Mobile: just the hamburger, no bar
          'md:w-[calc(100%-32px)] md:max-w-5xl md:px-5 md:py-3 md:rounded-full',
          scrolled
            ? 'md:bg-white/20 md:backdrop-blur-2xl md:border md:border-white/40 md:shadow-panel'
            : 'md:bg-white/10 md:backdrop-blur-xl md:border md:border-white/25 md:shadow-glass',
        )}
      >
        <div className="flex items-center justify-between gap-6 md:flex">
          {/* Hamburger — mobile only, floating */}
          <button
            onClick={() => setDrawerOpen(v => !v)}
            className="md:hidden fixed top-5 right-4 z-50 p-2.5 rounded-full glass-md border border-white/25 text-white hover:bg-white/15 transition-colors shadow-panel"
            aria-label="Toggle menu"
          >
            {drawerOpen ? <X size={18} /> : <Menu size={18} />}
          </button>

          {/* Brand — hidden on mobile, shown on desktop */}
          <NavLink to="/" className="hidden md:block font-heading font-bold text-white text-lg tracking-widest uppercase shrink-0">
            ALTAMASH.
          </NavLink>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map(({ label, to }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  cn(
                    'font-heading font-medium text-[13px] tracking-wide transition-colors duration-200',
                    isActive ? 'text-white' : 'text-white/65 hover:text-white/90',
                  )
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          {/* CTA */}
          <a
            href="/contact"
            className="hidden md:inline-flex btn-primary text-xs px-5 py-2.5"
          >
            Book a Call
          </a>

          {/* Spacer removed — hamburger is now fixed positioned */}
        </div>
      </motion.header>

      {/* ── Slide-in Mobile Drawer ── */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            {/* Backdrop overlay */}
            <motion.div
              key="drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-40 bg-navy/60 backdrop-blur-sm"
              onClick={() => setDrawerOpen(false)}
            />

            {/* Drawer panel — slides from left */}
            <motion.div
              key="drawer-panel"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-0 left-0 bottom-0 z-50 w-72 max-w-[80vw] glass-md border-r border-white/15 shadow-panel flex flex-col"
            >
              {/* Drawer header */}
              <div className="flex items-center justify-between px-6 pt-7 pb-4">
                <span className="font-heading font-bold text-white text-lg tracking-widest uppercase">
                  ALTAMASH.
                </span>
                <button
                  onClick={() => setDrawerOpen(false)}
                  className="w-9 h-9 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/20 transition-all"
                  aria-label="Close menu"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Divider */}
              <div className="h-px bg-white/10 mx-6" />

              {/* Nav links */}
              <nav className="flex flex-col gap-1 px-4 py-5 flex-1">
                {navLinks.map(({ label, to, icon: Icon }, i) => (
                  <motion.div
                    key={to}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.25, delay: 0.08 + i * 0.04 }}
                  >
                    <NavLink
                      to={to}
                      end={to === '/'}
                      className={({ isActive }) =>
                        cn(
                          'flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group',
                          isActive
                            ? 'bg-primary/15 text-white border border-primary/25'
                            : 'text-white/65 hover:text-white hover:bg-white/8 border border-transparent',
                        )
                      }
                    >
                      <Icon size={18} className="shrink-0 group-hover:text-primary transition-colors" />
                      <span className="font-heading font-semibold text-sm tracking-wide">
                        {label}
                      </span>
                    </NavLink>
                  </motion.div>
                ))}
              </nav>

              {/* Bottom CTA */}
              <div className="px-6 pb-8">
                <div className="h-px bg-white/10 mb-5" />
                <NavLink
                  to="/contact"
                  className="btn-primary w-full justify-center text-xs py-3"
                >
                  Book a Call
                  <ArrowUpRight size={14} />
                </NavLink>
                <p className="text-center text-white/25 text-[10px] font-body mt-4 tracking-wide">
                  Influencer Marketing Expert
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
