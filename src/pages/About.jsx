// src/pages/About.jsx
import { motion } from 'framer-motion'
import {
  Target,
  Handshake,
  TrendingUp,
  PenTool,
  Megaphone,
  Users,
  Award,
  Video,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
} from 'lucide-react'
import altamashImg from '../assets/altamash.png'
import SectionHeading from '../components/ui/SectionHeading'
import PrimaryButton from '../components/ui/PrimaryButton'
import { fadeUp, fadeIn, staggerContainer } from '../hooks/useScrollReveal'
import { cn } from '../utils/cn'

const expertise = [
  {
    icon: Target,
    label: 'Creator Sourcing',
    desc: 'Identifying, vetting, and onboarding high-affinity creators tailored precisely to campaign goals and buyer personas.',
  },
  {
    icon: Handshake,
    label: 'Contract Negotiation',
    desc: 'Structuring transparent, win-win agreements that safeguard deliverables, usage rights, and commercial expectations.',
  },
  {
    icon: TrendingUp,
    label: 'Budget Optimization',
    desc: 'Allocating marketing spend strategically across creator tiers to maximize reach, engagement, and conversion ROI.',
  },
  {
    icon: PenTool,
    label: 'Content Strategy',
    desc: 'Developing platform-native creative angles and briefs that resonate organically and convert without ad fatigue.',
  },
  {
    icon: Megaphone,
    label: 'Campaign Execution',
    desc: 'Managing end-to-end delivery — from initial briefing and script sign-offs to coordinated go-lives and reporting.',
  },
  {
    icon: Users,
    label: 'Brand Partnerships',
    desc: 'Building enduring, mutually beneficial relationships between growing brands and influential creator communities.',
  },
  {
    icon: Award,
    label: 'Social Media Management',
    desc: 'Scaling brand voice, follower retention, and daily engagement across modern digital and social channels.',
  },
  {
    icon: Video,
    label: 'Video Editing',
    desc: 'Producing high-retention short-form video content optimized specifically for Reels, Shorts, and algorithmic reach.',
  },
]

const approachSteps = [
  'Deep-dive into brand objectives, KPIs, and target demographics before scouting talent',
  'Screen creators through engagement forensics and audience authenticity, avoiding vanity metrics',
  'Oversee hands-on briefing that balances brand talking points with natural creator autonomy',
  'Structure transparent contracts, milestone tracking, and strict deliverable compliance',
  'Analyze full-funnel post-campaign metrics to extract actionable insights for iterative growth',
]

const wrap = 'max-w-[1400px] mx-auto px-5 md:px-8'

export default function About() {
  return (
    <div className="min-h-screen">

      {/* ── 1. HERO + PORTRAIT ── */}
      <section className="band-paper pt-16 md:pt-[72px]">
        <div className={cn(wrap, 'pt-12 md:pt-16 pb-16 md:pb-24 grid lg:grid-cols-12 gap-10 lg:gap-12 items-end')}>
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="lg:col-span-7"
          >
            <motion.span variants={fadeIn} custom={0} className="section-overline -rotate-2 mb-6">
              About Altamash
            </motion.span>
            <motion.h1
              variants={fadeUp}
              custom={0.08}
              className="text-white mb-8"
              style={{ fontSize: 'clamp(64px, 10vw, 168px)' }}
            >
              Where Strategy<br className="hidden sm:inline" /> Meets Influence.
            </motion.h1>
            <motion.p
              variants={fadeIn}
              custom={0.2}
              className="text-white text-xl md:text-2xl leading-snug max-w-2xl font-medium"
            >
              Influencer Marketing Expert with 4+ years of building creator ecosystems, driving high-ROI campaigns, and turning digital attention into measurable commercial growth.
            </motion.p>
          </motion.div>

          {/* Portrait on a cyan block */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            className="lg:col-span-5"
          >
            <div className="relative aspect-[4/5] bg-cyan overflow-hidden">
              <img
                src={altamashImg}
                alt="Altamash Ansari — Influencer Marketing Expert"
                className="absolute inset-x-0 bottom-0 w-full h-[96%] object-contain object-bottom select-none"
                draggable={false}
              />
              {/* Name badge */}
              <div className="absolute left-4 bottom-4 rotate-[-3deg]">
                <div className="sticker sticker-ink text-[14px] px-4 py-2.5 gap-2.5">
                  <span>Altamash Ansari</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan" />
                  <span>IME</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── 2. INTRO ── */}
      <section className="band-paper">
        <div className={cn(wrap, 'pb-20 md:pb-28')}>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={staggerContainer}
            className="border-t-2 border-white pt-10 grid md:grid-cols-12 gap-8 md:gap-12"
          >
            <motion.p variants={fadeUp} custom={0} className="md:col-span-7 text-white text-[22px] md:text-[28px] leading-[1.25]">
              I'm <strong className="text-white font-semibold">Altamash Ansari</strong> — an Influencer Marketing Expert with over 4 years of hands-on experience bridging the gap between ambitious brands and trusted digital creators. My focus is on turning creator collaborations from unpredictable expenses into predictable, high-performing revenue drivers.
            </motion.p>
            <motion.div variants={fadeUp} custom={0.08} className="md:col-span-5 space-y-5">
              <p className="text-white/80 text-[17px] leading-relaxed">
                In my primary role at <strong className="text-primary font-semibold">Offerzone</strong> — India's largest deals Telegram channel with an audience exceeding <strong className="text-white font-semibold">15M+ subscribers</strong> — I have spearheaded influencer operations, managed multi-tier creator rosters, executed high-velocity deal distributions, and optimized budgets to achieve industry-leading reach and conversion.
              </p>
              <p className="text-white/80 text-[17px] leading-relaxed">
                My philosophy marries data-informed creator discovery with genuine relationship building. I believe sustainable influence isn't bought through transactional shoutouts — it is earned when a brand's narrative integrates seamlessly with a creator's natural voice, delivering tangible impact for both parties.
              </p>
              <div className="pt-3 flex flex-wrap gap-3">
                <PrimaryButton href="/experience" icon={<ArrowUpRight size={16} strokeWidth={2.5} />}>
                  View My Experience
                </PrimaryButton>
                <PrimaryButton href="/contact" variant="ghost">
                  Get In Touch
                </PrimaryButton>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── 3. MARKETING PHILOSOPHY ── */}
      <section className="band-ink">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={fadeIn}
          className={cn(wrap, 'py-20 md:py-28')}
        >
          <SectionHeading
            overline="Philosophy"
            heading="Influence Built on Trust"
            subtitle="True influence cannot be forced through vanity metrics — it stems from alignment, empathy, and consistency."
            className="mb-12 md:mb-16"
          />
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 border-t-2 border-white pt-10">
            <p className="text-white text-xl md:text-2xl leading-snug">
              The modern creator ecosystem is crowded, but genuine attention remains scarce. The most effective campaigns don't rely on generic scripts or disconnected follower counts — they succeed when the right creator communicates an authentic recommendation to an attentive, trusting community.
            </p>
            <p className="text-white/75 text-[17px] leading-relaxed">
              Every collaboration I direct is built around three core pillars:{' '}
              <strong className="text-primary font-semibold">Authenticity</strong> (preserving the creator's organic tone),{' '}
              <strong className="text-primary font-semibold">Strategic Fit</strong> (meticulously aligning audience demographics with brand buyer profiles), and{' '}
              <strong className="text-primary font-semibold">Measurable Impact</strong> (ensuring every rupee spent is tracked against tangible engagement and revenue goals).
            </p>
          </div>
        </motion.div>
      </section>

      {/* ── 4. EXPERTISE GRID ── */}
      <section className="band-paper">
        <div className={cn(wrap, 'py-20 md:py-28')}>
          <SectionHeading
            overline="Core Capabilities"
            heading="Areas of Expertise"
            subtitle="A multidisciplinary skill set developed through high-scale campaigns and verified commercial outcomes."
            className="mb-12 md:mb-16"
          />

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[2px] bg-white border-2 border-white"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={staggerContainer}
          >
            {expertise.map(({ icon: Icon, label, desc }, i) => (
              <motion.div
                key={label}
                variants={fadeUp}
                custom={i * 0.04}
                className="group bg-navy p-6 md:p-7 flex flex-col sm:min-h-[260px] hover:bg-cyan transition-colors duration-200"
              >
                <div className="flex items-start justify-between mb-6 sm:mb-10">
                  <span className="cond text-[26px] text-primary group-hover:text-ink">0{i + 1}</span>
                  <Icon size={24} strokeWidth={2} className="text-white" />
                </div>
                <h3 className="text-white text-[30px] md:text-[34px] mb-3">
                  {label}
                </h3>
                <p className="text-white/70 group-hover:text-ink text-[15px] leading-snug mt-auto">
                  {desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── 5. PERSONAL APPROACH ── */}
      <section className="band-cyan">
        <div className={cn(wrap, 'py-20 md:py-28 grid lg:grid-cols-2 gap-16 lg:gap-12')}>
          {/* How I Work */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={fadeUp}
            className="flex flex-col"
          >
            <SectionHeading overline="Execution" heading="How I Work" size="md" className="mb-8" />
            <ul className="border-t-2 border-white">
              {approachSteps.map((step, idx) => (
                <li key={idx} className="flex items-start gap-4 border-b-2 border-white/25 py-4 text-white text-[17px] leading-snug">
                  <CheckCircle2 size={20} strokeWidth={2.25} className="shrink-0 mt-0.5" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex items-center gap-2.5 semi text-[14px]">
              <Sparkles size={15} />
              <span>Disciplined • Transparent • Outcome-Driven</span>
            </div>
          </motion.div>

          {/* Beyond Work */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={fadeUp}
            custom={0.08}
            className="flex flex-col"
          >
            <SectionHeading overline="Background" heading="Beyond Work" size="md" className="mb-8" />
            <div className="border-t-2 border-white text-white text-[17px] leading-relaxed">
              <p className="border-b-2 border-white/25 py-4">
                <strong className="font-bold">Digital Communities & Subcultures:</strong> My fascination with creator marketing began with observing how passionate online groups form around niche topics. Understanding how community dynamics work allows me to craft campaigns that fit naturally into social conversations.
              </p>
              <p className="border-b-2 border-white/25 py-4">
                <strong className="font-bold">Leadership Under Pressure:</strong> Managing official college fests and leading their digital promotions provided my foundational experience in large-scale logistics, crisis resolution, and aligning diverse teams toward high-stakes deadlines.
              </p>
              <p className="border-b-2 border-white/25 py-4">
                <strong className="font-bold">Production & Video Craft:</strong> Working hands-on with video editing tools keeps me intimately connected to the mechanics of retention, pacing, and visual hooks — making me a sharper strategist and a more intuitive collaborator for creators.
              </p>
            </div>
            <div className="mt-6 flex items-center gap-2.5 semi text-[14px]">
              <Sparkles size={15} />
              <span>Creative Roots • Team Leadership • Practical Craft</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── 6. BOTTOM CTA ── */}
      <section className="band-ink">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={fadeIn}
          className={cn(wrap, 'py-20 md:py-28 grid md:grid-cols-12 gap-10 items-end')}
        >
          <div className="md:col-span-8">
            <span className="section-overline -rotate-2 mb-6">Ready to Collaborate?</span>
            <h2 className="text-white text-[clamp(3rem,8vw,7.5rem)]">
              Let's Create Something<br className="hidden sm:inline" /> Influential Together.
            </h2>
          </div>
          <div className="md:col-span-4">
            <p className="text-white/80 text-lg leading-snug mb-7">
              Whether you are looking to scale an existing creator initiative or build an end-to-end influencer strategy from scratch, I'm ready to help you drive real impact.
            </p>
            <div className="flex flex-wrap gap-3">
              <PrimaryButton href="/contact" icon={<ArrowUpRight size={16} strokeWidth={2.5} />}>
                Start a Conversation
              </PrimaryButton>
              <PrimaryButton href="/portfolio" variant="ghost">
                View My Work
              </PrimaryButton>
            </div>
          </div>
        </motion.div>
      </section>

    </div>
  )
}
