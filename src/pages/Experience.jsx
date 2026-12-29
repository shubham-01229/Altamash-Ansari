// src/pages/Experience.jsx
import { motion } from 'framer-motion'
import { Calendar, MapPin, ChevronRight, ArrowUpRight, Sparkles, ExternalLink } from 'lucide-react'
import PrimaryButton from '../components/ui/PrimaryButton'
import { fadeUp, fadeIn, staggerContainer } from '../hooks/useScrollReveal'
import { experiences, stats } from '../data/experience'
import { cn } from '../utils/cn'
import results1 from '../assets/Results-1.png'
import results2 from '../assets/Results-2.png'
import results3 from '../assets/Results-3.png'

const wrap = 'max-w-[1400px] mx-auto px-5 md:px-8'

/* One role = one full-width row. The primary role is set on a cyan block. */
function ExperienceRow({ exp, index }) {
  const isHighlight = exp.highlight

  return (
    <motion.article
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      variants={fadeUp}
      className={cn(
        'grid lg:grid-cols-12 gap-8 lg:gap-12',
        isHighlight ? 'band-cyan p-6 sm:p-10 lg:p-12' : 'border-t-2 border-white py-12 md:py-14',
      )}
    >
      {/* Left: when, where */}
      <div className="lg:col-span-4 flex flex-col gap-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className={cn('sticker', isHighlight && 'sticker-ink')}>{exp.badge}</span>
          {isHighlight && (
            <span className="sticker sticker-paper">
              <Sparkles size={12} />
              Primary Role
            </span>
          )}
        </div>
        <div className="cond text-white text-[48px] md:text-[64px] leading-[0.85]">
          <span className="text-primary">{String(index + 1).padStart(2, '0')}</span>
        </div>
        <div className="space-y-1.5 text-white/80 text-[15px]">
          <div className="flex items-center gap-2">
            <Calendar size={15} className="shrink-0" />
            <span className="semi">{exp.period}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin size={15} className="shrink-0" />
            <span>{exp.location}</span>
          </div>
        </div>
      </div>

      {/* Right: role, what he did */}
      <div className="lg:col-span-8">
        <h3 className="text-white text-[40px] sm:text-[56px] md:text-[68px] leading-[0.88]">
          {exp.role}
        </h3>
        <p className="semi text-primary text-lg md:text-xl mt-4">
          {exp.company}
        </p>
        <p className="text-white/70 text-[15px] mt-1">
          {exp.companyDesc}
        </p>

        <h4 className="semi text-white text-[14px] mt-8 mb-3">
          Key Responsibilities &amp; Deliverables
        </h4>
        <ul className="border-t-2 border-white/25">
          {exp.responsibilities.map((r, ri) => (
            <li
              key={ri}
              className="flex items-start gap-2.5 border-b-2 border-white/15 py-3 text-white/85 text-[15px] md:text-base leading-snug"
            >
              <ChevronRight size={17} strokeWidth={2.5} className="shrink-0 mt-0.5 text-primary" />
              <span>{r}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2 mt-6">
          {exp.skills.map((skill) => (
            <span
              key={skill}
              className="semi text-[12px] text-white px-3 py-1.5 shadow-[inset_0_0_0_1.5px_rgb(var(--fg))]"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  )
}

export default function Experience() {
  return (
    <div className="min-h-screen">

      {/* ── 1. HERO HEADER ── */}
      <section className="band-paper pt-16 md:pt-[72px]">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className={cn(wrap, 'pt-12 md:pt-16 pb-14 md:pb-20 grid lg:grid-cols-12 gap-8 items-end')}
        >
          <div className="lg:col-span-8">
            <motion.span variants={fadeIn} custom={0} className="section-overline -rotate-2 mb-6">
              Career Journey
            </motion.span>
            <motion.h1
              variants={fadeUp}
              custom={0.08}
              className="text-white"
              style={{ fontSize: 'clamp(64px, 11vw, 184px)' }}
            >
              Experience &amp; Expertise
            </motion.h1>
          </div>
          <motion.p
            variants={fadeIn}
            custom={0.2}
            className="lg:col-span-4 text-white text-xl leading-snug font-medium max-w-md lg:pb-3"
          >
            4+ years of building campaigns, creator networks, and high-impact commercial outcomes in the influencer marketing space.
          </motion.p>
        </motion.div>
      </section>

      {/* ── 2. STATS ROW ── */}
      <section className="band-ink">
        <motion.div
          className={cn(wrap, 'py-14 md:py-20 grid grid-cols-2 lg:grid-cols-4 gap-y-10')}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={staggerContainer}
        >
          {stats.map(({ number, label }, i) => (
            <motion.div
              key={label}
              variants={fadeUp}
              custom={i * 0.06}
              className={cn('pr-4', i % 2 === 1 && 'border-l-2 border-white/15 pl-4 md:pl-6', i === 2 && 'lg:border-l-2 lg:border-white/15 lg:pl-6')}
            >
              <div className="cond text-cyan text-[68px] sm:text-[88px] lg:text-[92px] xl:text-[120px] leading-[0.82]">
                {number}
              </div>
              <div className="semi text-white text-[14px] md:text-[16px] mt-3 max-w-[20ch]">
                {label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── 3. TIMELINE ── */}
      <section className="band-paper">
        <div className={cn(wrap, 'py-16 md:py-24 space-y-0')}>
          {experiences.map((exp, i) => (
            <ExperienceRow key={exp.id} exp={exp} index={i} />
          ))}
          <div className="border-t-2 border-white" />
        </div>
      </section>

      {/* ── 4. OFFERZONE RESULTS ── */}
      <section className="band-ink">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={staggerContainer}
          className={cn(wrap, 'py-20 md:py-28')}
        >
          <motion.div variants={fadeUp} custom={0} className="grid lg:grid-cols-12 gap-8 items-end mb-12 md:mb-16">
            <div className="lg:col-span-8">
              <span className="section-overline -rotate-2 mb-6">Proven Results</span>
              <h2 className="text-white text-[clamp(2.75rem,7vw,6.25rem)]">
                Offerzone Growth Through<br className="hidden sm:inline" /> Influencer Marketing
              </h2>
            </div>
            <p className="lg:col-span-4 text-white/80 text-[17px] leading-snug max-w-md lg:pb-2">
              Grew Offerzone into India's largest deals community through strategic influencer partnerships. Here are the results — see for yourself.
            </p>
          </motion.div>

          {/* Results Images */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 items-start"
            variants={staggerContainer}
          >
            {[results1, results2, results3].map((img, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                custom={i * 0.08}
                className={cn('bg-snow p-2', i === 1 && 'sm:mt-10', i % 2 === 0 ? 'sm:-rotate-1' : 'sm:rotate-1')}
              >
                <img
                  src={img}
                  alt={`Offerzone Growth Result ${i + 1}`}
                  className="w-full h-auto object-contain"
                  loading="lazy"
                />
              </motion.div>
            ))}
          </motion.div>

          {/* Offerzone Links */}
          <motion.div variants={fadeUp} custom={0.2} className="mt-16 md:mt-20 border-t-2 border-white pt-8 grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <span className="sticker mb-4">
                See The Community
              </span>
              <h3 className="text-white text-[40px] md:text-[52px]">
                Check Out Offerzone Live
              </h3>
            </div>
            <div className="lg:col-span-8 grid sm:grid-cols-3 gap-3">
              {[
                { href: 'https://offerzone.in/Telegram', label: 'Offerzone Telegram' },
                { href: 'https://offerzone.in/WhatsApp', label: 'Offerzone WhatsApp' },
                { href: 'https://www.instagram.com/offerzone_deal', label: '@offerzone_deal' },
              ].map(({ href, label }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 bg-white/10 hover:bg-cyan hover:text-ink px-5 py-5 transition-colors"
                >
                  <span className="semi text-white group-hover:text-ink text-[15px]">
                    {label}
                  </span>
                  <ExternalLink size={16} className="text-cyan group-hover:text-ink shrink-0" />
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* ── 5. BOTTOM CTA ── */}
      <section className="band-cyan">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={fadeIn}
          className={cn(wrap, 'py-20 md:py-28 grid md:grid-cols-12 gap-10 items-end')}
        >
          <div className="md:col-span-8">
            <span className="section-overline -rotate-2 mb-6">Work With Me</span>
            <h2 className="text-white text-[clamp(3rem,8vw,7.5rem)]">
              Ready to Run Your Next Campaign?
            </h2>
          </div>
          <div className="md:col-span-4">
            <p className="text-white text-lg leading-snug mb-7 font-medium">
              From strategic creator discovery to high-scale execution and ROI optimization, I bring proven experience to every partnership.
            </p>
            <div className="flex flex-wrap gap-3">
              <PrimaryButton href="/contact" size="lg" icon={<ArrowUpRight size={18} strokeWidth={2.5} />}>
                Book a Discovery Call
              </PrimaryButton>
              <PrimaryButton href="/portfolio" variant="ghost" size="lg">
                View My Work
              </PrimaryButton>
            </div>
          </div>
        </motion.div>
      </section>

    </div>
  )
}
