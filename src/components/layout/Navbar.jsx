// src/components/layout/Navbar.jsx
import { useState, useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Home, User, Briefcase, FolderOpen, Mail, ArrowUpRight } from 'lucide-react'
import { cn } from '../../utils/cn'
import logoImg from '../../assets/logo.png'

const navLinks = [
  { label: 'Home',       to: '/',           icon: Home },
  { label: 'About',      to: '/about',      icon: User },
  { label: 'Experience', to: '/experience', icon: Briefcase },
  { label: 'Portfolio',  to: '/portfolio',  icon: FolderOpen },
  { label: 'Contact',    to: '/contact',    icon: Mail },
]

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const location = useLocation()

  // Close drawer on route change
  useEffect(() => { setDrawerOpen(false) }, [location])

  // Lock body scroll when drawer is open
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [drawerOpen])

  return (
    <>
      {/* ── Top Bar: always ink, so the logo shows in its real colours ── */}
      <header className="band-ink fixed top-0 inset-x-0 z-50">
        <div className="max-w-[1400px] mx-auto px-5 md:px-8 h-16 md:h-[72px] flex items-center justify-between gap-4 lg:gap-6">
          {/* Brand */}
          <NavLink to="/" className="shrink-0" aria-label="Altamash Ansari — home">
            <img src={logoImg} alt="Altamash Ansari" className="h-8 md:h-9 w-auto select-none" draggable={false} />
          </NavLink>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(({ label, to }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  cn(
                    'semi whitespace-nowrap text-[13px] lg:text-[14px] px-2.5 lg:px-3.5 py-2 transition-colors duration-150',
                    isActive ? 'bg-cyan text-ink' : 'text-white/75 hover:text-white',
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
            className="hidden md:inline-flex items-center gap-2 whitespace-nowrap bg-cyan text-ink semi text-[13px] lg:text-[14px] px-4 lg:px-5 py-3 hover:bg-paper transition-colors"
          >
            Book a Call
            <ArrowUpRight size={15} strokeWidth={2.5} />
          </a>

          {/* Hamburger — mobile only */}
          <button
            onClick={() => setDrawerOpen(v => !v)}
            className="md:hidden w-11 h-11 -mr-2 flex items-center justify-center text-white"
            aria-label="Toggle menu"
            aria-expanded={drawerOpen}
          >
            {drawerOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* ── Mobile menu: full-screen ink sheet with big type ── */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            key="drawer-panel"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="band-ink fixed inset-0 top-16 z-40 flex flex-col overflow-y-auto"
          >
            <div className="px-5 pt-6 pb-3 flex items-center justify-between">
              <span className="cond text-[22px] text-white/60">ALTAMASH.</span>
              <button
                onClick={() => setDrawerOpen(false)}
                className="w-10 h-10 flex items-center justify-center text-white/70"
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>

            <nav className="flex flex-col px-5 flex-1">
              {navLinks.map(({ label, to, icon: Icon }, i) => (
                <motion.div
                  key={to}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: 0.04 + i * 0.04 }}
                  className="border-t border-white/15"
                >
                  <NavLink
                    to={to}
                    end={to === '/'}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center justify-between py-4',
                        isActive ? 'text-cyan' : 'text-white',
                      )
                    }
                  >
                    <span className="cond text-[44px]">{label}</span>
                    <Icon size={20} className="opacity-50" />
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <div className="px-5 pb-10 pt-6">
              <NavLink
                to="/contact"
                className="flex items-center justify-center gap-2 bg-cyan text-ink semi text-[16px] py-4"
              >
                Book a Call
                <ArrowUpRight size={16} strokeWidth={2.5} />
              </NavLink>
              <p className="text-center text-white/60 text-[13px] mt-4">
                Influencer Marketing Expert
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
