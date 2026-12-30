// src/pages/Portfolio.jsx (merged — was Media.jsx)
import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Play, X,
  ChevronLeft, ChevronRight,
  Instagram,
} from 'lucide-react'
import GlassCard from '../components/ui/GlassCard'
import VideoThumbnail from '../components/ui/VideoThumbnail'
import { parseVideoLink, embedUrl } from '../utils/videoLink'
import SectionHeading from '../components/ui/SectionHeading'
import PrimaryButton from '../components/ui/PrimaryButton'
import { fadeUp, staggerContainer } from '../hooks/useScrollReveal'
import { allVideos } from '../data/media'
import { cn } from '../utils/cn'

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

/* ═══════════════════════════════════════════════════
   3D CYLINDER CAROUSEL — preview only, no play on click
   ═══════════════════════════════════════════════════ */
function CylinderCarousel({ videos }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isAuto, setIsAuto] = useState(true)
  const count = videos.length
  const angleStep = 360 / count
  const radius = Math.max(380, (140 * count) / (2 * Math.PI))

  // Auto-rotate
  useEffect(() => {
    if (!isAuto) return
    const timer = setInterval(() => {
      setActiveIndex((i) => (i + 1) % count)
    }, 2500)
    return () => clearInterval(timer)
  }, [isAuto, count])

  const goTo = useCallback(
    (i) => {
      setActiveIndex(((i % count) + count) % count)
    },
    [count],
  )

  const currentRotation = -activeIndex * angleStep

  return (
    <div className="relative w-full">
      {/* Carousel viewport */}
      <div
        className="relative mx-auto overflow-hidden"
        style={{ height: '340px', perspective: '1200px' }}
        onMouseEnter={() => setIsAuto(false)}
        onMouseLeave={() => setIsAuto(true)}
      >
        {/* Rotating cylinder */}
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div
            style={{
              width: '140px',
              height: '300px',
              position: 'relative',
              transformStyle: 'preserve-3d',
              transform: `rotateY(${currentRotation}deg)`,
              transition: 'transform 0.8s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            {videos.map((video, i) => {
              const angle = i * angleStep
              return (
                <CylinderCard
                  key={video.id}
                  video={video}
                  angle={angle}
                  radius={radius}
                  isActive={i === activeIndex}
                  onClick={() => {
                    if (i !== activeIndex) goTo(i)
                  }}
                />
              )
            })}
          </div>
        </div>

        {/* Fade edges */}
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#071527] to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#071527] to-transparent z-10 pointer-events-none" />
      </div>

      {/* Nav arrows */}
      <button
        onClick={() => goTo(activeIndex - 1)}
        className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full glass border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/15 transition-all"
      >
        <ChevronLeft size={18} />
      </button>
      <button
        onClick={() => goTo(activeIndex + 1)}
        className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full glass border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/15 transition-all"
      >
        <ChevronRight size={18} />
      </button>

      {/* Active video label */}
      <motion.div
        key={activeIndex}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="text-center mt-4"
      >
        <h3 className="font-heading font-bold text-white text-lg">
          {videos[activeIndex].title}
        </h3>
        <p className="font-body text-white/50 text-sm">
          {videos[activeIndex].creator} · {videos[activeIndex].brand}
        </p>
      </motion.div>

      {/* Dot indicators */}
      <div className="flex justify-center gap-1.5 mt-4 flex-wrap px-4">
        {videos.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={cn(
              'w-2 h-2 rounded-full transition-all duration-300',
              i === activeIndex
                ? 'bg-primary w-6'
                : 'bg-white/20 hover:bg-white/40',
            )}
          />
        ))}
      </div>
    </div>
  )
}

/* Single card on the cylinder surface — thumbnail preview only */
function CylinderCard({ video, angle, radius, isActive, onClick }) {
  return (
    <div
      className="absolute left-1/2 top-1/2 cursor-pointer"
      style={{
        width: '140px',
        height: '187px',
        marginLeft: '-70px',
        marginTop: '-93px',
        transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
        transformStyle: 'preserve-3d',
        backfaceVisibility: 'hidden',
        transition: 'transform 0.4s ease',
      }}
      onClick={onClick}
    >
      <div
        className={cn(
          'w-full h-full rounded-2xl overflow-hidden relative border-2 transition-all duration-500',
          isActive
            ? 'border-primary/60 shadow-[0_0_30px_rgba(0,188,235,0.3)] scale-110'
            : 'border-white/15 hover:border-white/30',
        )}
      >
        <VideoThumbnail video={video} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

        {/* Creator name */}
        <div className="absolute bottom-2 left-2 right-2">
          <p className="text-white text-[10px] font-heading font-bold truncate text-center">
            {video.creator}
          </p>
        </div>
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════════════════
   VIDEO CARD — static thumbnail, click to open modal
   No platform badge, Instagram handle instead of "Watch Campaign"
   ═══════════════════════════════════════════════════ */
function VideoCard({ video, onPlay }) {
  return (
    <div
      className="group cursor-pointer h-full"
      onClick={() => onPlay(video)}
    >
      <GlassCard className="p-0 overflow-hidden h-full flex flex-col hover:border-white/30 transition-all duration-300">
        {/* 3:4 Static Thumbnail */}
        <div className="relative overflow-hidden bg-navy shrink-0 aspect-[3/4]">
          <VideoThumbnail
            video={video}
            className="transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

          {/* Play button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm border border-white/40 flex items-center justify-center group-hover:scale-110 group-hover:bg-primary/80 transition-all duration-300">
              <Play size={20} className="text-white ml-0.5" fill="white" />
            </div>
          </div>

          {/* Creator avatar + name overlay at bottom */}
          <div className="absolute bottom-3 left-3 right-3">
            <div className="flex items-center gap-2">
              <CreatorAvatar handle={video.instagramHandle} name={video.creator} size={24} />
              <span className="font-heading font-semibold text-white text-xs truncate">
                {video.creator}
              </span>
            </div>
          </div>
        </div>

        {/* Creator name + Instagram handle only */}
        <div className="flex items-center justify-between gap-2 p-3 sm:p-4">
          <span className="font-heading font-semibold text-white text-xs truncate">
            {video.creator}
          </span>
          <a
            href={`https://www.instagram.com/${video.instagramHandle}/`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-white/50 hover:text-pink-400 transition-colors shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <Instagram size={12} className="text-pink-400/70" />
            <span className="font-heading font-semibold text-[10px] tracking-wide">
              @{video.instagramHandle}
            </span>
          </a>
        </div>
      </GlassCard>
    </div>
  )
}

/* ═══════════════════════════════════════════════════
   FULL VIDEO PLAYER MODAL — auto-plays on open, fixed audio bug
   ═══════════════════════════════════════════════════ */
function VideoModal({ video, onClose, onPrev, onNext, hasPrev, hasNext }) {
  // Play/pause, seeking and sound are handled by Google Drive's own player inside the iframe
  const parsed = parseVideoLink(video.videoLink)

  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight' && hasNext) onNext()
      if (e.key === 'ArrowLeft' && hasPrev) onPrev()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [hasPrev, hasNext, onClose, onNext, onPrev])

  const isVertical = video.aspectRatio === '9:16'

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-navy/80 backdrop-blur-2xl" />

      {hasPrev && (
        <button
          onClick={(e) => {
            e.stopPropagation()
            onPrev()
          }}
          className="absolute left-2 sm:left-4 md:left-8 z-20 w-11 h-11 rounded-full glass border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/15 transition-all"
        >
          <ChevronLeft size={20} />
        </button>
      )}
      {hasNext && (
        <button
          onClick={(e) => {
            e.stopPropagation()
            onNext()
          }}
          className="absolute right-2 sm:right-4 md:right-8 z-20 w-11 h-11 rounded-full glass border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/15 transition-all"
        >
          <ChevronRight size={20} />
        </button>
      )}

      <motion.div
        className={cn(
          'relative z-10 w-full flex flex-col',
          isVertical ? 'max-w-sm' : 'max-w-4xl',
        )}
        initial={{ scale: 0.93, y: 24 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.93, y: 24 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className={cn(
            'relative rounded-3xl overflow-hidden bg-black shadow-panel',
            isVertical ? 'aspect-[3/4] max-h-[75vh]' : 'aspect-video',
          )}
        >
          {parsed && (
            <iframe
              key={parsed.id}
              src={embedUrl(parsed)}
              title={video.title}
              allow="autoplay; encrypted-media; fullscreen"
              allowFullScreen
              className="w-full h-full border-0"
            />
          )}

          <button
            onClick={onClose}
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/50 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:bg-black/70 transition-all"
          >
            <X size={16} />
          </button>
        </div>

        <div className="glass border border-white/10 rounded-2xl mt-3 px-5 py-3 flex items-center gap-4">
          <CreatorAvatar handle={video.instagramHandle} name={video.creator} size={28} />
          <div className="flex-1 min-w-0">
            <span className="font-heading font-bold text-white text-sm truncate block">
              {video.creator}
            </span>
            <a
              href={`https://www.instagram.com/${video.instagramHandle}/`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-white/50 text-xs hover:text-pink-400 transition-colors flex items-center gap-1"
            >
              <Instagram size={10} className="text-pink-400/70" />
              @{video.instagramHandle}
            </a>
          </div>
        </div>

        <p className="text-center text-white/25 text-[10px] font-body mt-2 tracking-wide hidden sm:block">
          ← → to navigate · Esc to close
        </p>
      </motion.div>
    </motion.div>
  )
}

/* ═══════════════════════════════════════════════════
   MAIN PAGE
   ═══════════════════════════════════════════════════ */
export default function Portfolio() {
  const [activeVideo, setActiveVideo] = useState(null)
  const [showAll, setShowAll] = useState(false)

  const gridVideos = showAll ? allVideos : allVideos.slice(0, 8)
  const hasMoreVideos = allVideos.length > 8

  const currentIndex = activeVideo
    ? allVideos.findIndex((v) => v.id === activeVideo.id)
    : -1

  // Open video — push history state so back button closes modal
  const openVideo = (video) => {
    setActiveVideo(video)
    window.history.pushState({ videoModal: true }, '')
  }

  // Close video — go back in history if we pushed a state
  const closeVideo = useCallback(() => {
    setActiveVideo(null)
  }, [])

  // Listen for browser back button to close modal
  useEffect(() => {
    const handlePopState = (e) => {
      if (activeVideo) {
        setActiveVideo(null)
      }
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [activeVideo])

  // Close via X button or Esc — go back in history instead of just closing
  const handleClose = useCallback(() => {
    if (activeVideo) {
      window.history.back()
    }
  }, [activeVideo])

  const prevVideo = () => {
    if (currentIndex > 0) setActiveVideo(allVideos[currentIndex - 1])
  }
  const nextVideo = () => {
    if (currentIndex < allVideos.length - 1)
      setActiveVideo(allVideos[currentIndex + 1])
  }

  return (
    <div className="min-h-screen pt-28 pb-24">
      <div className="max-w-6xl mx-auto px-4 space-y-16">
        {/* —— PAGE HEADER —— */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-overline block mb-4">
            Campaign Portfolio
          </span>
          <h1 className="font-heading font-bold text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight mb-4">
            My Creative
            <br />
            <span className="text-primary">Portfolio</span>
          </h1>
          <p className="font-body text-white/60 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Real campaigns. Real creators. Real results. A showcase of
            influencer collaborations managed by Altamash Ansari for Offerzone
            and partner brands.
          </p>
        </motion.div>

        {/* —— STATS STRIP —— */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="glass border border-white/10 rounded-full px-5 sm:px-8 py-2.5 sm:py-3">
            <span className="font-heading font-semibold text-white/80 text-xs sm:text-sm">
              Offerzone × Top Indian Creators
            </span>
          </div>
        </motion.div>

        {/* —— 3D CYLINDER CAROUSEL —— */}
        <section>
          <SectionHeading
            overline="Featured Campaigns"
            heading="Campaign Showcase"
            subtitle="Scroll through all creator collaborations."
            align="center"
            className="mb-8"
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.7 }}
          >
            <CylinderCarousel videos={allVideos} />
          </motion.div>
        </section>

        {/* —— ALL VIDEOS GRID (3:4) —— */}
        <section>
          <div className="flex items-center justify-between gap-4 mb-8 flex-wrap">
            <SectionHeading
              overline="All Campaigns"
              heading="Creator Collaborations"
            />
            <div className="flex items-center gap-2 text-white/50 text-xs font-body">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span>Click to watch</span>
            </div>
          </div>

          <motion.div
            key={showAll ? 'grid-all' : 'grid-partial'}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            {gridVideos.map((video, i) => (
              <motion.div key={video.id} variants={fadeUp} custom={i * 0.06}>
                <VideoCard video={video} onPlay={openVideo} />
              </motion.div>
            ))}
          </motion.div>

          {hasMoreVideos && (
            <div className="flex justify-center mt-10">
              <PrimaryButton
                variant="ghost"
                onClick={() => setShowAll((v) => !v)}
              >
                {showAll
                  ? 'Show Less'
                  : 'Show More'}
              </PrimaryButton>
            </div>
          )}
        </section>

        {/* —— WORK WITH ME CTA —— */}
        <section>
          <GlassCard
            variant="featured"
            className="border-white/15 text-center max-w-2xl mx-auto"
          >
            <span className="section-overline block mb-4">
              Start a Campaign
            </span>
            <h2 className="font-heading font-bold text-white text-2xl sm:text-3xl md:text-4xl leading-tight mb-3">
              Want Your Brand Featured
              <br />
              with Top Creators?
            </h2>
            <p className="font-body text-white/60 text-sm leading-relaxed mb-7 max-w-sm mx-auto">
              I manage end-to-end influencer campaigns – from creator sourcing
              and negotiation to delivery and reporting.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <PrimaryButton href="/contact" size="lg">
                Book a Discovery Call
              </PrimaryButton>
              <PrimaryButton href="/experience" variant="ghost" size="lg">
                View Experience
              </PrimaryButton>
            </div>
          </GlassCard>
        </section>
      </div>

      {/* —— VIDEO PLAYER MODAL —— */}
      <AnimatePresence>
        {activeVideo && (
          <VideoModal
            video={activeVideo}
            onClose={handleClose}
            onPrev={prevVideo}
            onNext={nextVideo}
            hasPrev={currentIndex > 0}
            hasNext={currentIndex < allVideos.length - 1}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
