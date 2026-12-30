// src/components/ui/VideoThumbnail.jsx
// Static thumbnail for a video (Google Drive or YouTube link), used in cards and the carousel.
// Fills its parent (give the parent a size and overflow-hidden).

import { useState } from 'react'
import { Sparkles } from 'lucide-react'
import { parseVideoLink, thumbnailCandidates } from '../../utils/videoLink'
import { cn } from '../../utils/cn'

export default function VideoThumbnail({ video, className }) {
  const parsed = parseVideoLink(video.videoLink)
  const [attempt, setAttempt] = useState(0)

  if (!parsed) {
    return (
      <div className="w-full h-full border-2 border-dashed border-white/25 flex flex-col items-center justify-center gap-2 bg-white/5">
        <Sparkles size={18} className="text-white/40" />
        <span className="font-heading text-[9px] tracking-widest uppercase text-white/30">Video coming soon</span>
      </div>
    )
  }

  const candidates = thumbnailCandidates(parsed)
  const current = candidates[attempt]

  // Every thumbnail failed (e.g. Drive hasn't finished processing the video): plain background.
  // The video itself can still be opened and played.
  if (!current) return <div className={cn('w-full h-full bg-navy', className)} />

  return (
    <div className={cn('w-full h-full', className)}>
      <img
        key={current.src}
        src={current.src}
        alt={video.title}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setAttempt((a) => a + 1)}
        // Letterboxed (4:3 with black bars) images are zoomed 1.34x to fill a 3:4 card.
        className={cn('w-full h-full object-cover object-top', current.bars && 'scale-[1.34]')}
      />
    </div>
  )
}
