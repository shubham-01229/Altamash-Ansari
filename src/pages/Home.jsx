// src/pages/Home.jsx
import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  ArrowDown,
  Play,
  Sparkles,
  Star,
  Target,
  Users,
  Handshake,
  Instagram,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import PrimaryButton from '../components/ui/PrimaryButton'
import SectionHeading from '../components/ui/SectionHeading'
import VideoThumbnail from '../components/ui/VideoThumbnail'
import { fadeUp, fadeIn, staggerContainer } from '../hooks/useScrollReveal'
import { allVideos } from '../data/media'
import { stats as careerStats } from '../data/experience'
import { hasVideo } from '../utils/videoLink'
import { cn } from '../utils/cn'
import altamashImg from '../assets/altamash.png'

// Stats strip items ("<number> <label>")
const heroStats = [
  '4+ Years Experience',
  '1K+ Creator Contacts',
  '2K+ Campaigns Executed',
]

// The Offerzone audience figure, from the experience data
const offerzoneStat = careerStats.find((s) => s.number === '15M+')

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

// One entry per creator, for the name marquee
const creators = [...new Map(allVideos.map((v) => [v.creator, v])).values()]

/* ——— Creator Avatar with fallback ——— */
function CreatorAvatar({ handle, name, size = 24 }) {
  const [imgError, setImgError] = useState(false)
  const avatarUrl = `https://unavatar.io/instagram/${handle}`

  return (
    <div
      className="rounded-full overflow-hidden bg-cyan flex items-center justify-center shrink-0"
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
        <span className="text-ink cond" style={{ fontSize: size * 0.5 }}>
          {name[0]}
        </span>
      )}
    </div>
  )
}

/* ——— Featured Campaign tile — static thumbnail, click to portfolio ——— */
function FeaturedCampaignCard({ project, index }) {
  const name = project.creator || project.creatorsInvolved || project.brand
  return (
    <motion.div
      variants={fadeUp}
      custom={index * 0.06}
      // The middle column sits lower on wide screens
      className={cn(index % 3 === 1 && 'lg:translate-y-16')}
    >
      <Link to="/portfolio" className="block group">
        <div className="aspect-[4/5] overflow-hidden relative bg-ink">
          {hasVideo(project) ? (
            <>
              <VideoThumbnail
                video={project}
                className="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-transparent" />
              {/* Play icon */}
              <div className="absolute top-3 right-3 w-11 h-11 rounded-full bg-cyan text-ink flex items-center justify-center scale-90 group-hover:scale-100 transition-transform">
                <Play size={16} className="ml-0.5" fill="currentColor" />
              </div>
            </>
          ) : (
            <div className="w-full h-full placeholder-box">
              <Sparkles size={18} />
              <span className="text-sm">Campaign Thumbnail</span>
            </div>
          )}

          {/* Name set big over the image */}
          <div className="absolute inset-x-0 bottom-0 p-3 sm:p-5">
            <span className="block cond text-snow text-[28px] sm:text-[44px] lg:text-[56px] leading-[0.85] break-words">
              {name}
            </span>
            <span
              role="link"
              tabIndex={0}
              className="mt-2.5 inline-flex items-center gap-1.5 sticker max-w-full"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                window.open(`https://www.instagram.com/${project.instagramHandle}/`, '_blank')
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  window.open(`https://www.instagram.com/${project.instagramHandle}/`, '_blank')
                }
              }}
            >
              <CreatorAvatar handle={project.instagramHandle} name={name} size={16} />
              <Instagram size={11} />
              <span className="truncate normal-case">@{project.instagramHandle}</span>
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

/* ——— Marquee of creator names, each with a round thumbnail ——— */
function CreatorMarquee() {
  const row = (hidden) => (
    <div className="flex items-center shrink-0" aria-hidden={hidden || undefined}>
      {creators.map((c) => (
        <div key={c.id} className="flex items-center gap-5 pr-10 md:pr-14">
          <div className="w-12 h-12 md:w-16 md:h-16 rounded-full overflow-hidden bg-white/10 shrink-0">
            <VideoThumbnail video={c} />
          </div>
          <span className="cond text-[48px] md:text-[84px] text-white whitespace-nowrap leading-none">
            {c.creator}
          </span>
        </div>
      ))}
    </div>
  )
  return (
    <div className="marquee py-7 md:py-9" style={{ '--marquee-duration': '70s' }}>
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* —— HERO: a cyan poster —— */}
      <section className="band-cyan relative overflow-hidden pt-16 md:pt-[72px]">
        <div className="relative max-w-[1400px] mx-auto px-5 md:px-8 pt-8 md:pt-10 pb-10 md:pb-14 lg:min-h-[calc(100svh-72px)] flex flex-col">
          <motion.div
            className="relative z-20 flex flex-col"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.span variants={fadeIn} custom={0.1} className="section-overline self-start -rotate-2 mb-6 md:mb-8">
              Influencer Marketing Expert
            </motion.span>

            <motion.h1
              variants={fadeUp}
              custom={0.15}
              className="text-ink max-w-[11ch] lg:max-w-[9.5ch] text-[clamp(50px,17vw,100px)] lg:text-[clamp(100px,13.2vw,200px)]"
            >
              Connecting Brands<br />
              <span className="wide block text-[0.42em] leading-[1.05] mt-[0.12em]">with Creators.</span>
            </motion.h1>
          </motion.div>

          {/* Bottom row: copy + buttons */}
          <motion.div
            className="relative z-20 mt-8 lg:mt-auto lg:pt-10 max-w-md"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.p variants={fadeIn} custom={0.35} className="text-ink text-lg md:text-xl leading-snug mb-7 font-medium">
              Results-driven Influencer Marketing Manager with 4+ years driving campaigns that matter.
            </motion.p>
            <motion.div variants={fadeIn} custom={0.45} className="flex flex-wrap gap-3">
              <PrimaryButton href="/portfolio" icon={<ArrowUpRight size={16} strokeWidth={2.5} />}>
                Explore My Work
              </PrimaryButton>
              <PrimaryButton href="/contact" variant="ghost">
                Book a Call
              </PrimaryButton>
            </motion.div>
            {/* Scroll indicator */}
            <div className="hidden lg:flex items-center gap-2 mt-10 semi text-[12px] text-ink/70" aria-hidden="true">
              <ArrowDown size={14} className="animate-bounce" />
            </div>
          </motion.div>

          {/* —— PORTRAIT – Altamash Ansari —— */}
          <motion.div
            className="relative z-10 mt-6 -mb-10 md:-mb-14 mx-auto w-[88%] sm:w-[62%] lg:absolute lg:mt-0 lg:mb-0 lg:bottom-0 lg:right-[2%] lg:w-[40%] xl:w-[38%] lg:max-w-[560px]"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          >
            <img
              src={altamashImg}
              alt="Altamash Ansari – Influencer Marketing Expert"
              className="block w-full h-auto select-none pointer-events-none"
              draggable={false}
            />

            {/* —— Stickers —— */}
            <motion.div
              className="absolute inset-0"
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              <motion.div variants={fadeIn} custom={0.7} className="absolute top-[30%] -left-2 sm:-left-8 rotate-[-6deg]">
                <div className="sticker sticker-ink text-[13px] sm:text-[15px] px-4 py-2.5">
                  <Sparkles size={14} />
                  <span className="cond text-[26px] sm:text-[32px] leading-none">4+</span>
                  <span>Years Experience</span>
                </div>
              </motion.div>
              <motion.div variants={fadeIn} custom={0.8} className="absolute top-[47%] -right-1 sm:-right-6 lg:-right-1 2xl:-right-6 rotate-[5deg]">
                <div className="sticker sticker-paper text-[13px] sm:text-[15px] px-4 py-2.5">
                  <Star size={14} fill="currentColor" />
                  <span className="cond text-[26px] sm:text-[32px] leading-none">1K+</span>
                  <span>Creator Contacts</span>
                </div>
              </motion.div>
              <motion.div variants={fadeIn} custom={0.9} className="absolute top-[64%] left-[2%] rotate-[-3deg]">
                <Link to="/portfolio" className="sticker sticker-ink px-4 py-2.5 hover:bg-paper hover:text-ink transition-colors">
                  All Projects
                  <ArrowUpRight size={13} strokeWidth={2.5} />
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* —— INK BAND: who he works with, and the numbers —— */}
      <section className="band-ink relative z-10">
        <CreatorMarquee />

        <div className="max-w-[1400px] mx-auto px-5 md:px-8 pb-16 md:pb-24">
          <motion.div
            className="grid grid-cols-2 lg:grid-cols-4 border-t-2 border-white"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
          >
            {heroStats.map((stat, i) => {
              const [num, ...label] = stat.split(' ')
              return (
                <motion.div
                  key={stat}
                  variants={fadeUp}
                  custom={i * 0.06}
                  className={cn('pt-6 pb-2 pr-4', i > 0 && 'lg:border-l-2 lg:border-white/15 lg:pl-6', i === 1 && 'border-l-2 border-white/15 pl-4 lg:pl-6', i === 2 && 'pt-8 lg:pt-6')}
                >
                  <div className="cond text-cyan text-[80px] md:text-[104px] xl:text-[132px] leading-[0.82]">{num}</div>
                  <div className="semi text-white text-[15px] md:text-[17px] mt-3">{label.join(' ')}</div>
                </motion.div>
              )
            })}
            {offerzoneStat && (
              <motion.div
                variants={fadeUp}
                custom={0.2}
                className="pt-8 lg:pt-6 pb-2 pl-4 lg:pl-6 border-l-2 border-white/15"
              >
                <div className="cond text-cyan text-[80px] md:text-[104px] xl:text-[132px] leading-[0.82]">{offerzoneStat.number}</div>
                <div className="semi text-white text-[15px] md:text-[17px] mt-3 max-w-[18ch]">{offerzoneStat.label}</div>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      {/* —— FEATURED WORK —— */}
      <section className="band-paper">
        <div className="max-w-[1400px] mx-auto px-5 md:px-8 pt-20 md:pt-28 pb-24 md:pb-40">
          <div className="mb-12 md:mb-16">
            <SectionHeading
              overline="Selected Work"
              heading="Featured Campaigns"
              subtitle="A snapshot of campaigns and influencer marketing strategies."
            />
            <PrimaryButton
              href="/portfolio"
              variant="ghost"
              size="sm"
              className="mt-7"
              icon={<ArrowUpRight size={14} strokeWidth={2.5} />}
            >
              View All Work
            </PrimaryButton>
          </div>

          <motion.div
            className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            variants={staggerContainer}
          >
            {allVideos.slice(0, 6).map((project, i) => (
              <FeaturedCampaignCard key={project.id} project={project} index={i} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* —— WHAT I DO / SERVICES —— */}
      <section className="band-ink">
        <div className="max-w-[1400px] mx-auto px-5 md:px-8 py-20 md:py-28">
          <SectionHeading
            overline="Services"
            heading="What I Bring to Every Campaign"
            subtitle="End-to-end influencer marketing execution engineered for reach, engagement, and measurable ROI."
            size="md"
            className="mb-12 md:mb-16"
          />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
            className="border-b-2 border-white"
          >
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                variants={fadeUp}
                custom={index * 0.06}
                className="group border-t-2 border-white grid grid-cols-12 gap-x-4 gap-y-3 py-7 md:py-9 px-1 md:px-3 hover:bg-cyan transition-colors duration-200"
              >
                <span className="col-span-2 md:col-span-1 cond text-cyan group-hover:text-ink text-[28px] md:text-[34px] transition-colors">
                  0{index + 1}
                </span>
                <h3 className="col-span-10 md:col-span-6 text-white group-hover:text-ink text-[38px] md:text-[64px] transition-colors">
                  {service.title}
                </h3>
                <div className="col-span-12 md:col-span-5 md:pt-2 flex gap-4 items-start">
                  <service.icon size={24} strokeWidth={2} className="hidden md:block shrink-0 text-cyan group-hover:text-ink transition-colors" />
                  <p className="text-white/75 group-hover:text-ink text-base md:text-lg leading-snug transition-colors">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* —— CTA BAND —— */}
      <section className="band-cyan overflow-hidden">
        <div className="marquee border-b-2 border-ink py-4" aria-hidden="true" style={{ '--marquee-duration': '28s' }}>
          <div className="marquee-track">
            {Array.from({ length: 8 }).map((_, i) => (
              <span key={i} className="cond text-[44px] md:text-[64px] text-ink pr-8 whitespace-nowrap">
                Let's Collaborate <span className="wide text-[0.7em]">✦</span>
              </span>
            ))}
          </div>
        </div>

        <motion.div
          className="max-w-[1400px] mx-auto px-5 md:px-8 py-16 md:py-24 grid md:grid-cols-12 gap-10 items-end"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeIn}
        >
          <div className="md:col-span-8">
            <span className="section-overline -rotate-2 mb-6">Let's Collaborate</span>
            <h2 className="text-ink text-[clamp(3.25rem,9vw,8.5rem)]">
              Ready to build something influential?
            </h2>
          </div>
          <div className="md:col-span-4">
            <p className="text-ink text-lg leading-snug mb-7 font-medium">
              Whether launching a new product, scaling community reach, or orchestrating multi-creator campaigns – let's connect.
            </p>
            <div className="flex flex-wrap gap-3">
              <PrimaryButton href="/portfolio" icon={<ArrowUpRight size={16} strokeWidth={2.5} />}>
                View Full Portfolio
              </PrimaryButton>
              <PrimaryButton href="/contact" variant="ghost">
                Let's Talk
              </PrimaryButton>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  )
}
