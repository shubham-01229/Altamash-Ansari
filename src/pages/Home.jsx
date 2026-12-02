// src/pages/Home.jsx
import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  ChevronDown,
  Play,
  Sparkles,
  Star,
  Target,
  Users,
  Handshake,
  Instagram,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import FloatingPanel from '../components/ui/FloatingPanel'
import GlassCard from '../components/ui/GlassCard'
import PrimaryButton from '../components/ui/PrimaryButton'
import SectionHeading from '../components/ui/SectionHeading'
import { fadeUp, staggerContainer } from '../hooks/useScrollReveal'
import { allVideos } from '../data/media'
import altamashImg from '../assets/altamash.png'
import logoImg from '../assets/logo.png'

// Sparkle positions for the hero panel
const sparkles = [
  { top: '18%', left: '12%', delay: 0 },
  { top: '32%', right: '18%', delay: 0.5 },
  { bottom: '35%', left: '42%', delay: 1 },
  { top: '58%', right: '32%', delay: 1.5 },
  { top: '22%', right: '28%', delay: 0.8 },
]

// Stats strip items
const heroStats = [
  '4+ Years Experience',
  '1K+ Creator Contacts',
  '2K+ Campaigns Executed',
]

// What I Do services
const services = [
  {
    icon: Target,
    title: 'Campaign Strategy',
    description:
      'Data-informed influencer campaign roadmaps aligned to brand KPIs, audience resonance, and maximum ROI.',
  },
  {
    icon: Users,
    title: 'Creator Management',
    description:
      'End-to-end creator scouting, contract negotiation, content briefing, and seamless execution.',
  },
  {
    icon: Handshake,
    title: 'Brand Partnerships',
    description:
      'High-impact collaborative deals, affiliate placements, and long-term brand-creator alliances.',
  },
]

/* ——— Creator Avatar with fallback ——— */
function CreatorAvatar({ handle, name, size = 24 }) {
  const [imgError, setImgError] = useState(false)
  const avatarUrl = `https://unavatar.io/instagram/${handle}`

  return (
    <div
      className="rounded-full overflow-hidden bg-primary/20 border border-primary/30 flex items-center justify-center shrink-0"
      style={{ width: size, height: size }}
    >
      {!imgError ? (
        <img
          src={avatarUrl}
          alt={name}
          className="w-full h-full object-cover"
          onError={() => setImgError(true)}
          loading="lazy"
        />
      ) : (
        <span className="text-primary font-bold" style={{ fontSize: size * 0.375 }}>
          {name[0]}
        </span>
      )}
    </div>
  )
}

/* ——— Featured Campaign Card — static thumbnail, click to portfolio ——— */
function FeaturedCampaignCard({ project, index }) {
  return (
    <motion.div variants={fadeUp} custom={index * 0.1}>
      <Link
        to="/portfolio"
        className="block group h-full"
      >
        <GlassCard hover className="h-full flex flex-col gap-4">
          {/* Static Video Thumbnail — no autoplay */}
          <div className="aspect-[3/4] rounded-2xl overflow-hidden relative bg-navy">
            {project.videoSrc ? (
              <>
                <video
                  src={project.videoSrc}
                  muted
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                {/* Play icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300">
                    <Play size={20} className="text-white ml-0.5" fill="white" />
                  </div>
                </div>
              </>
            ) : (
              <div className="w-full h-full border-2 border-dashed border-white/25 flex flex-col items-center justify-center gap-2 bg-white/5">
                <Sparkles size={18} className="text-white/40" />
                <span className="font-heading text-[9px] tracking-widest uppercase text-white/30">Campaign Thumbnail</span>
              </div>
            )}
          </div>
          {/* Creator name + Instagram handle only */}
          <div className="flex items-center justify-between gap-2">
            <span className="font-heading font-bold text-white text-sm truncate group-hover:text-ice-cyan transition-colors">
              {project.creator || project.creatorsInvolved || project.brand}
            </span>
          </div>
          <div
            className="flex items-center gap-2 text-white/50 group-hover:text-pink-400 transition-colors"
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              window.open(`https://www.instagram.com/${project.instagramHandle}/`, '_blank')
            }}
          >
            <CreatorAvatar handle={project.instagramHandle} name={project.creator || project.creatorsInvolved || project.brand} size={20} />
            <Instagram size={12} className="text-pink-400/70" />
            <span className="font-heading font-semibold text-xs">@{project.instagramHandle}</span>
          </div>
        </GlassCard>
      </Link>
    </motion.div>
  )
}

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* —— HERO SECTION —— */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-24 pb-20">
        {/* Atmospheric background glow */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div
            className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full opacity-30"
            style={{
              background:
                'radial-gradient(circle, rgba(181,241,250,0.5) 0%, transparent 70%)',
            }}
          />
          <div
            className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full opacity-20"
            style={{
              background:
                'radial-gradient(circle, rgba(0,188,235,0.4) 0%, transparent 70%)',
            }}
          />
        </div>

        <div className="relative w-full max-w-6xl mx-auto">
          {/* Floating Panel with stacked layers */}
          <FloatingPanel>
            <div className="relative min-h-[480px] sm:min-h-[600px] md:min-h-[720px] flex flex-col">
              {/* Brand Logo */}
              <div className="absolute top-4 left-4 sm:top-6 sm:left-8 md:left-12 z-30">
                <div className="glass rounded-2xl border border-white/20 bg-white/[0.06] px-3 py-1.5 sm:px-4 sm:py-2 flex items-center justify-center shadow-card">
                  <img
                    src={logoImg}
                    alt="Altamash Ansari"
                    className="h-7 sm:h-9 md:h-10 w-auto object-contain select-none"
                    style={{
                      filter: 'drop-shadow(0 0 14px rgba(0,188,235,0.35))',
                    }}
                    draggable={false}
                  />
                </div>
              </div>
              {/* Sparkle decorations — CSS animation, no JS */}
              {sparkles.map((s, i) => (
                <div
                  key={i}
                  className="absolute w-1.5 h-1.5 rounded-full bg-white/70 sparkle-dot"
                  style={{
                    top: s.top,
                    left: s.left,
                    right: s.right,
                    bottom: s.bottom,
                    animationDelay: `${s.delay}s`,
                  }}
                />
              ))}

              {/* Atmospheric glow inside panel */}
              <div
                className="absolute bottom-0 right-[15%] w-72 h-72 rounded-full opacity-25 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle, rgba(181,241,250,0.6) 0%, transparent 70%)',
                }}
              />

              {/* —— OVERSIZED HERO NAME —— */}
              <div className="absolute inset-0 flex items-center justify-center overflow-hidden select-none pointer-events-none">
                <span
                  className="font-heading font-bold text-white/[0.08] uppercase tracking-tight whitespace-nowrap"
                  style={{ fontSize: 'clamp(72px, 13vw, 160px)' }}
                >
                  ALTAMASH
                </span>
              </div>

              {/* —— PORTRAIT – Altamash Ansari —— */}
              <motion.div
                className="absolute bottom-0 right-2 sm:right-4 z-10 pointer-events-none"
                style={{
                  width: 'clamp(180px, 45vw, 480px)',
                }}
                initial={{ opacity: 0, y: 40, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 1,
                  ease: [0.22, 1, 0.36, 1],
                  delay: 0.3,
                }}
              >
                <img
                  src={altamashImg}
                  alt="Altamash Ansari – Influencer Marketing Expert"
                  className="w-full h-auto object-contain object-bottom select-none"
                  style={{
                    display: 'block',
                    maxHeight: '640px',
                    maskImage:
                      'linear-gradient(to top, transparent 0%, black 10%)',
                    WebkitMaskImage:
                      'linear-gradient(to top, transparent 0%, black 10%)',
                    filter: 'drop-shadow(0 0 48px rgba(0,188,235,0.30))',
                  }}
                  draggable={false}
                />
              </motion.div>

              {/* —— LEFT CONTENT —— */}
              <motion.div
                className="absolute bottom-6 sm:bottom-10 left-4 sm:left-8 md:left-12 z-20 max-w-[220px] sm:max-w-[280px] md:max-w-[340px] lg:max-w-[380px]"
                initial="hidden"
                animate="visible"
                variants={staggerContainer}
              >
                <motion.span
                  variants={fadeUp}
                  custom={0.3}
                  className="section-overline block mb-3"
                >
                  Influencer Marketing Expert
                </motion.span>
                <motion.h1
                  variants={fadeUp}
                  custom={0.4}
                  className="font-heading font-bold text-white text-xl sm:text-2xl md:text-3xl lg:text-4xl leading-tight mb-3"
                >
                  Connecting Brands<br />with Creators.
                </motion.h1>
                <motion.p
                  variants={fadeUp}
                  custom={0.5}
                  className="font-body text-white/60 text-[11px] sm:text-xs md:text-sm leading-relaxed mb-4"
                >
                  Results-driven Influencer Marketing Manager with 4+ years driving campaigns that matter.
                </motion.p>
                <motion.div
                  variants={fadeUp}
                  custom={0.55}
                  className="w-12 h-px bg-white/20 mb-5"
                />
                <motion.div
                  variants={fadeUp}
                  custom={0.6}
                  className="flex flex-wrap gap-2.5"
                >
                  <PrimaryButton href="/portfolio" size="sm">
                    Explore My Work
                  </PrimaryButton>
                  <PrimaryButton href="/contact" variant="ghost" size="sm">
                    Book a Call
                  </PrimaryButton>
                </motion.div>
              </motion.div>

              {/* —— RIGHT CONTENT – Badges (hidden on very small screens) —— */}
              <motion.div
                className="absolute bottom-6 sm:bottom-10 right-4 sm:right-8 md:right-12 z-20 hidden sm:flex flex-col items-end gap-3"
                initial="hidden"
                animate="visible"
                variants={staggerContainer}
              >
                <motion.div variants={fadeUp} custom={0.4}>
                  <GlassCard
                    variant="sm"
                    className="rounded-full px-4 py-2.5 flex items-center gap-3"
                  >
                    <Sparkles size={14} className="text-ice-cyan" />
                    <div>
                      <div className="font-heading font-bold text-white text-base leading-none">
                        4+
                      </div>
                      <div className="font-heading text-white/55 text-[9px] tracking-widest uppercase mt-0.5">
                        Years Experience
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
                <motion.div variants={fadeUp} custom={0.5}>
                  <GlassCard
                    variant="sm"
                    className="rounded-full px-4 py-2.5 flex items-center gap-3"
                  >
                    <Star
                      size={14}
                      className="text-ice-cyan"
                      fill="currentColor"
                    />
                    <div>
                      <div className="font-heading font-bold text-white text-base leading-none">
                        1K+
                      </div>
                      <div className="font-heading text-white/55 text-[9px] tracking-widest uppercase mt-0.5">
                        Creator Contacts
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
                <motion.div variants={fadeUp} custom={0.6}>
                  <Link
                    to="/portfolio"
                    className="glass border border-white/25 rounded-xl px-3.5 py-2.5 flex items-center gap-2 group hover:bg-white/20 transition-all"
                  >
                    <span className="font-heading font-semibold text-white/70 text-[10px] tracking-widest uppercase group-hover:text-white transition-colors">
                      All Projects
                    </span>
                    <ArrowUpRight
                      size={12}
                      className="text-white/50 group-hover:text-white transition-colors"
                    />
                  </Link>
                </motion.div>
              </motion.div>

              {/* —— SCROLL INDICATOR —— */}
              <motion.div
                className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center gap-1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.6 }}
              >
                <div className="w-px h-8 bg-gradient-to-b from-white/60 to-transparent" />
                <ChevronDown size={14} className="text-white/50 animate-bounce" />
              </motion.div>

              {/* Thin horizontal line divider at bottom of panel */}
              <div className="absolute bottom-0 left-0 right-0 h-px bg-white/20 pointer-events-none" />
            </div>
          </FloatingPanel>

          {/* —— STATS STRIP BELOW HERO PANEL —— */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex flex-wrap justify-center gap-2 sm:gap-3 mt-6"
          >
            {heroStats.map((stat) => (
              <div
                key={stat}
                className="glass border border-white/25 rounded-full px-3 sm:px-5 py-2 sm:py-2.5 font-heading text-white text-xs sm:text-sm font-semibold shadow-card hover:bg-white/20 transition-all"
              >
                {stat}
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* —— WHAT I DO / SERVICES SECTION —— */}
      <section className="px-4 py-16 md:py-24 max-w-6xl mx-auto">
        <SectionHeading
          overline="Services"
          heading="What I Bring to Every Campaign"
          subtitle="End-to-end influencer marketing execution engineered for reach, engagement, and measurable ROI."
          className="mb-12"
        />

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={staggerContainer}
        >
          {services.map((service, index) => (
            <motion.div key={service.title} variants={fadeUp} custom={index * 0.1}>
              <GlassCard hover className="h-full flex flex-col justify-between p-6 md:p-8">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-ice-cyan mb-5 shadow-inner">
                    <service.icon size={24} />
                  </div>
                  <h3 className="font-heading font-bold text-white text-xl mb-3">
                    {service.title}
                  </h3>
                  <p className="font-body text-white/65 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* —— FEATURED PROJECTS PREVIEW —— */}
      <section className="px-4 pb-24 max-w-6xl mx-auto">
        <div className="mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <SectionHeading
            overline="Selected Work"
            heading="Featured Campaigns"
            subtitle="A snapshot of campaigns and influencer marketing strategies."
          />
          <PrimaryButton
            href="/portfolio"
            variant="ghost"
            size="sm"
            icon={<ArrowUpRight size={14} />}
          >
            View All Work
          </PrimaryButton>
        </div>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={staggerContainer}
        >
          {allVideos.slice(0, 3).map((project, i) => (
            <FeaturedCampaignCard key={project.id} project={project} index={i} />
          ))}
        </motion.div>
      </section>

      {/* —— CTA BANNER SECTION —— */}
      <section className="px-4 pb-24 max-w-6xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={fadeUp}
        >
          <GlassCard
            variant="featured"
            className="relative overflow-hidden text-center py-12 md:py-16 px-6 md:px-12 flex flex-col items-center"
          >
            {/* Background ambient glow */}
            <div
              className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full opacity-30 pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle, rgba(181,241,250,0.6) 0%, transparent 70%)',
              }}
            />

            <span className="section-overline block mb-3 text-ice-cyan">
              Let's Collaborate
            </span>
            <h2 className="font-heading font-bold text-white text-3xl md:text-4xl lg:text-5xl leading-tight max-w-2xl mb-4">
              Ready to build something influential?
            </h2>
            <p className="font-body text-white/70 text-sm md:text-base max-w-xl mx-auto mb-8">
              Whether launching a new product, scaling community reach, or orchestrating multi-creator campaigns – let's connect.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <PrimaryButton
                href="/portfolio"
                size="md"
                icon={<ArrowUpRight size={16} />}
              >
                View Full Portfolio
              </PrimaryButton>
              <PrimaryButton href="/contact" variant="ghost" size="md">
                Let's Talk
              </PrimaryButton>
            </div>
          </GlassCard>
        </motion.div>
      </section>
    </div>
  )
}
