// src/components/layout/Footer.jsx
import { NavLink } from 'react-router-dom'
import { Instagram, Linkedin, Mail, Heart, ArrowUpRight } from 'lucide-react'

const navLinks = [
  { label: 'Home',       to: '/' },
  { label: 'About',      to: '/about' },
  { label: 'Experience', to: '/experience' },
  { label: 'Portfolio',  to: '/portfolio' },
  { label: 'Contact',    to: '/contact' },
]

const socialLinks = [
  { icon: Instagram, href: 'https://www.instagram.com/altamashh.ansarii', label: 'Instagram' },   // Replace # with real URL
  { icon: Linkedin,  href: 'https://www.linkedin.com/in/altamash-ansari-154759256?utm_source=share_via&utm_content=profile&utm_medium=member_android', label: 'LinkedIn'  },   // Replace # with real URL
  { icon: Mail,      href: 'mailto:altamashansariwork@gmail.com', label: 'Email' },  // Replace
]

export default function Footer() {
  return (
    <footer className="band-ink relative mt-auto overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-5 md:px-8 pt-16 md:pt-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Brand column */}
          <div className="md:col-span-5">
            <p className="text-white/75 text-lg md:text-xl leading-snug mb-7 max-w-sm">
              Influencer Marketing Expert. Connecting Brands with Creators.
              Creating Influence That Matters.
            </p>
            <div className="flex gap-2">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-11 h-11 flex items-center justify-center bg-white/10 text-white hover:bg-cyan hover:text-ink transition-colors"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <div className="sticker mb-5">Quick Links</div>
            <nav className="flex flex-col">
              {navLinks.map(({ label, to }) => (
                <NavLink
                  key={to}
                  to={to}
                  className="self-start cond text-[30px] text-white hover:text-cyan transition-colors duration-150 py-0.5"
                >
                  {label}
                </NavLink>
              ))}
            </nav>
          </div>

          {/* CTA column */}
          <div className="md:col-span-4">
            <div className="sticker mb-5">Work With Me</div>
            <p className="text-white/75 text-[17px] mb-6 leading-snug max-w-xs">
              Ready to build something influential? Let's talk about your next campaign.
            </p>
            <a href="/contact" className="btn-primary">
              Book a Discovery Call
              <ArrowUpRight size={16} strokeWidth={2.5} />
            </a>
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-16 pt-5 border-t border-white/15 flex flex-col md:flex-row md:items-center justify-between gap-2">
          <p className="text-white/60 text-[13px]">
            © {new Date().getFullYear()} Altamash Ansari. All rights reserved.
          </p>
          <p className="text-white/60 text-[13px] flex items-center gap-1.5">
            Built with <Heart size={11} className="text-cyan" fill="currentColor" /> for premium creative brands
          </p>
        </div>
      </div>

      {/* Full-width wordmark */}
      <div
        className="cond text-cyan text-center whitespace-nowrap select-none leading-[0.78] pt-6 -mb-[0.06em]"
        style={{ fontSize: 'clamp(72px, 22.5vw, 330px)' }}
      >
        ALTAMASH.
      </div>
    </footer>
  )
}
