import type { VideoTutorial } from '@/types'

export type VideoProvider = 'youtube' | 'vimeo' | 'unknown'

/**
 * Detect the provider of an external video URL.
 */
export function detectProvider(url: string): VideoProvider {
  try {
    const u = new URL(url)
    const host = u.hostname.replace(/^www\./, '')
    if (host.includes('youtube.com') || host === 'youtu.be') return 'youtube'
    if (host.includes('vimeo.com')) return 'vimeo'
    return 'unknown'
  } catch {
    return 'unknown'
  }
}

function extractYouTubeId(url: string): string | null {
  try {
    const u = new URL(url)
    if (u.hostname === 'youtu.be') return u.pathname.slice(1).split('/')[0] || null
    const m = u.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]+)/)
    if (m) return m[1]
    if (u.searchParams.get('v')) return u.searchParams.get('v')
    return null
  } catch {
    return null
  }
}

function extractVimeoId(url: string): string | null {
  try {
    const u = new URL(url)
    const m = u.pathname.match(/\/(\d+)/)
    if (m) return m[1]
    if (u.pathname.startsWith('/channels/')) return null
    return null
  } catch {
    return null
  }
}

/** Convert an external URL to an embeddable iframe src, or null when unsupported. */
export function toEmbedSrc(url: string): string | null {
  const provider = detectProvider(url)
  if (provider === 'youtube') {
    const id = extractYouTubeId(url)
    return id ? `https://www.youtube.com/embed/${id}` : null
  }
  if (provider === 'vimeo') {
    const id = extractVimeoId(url)
    return id ? `https://player.vimeo.com/video/${id}` : null
  }
  return null
}

export function embedProviderLabel(t: VideoTutorial): string {
  return t.provider === 'youtube' ? 'YouTube' : t.provider === 'vimeo' ? 'Vimeo' : 'Unsupported source'
}

export function originalUrlLabel(url: string): string {
  const p = detectProvider(url)
  if (p === 'youtube') return 'YouTube'
  if (p === 'vimeo') return 'Vimeo'
  return 'Original source'
}
