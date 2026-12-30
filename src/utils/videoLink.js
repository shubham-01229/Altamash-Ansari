// src/utils/videoLink.js
// Turns a pasted video link (Google Drive or YouTube) into thumbnail + player URLs.
//
// Google Drive (file must be shared as "Anyone with the link"):
//   https://drive.google.com/file/d/ID/view?usp=sharing   (the normal "Copy link")
//   https://drive.google.com/open?id=ID   https://drive.google.com/uc?id=ID&export=download
// YouTube (Unlisted is fine, Private won't play):
//   https://youtube.com/shorts/ID   https://youtu.be/ID   https://www.youtube.com/watch?v=ID

const YOUTUBE_RE =
  /(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/|v\/))([\w-]{11})/
const DRIVE_RE =
  /(?:drive|docs)\.google\.com\/(?:file\/d\/|(?:open|uc)\?(?:.*&)?id=)([\w-]{25,})/

// Returns { provider: 'drive' | 'youtube', id } or null if the link isn't recognised.
export function parseVideoLink(link) {
  if (!link) return null
  const s = String(link).trim()

  const drive = s.match(DRIVE_RE)
  if (drive) return { provider: 'drive', id: drive[1] }

  const youtube = s.match(YOUTUBE_RE)
  if (youtube) return { provider: 'youtube', id: youtube[1] }

  // Bare IDs: YouTube IDs are 11 characters, Drive IDs are 25+
  if (/^[\w-]{11}$/.test(s)) return { provider: 'youtube', id: s }
  if (/^[\w-]{25,}$/.test(s)) return { provider: 'drive', id: s }

  return null
}

export const hasVideo = (video) => Boolean(parseVideoLink(video?.videoLink))

// Thumbnail URLs to try in order (the component moves to the next one if an image fails).
// `bars: true` = the image is 4:3 with black bars and needs zooming to fill a 3:4 card.
export function thumbnailCandidates({ provider, id }) {
  if (provider === 'drive') {
    return [{ src: `https://drive.google.com/thumbnail?id=${id}&sz=w720`, bars: false }]
  }
  return [
    // Full-resolution, in the video's own shape (vertical for Shorts)
    { src: `https://i.ytimg.com/vi/${id}/oar2.jpg`, bars: false },
    // Always exists, but letterboxed to 4:3
    { src: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`, bars: true },
  ]
}

// URL for the player iframe in the video modal.
export function embedUrl({ provider, id }) {
  if (provider === 'drive') {
    // Only /preview may be embedded — Drive's /view page refuses to load inside other sites.
    return `https://drive.google.com/file/d/${id}/preview`
  }
  return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0`
}
