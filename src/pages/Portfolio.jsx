// src/pages/Portfolio.jsx (merged — was Media.jsx)
import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Play, X,
  ChevronLeft, ChevronRight,
  Instagram,
} from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import PrimaryButton from '../components/ui/PrimaryButton'
import VideoThumbnail from '../components/ui/VideoThumbnail'
import { fadeUp, fadeIn, staggerContainer } from '../hooks/useScrollReveal'
import { allVideos } from '../data/media'
import { cn } from '../utils/cn'
import { hasVideo, parseVideoLink, embedUrl } from '../utils/videoLink'

const wrap = 'max-w-[1400px] mx-auto px-5 md:px-8'

// Only videos that have a link can be opened in the player
const playableVideos = allVideos.filter(hasVideo)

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
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-navy to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-navy to-transparent z-10 pointer-events-none" />
      </div>

      {/* Nav arrows */}
      <button
        onClick={() => goTo(activeIndex - 1)}
        aria-label="Previous video"
        className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-cyan text-ink flex items-center justify-center hover:bg-paper transition-colors"
      >
        <ChevronLeft size={18} />
      </button>
      <button
        onClick={() => goTo(activeIndex + 1)}
        aria-label="Next video"
        className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-cyan text-ink flex items-center justify-center hover:bg-paper transition-colors"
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
        <h3 className="text-white text-[28px] md:text-[36px]">
          {videos[activeIndex].title}
        </h3>
        <p className="semi text-white/60 text-[13px] mt-2">
          {videos[activeIndex].creator} · {videos[activeIndex].brand}
        </p>
      </motion.div>

      {/* Dot indicators */}
      <div className="flex justify-center gap-1.5 mt-4 flex-wrap px-4">
        {videos.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Go to video ${i + 1}`}
            className={cn(
              'h-2 transition-all duration-300',
              i === activeIndex
                ? 'bg-cyan w-8'
                : 'w-2 bg-white/25 hover:bg-white/50',
            )}
          />
        ))}
      </div>
    </div>
  )
}

/* Single card on the cylinder surface — thumbnail only */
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
          'w-full h-full overflow-hidden relative border-2 transition-all duration-500',
          isActive
            ? 'border-cyan shadow-[0_20px_40px_-14px_rgba(0,0,0,0.75)] scale-110'
            : 'border-transparent hover:border-white/40',
        )}
      >
        <VideoThumbnail video={video} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

        {/* Creator name */}
        <div className="absolute bottom-2 left-2 right-2">
          <p className="text-snow semi text-[12px] truncate text-center">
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
  const playable = hasVideo(video)
  return (
    <div
      className={cn('group h-full', playable && 'cursor-pointer')}
      onClick={() => playable && onPlay(video)}
    >
      <div className="h-full flex flex-col">
        {/* 3:4 Static Thumbnail */}
        <div className="relative overflow-hidden bg-ink shrink-0 aspect-[3/4]">
          <VideoThumbnail
            video={video}
            className="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-transparent" />

          {/* Play button */}
          {playable && (
            <div className="absolute top-3 right-3 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-cyan text-ink flex items-center justify-center scale-90 group-hover:scale-100 transition-transform duration-200">
              <Play size={16} className="ml-0.5" fill="currentColor" />
            </div>
          )}

          {/* Creator avatar + name overlay at bottom */}
          <div className="absolute bottom-0 inset-x-0 p-3 sm:p-4">
            <span className="block cond text-snow text-[26px] sm:text-[36px] leading-[0.86] break-words">
              {video.creator}
            </span>
          </div>
        </div>

        {/* Instagram handle */}
        <div className="flex items-center gap-2 pt-2.5 pb-1">
          <CreatorAvatar handle={video.instagramHandle} name={video.creator} size={22} />
          <a
            href={`https://www.instagram.com/${video.instagramHandle}/`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-white/75 hover:text-primary transition-colors min-w-0"
            onClick={(e) => e.stopPropagation()}
          >
            <Instagram size={13} className="shrink-0" />
            <span className="font-semibold text-[13px] truncate">
              @{video.instagramHandle}
            </span>
          </a>
        </div>
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════════════════
   FULL VIDEO PLAYER MODAL — Google Drive / YouTube player
   ═══════════════════════════════════════════════════ */
function VideoModal({ video, onClose, onPrev, onNext, hasPrev, hasNext }) {
  const link = parseVideoLink(video.videoLink)

  // Keyboard shortcuts (they work while the page has focus; once you click
  // inside the player, the player's own shortcuts take over).
  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight' && hasNext) onNext()
      if (e.key === 'ArrowLeft' && hasPrev) onPrev()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose, onPrev, onNext, hasPrev, hasNext])

  const isVertical = video.aspectRatio === '9:16'

  return (
    <motion.div
      className="band-ink fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-8 !bg-transparent"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-ink/95 backdrop-blur-xl" />

      {hasPrev && (
        <button
          onClick={(e) => {
            e.stopPropagation()
            onPrev()
          }}
          aria-label="Previous video"
          className="absolute left-2 sm:left-4 md:left-8 z-20 w-11 h-11 bg-cyan text-ink flex items-center justify-center hover:bg-paper transition-colors"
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
          aria-label="Next video"
          className="absolute right-2 sm:right-4 md:right-8 z-20 w-11 h-11 bg-cyan text-ink flex items-center justify-center hover:bg-paper transition-colors"
        >
          <ChevronRight size={20} />
        </button>
      )}

      <motion.div
        className={cn(
          'relative z-10 flex flex-col',
          // Vertical: as wide as fits while the 9:16 player stays within 70% of the screen height
          isVertical ? 'w-[min(100%,calc(70vh*0.5625))] max-w-sm' : 'w-full max-w-4xl',
        )}
        initial={{ scale: 0.93, y: 24 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.93, y: 24 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className={cn(
            'relative w-full overflow-hidden bg-black',
            isVertical ? 'aspect-[9/16]' : 'aspect-video',
          )}
        >
          <iframe
            key={embedUrl(link)}
            src={embedUrl(link)}
            title={video.title}
            className="absolute inset-0 w-full h-full"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>

        {/* Close — sits above the player so it doesn't cover the player's own buttons */}
        <button
          onClick={onClose}
          aria-label="Close video"
          className="absolute -top-12 right-0 w-10 h-10 bg-cyan text-ink flex items-center justify-center hover:bg-paper transition-colors"
        >
          <X size={18} strokeWidth={2.5} />
        </button>

        <div className="bg-navy-mid mt-2 px-4 py-3 flex items-center gap-3.5">
          <CreatorAvatar handle={video.instagramHandle} name={video.creator} size={28} />
          <div className="flex-1 min-w-0">
            <span className="font-display cond text-white text-[26px] leading-none truncate block">
              {video.creator}
            </span>
            <a
              href={`https://www.instagram.com/${video.instagramHandle}/`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/70 text-[13px] font-semibold hover:text-primary transition-colors flex items-center gap-1.5 mt-1"
            >
              <Instagram size={12} />
              @{video.instagramHandle}
            </a>
          </div>
        </div>

        <p className="text-center text-white/60 text-[12px] mt-2.5 hidden sm:block">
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
    ? playableVideos.findIndex((v) => v.id === activeVideo.id)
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
    if (currentIndex > 0) setActiveVideo(playableVideos[currentIndex - 1])
  }
  const nextVideo = () => {
    if (currentIndex < playableVideos.length - 1)
      setActiveVideo(playableVideos[currentIndex + 1])
  }

  return (
    <div className="min-h-screen">
      {/* —— PAGE HEADER —— */}
      <section className="band-paper pt-16 md:pt-[72px]">
        <motion.div
          className={cn(wrap, 'pt-12 md:pt-16 pb-12 md:pb-16 grid lg:grid-cols-12 gap-8 items-end')}
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <div className="lg:col-span-8">
            <motion.span variants={fadeIn} custom={0} className="section-overline -rotate-2 mb-6">
              Campaign Portfolio
            </motion.span>
            <motion.h1
              variants={fadeUp}
              custom={0.08}
              className="text-white"
              style={{ fontSize: 'clamp(64px, 11vw, 184px)' }}
            >
              My Creative
              <br />
              <span className="wide text-[0.62em] leading-[1.1]">Portfolio</span>
            </motion.h1>
          </div>
          <motion.div variants={fadeIn} custom={0.2} className="lg:col-span-4 lg:pb-3">
            <p className="text-white text-lg md:text-xl leading-snug font-medium max-w-md mb-6">
              Real campaigns. Real creators. Real results. A showcase of
              influencer collaborations managed by Altamash Ansari for Offerzone
              and partner brands.
            </p>
            {/* —— STATS STRIP —— */}
            <span className="sticker sticker-ink text-[13px] px-4 py-2.5">
              Offerzone × Top Indian Creators
            </span>
          </motion.div>
        </motion.div>
      </section>

      {/* —— ALL VIDEOS GRID (3:4) —— */}
      <section className="band-paper">
        <div className={cn(wrap, 'pb-20 md:pb-28')}>
          <div className="border-t-2 border-white pt-8 flex items-end justify-between gap-4 mb-8 flex-wrap">
            <SectionHeading
              overline="All Campaigns"
              heading="Creator Collaborations"
              size="md"
            />
            <div className="sticker sticker-ink">
              <div className="w-2 h-2 rounded-full bg-cyan animate-pulse" />
              <span>Click to watch</span>
            </div>
          </div>

          <motion.div
            key={showAll ? 'grid-all' : 'grid-partial'}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-3 gap-y-6 sm:gap-x-5 sm:gap-y-8"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            {gridVideos.map((video, i) => (
              <motion.div key={video.id} variants={fadeUp} custom={i * 0.04}>
                <VideoCard video={video} onPlay={openVideo} />
              </motion.div>
            ))}
          </motion.div>

          {hasMoreVideos && (
            <div className="flex justify-center mt-12">
              <PrimaryButton
                size="lg"
                onClick={() => setShowAll((v) => !v)}
              >
                {showAll
                  ? 'Show Less'
                  : 'Show More'}
              </PrimaryButton>
            </div>
          )}
        </div>
      </section>

      {/* —— 3D CYLINDER CAROUSEL —— */}
      <section className="band-ink overflow-hidden">
        <div className={cn(wrap, 'py-20 md:py-28')}>
          <SectionHeading
            overline="Featured Campaigns"
            heading="Campaign Showcase"
            subtitle="Scroll through all creator collaborations."
            align="center"
            size="md"
            className="mb-10"
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.7 }}
          >
            <CylinderCarousel videos={allVideos} />
          </motion.div>
        </div>
      </section>

      {/* —— WORK WITH ME CTA —— */}
      <section className="band-cyan">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={fadeIn}
          className={cn(wrap, 'py-20 md:py-28 grid md:grid-cols-12 gap-10 items-end')}
        >
          <div className="md:col-span-8">
            <span className="section-overline -rotate-2 mb-6">
              Start a Campaign
            </span>
            <h2 className="text-white text-[clamp(3rem,8vw,7.5rem)]">
              Want Your Brand Featured
              <br />
              with Top Creators?
            </h2>
          </div>
          <div className="md:col-span-4">
            <p className="text-white text-lg leading-snug font-medium mb-7">
              I manage end-to-end influencer campaigns – from creator sourcing
              and negotiation to delivery and reporting.
            </p>
            <div className="flex flex-wrap gap-3">
              <PrimaryButton href="/contact" size="lg">
                Book a Discovery Call
              </PrimaryButton>
              <PrimaryButton href="/experience" variant="ghost" size="lg">
                View Experience
              </PrimaryButton>
            </div>
          </div>
        </motion.div>
      </section>

      {/* —— VIDEO PLAYER MODAL —— */}
      <AnimatePresence>
        {activeVideo && (
          <VideoModal
            video={activeVideo}
            onClose={handleClose}
            onPrev={prevVideo}
            onNext={nextVideo}
            hasPrev={currentIndex > 0}
            hasNext={currentIndex < playableVideos.length - 1}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
