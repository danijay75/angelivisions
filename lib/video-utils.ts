export type VideoProvider = "youtube" | "vimeo" | "direct"

export interface ParsedVideo {
  provider: VideoProvider
  originalUrl: string
  id: string | null
  hash?: string
  startSeconds?: number
  thumbnailUrl: string | null
}

export interface VideoEmbedOptions {
  autoplay?: boolean
  muted?: boolean
  loop?: boolean
  controls?: boolean
}

const YOUTUBE_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/
const VIMEO_ID_REGEX = /^\d+$/

const YOUTUBE_HOSTS = new Set([
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
  "music.youtube.com",
  "youtube-nocookie.com",
  "www.youtube-nocookie.com",
  "youtu.be",
])

const VIMEO_HOSTS = new Set(["vimeo.com", "www.vimeo.com", "player.vimeo.com"])

/**
 * Convertit un paramètre temporel YouTube (`45`, `45s`, `1m30s`, `1h2m3s`) en secondes.
 */
function parseStartSeconds(raw: string | null): number | undefined {
  if (!raw) return undefined
  const trimmed = raw.trim()
  if (/^\d+$/.test(trimmed)) {
    const val = Number.parseInt(trimmed, 10)
    return val > 0 ? val : undefined
  }
  const match = trimmed.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/i)
  if (!match) return undefined
  const hours = match[1] ? Number.parseInt(match[1], 10) : 0
  const minutes = match[2] ? Number.parseInt(match[2], 10) : 0
  const seconds = match[3] ? Number.parseInt(match[3], 10) : 0
  const total = hours * 3600 + minutes * 60 + seconds
  return total > 0 ? total : undefined
}

function extractYoutubeId(url: URL, hostname: string): string | null {
  const segments = url.pathname.split("/").filter(Boolean)

  if (hostname === "youtu.be") {
    const candidate = segments[0]
    return candidate && YOUTUBE_ID_REGEX.test(candidate) ? candidate : null
  }

  const vParam = url.searchParams.get("v")
  if (vParam && YOUTUBE_ID_REGEX.test(vParam)) {
    return vParam
  }

  if (segments.length >= 2 && ["embed", "shorts", "live", "v"].includes(segments[0])) {
    const candidate = segments[1]
    return candidate && YOUTUBE_ID_REGEX.test(candidate) ? candidate : null
  }

  return null
}

function extractVimeoData(url: URL): { id: string | null; hash?: string } {
  const segments = url.pathname.split("/").filter(Boolean)
  const hParam = url.searchParams.get("h") || undefined

  const videoIdx = segments.indexOf("video")
  if (videoIdx !== -1 && segments[videoIdx + 1] && VIMEO_ID_REGEX.test(segments[videoIdx + 1])) {
    const hash = hParam || (segments[videoIdx + 2] && /^[a-zA-Z0-9]+$/.test(segments[videoIdx + 2]) ? segments[videoIdx + 2] : undefined)
    return { id: segments[videoIdx + 1], hash }
  }

  for (let i = 0; i < segments.length; i++) {
    if (VIMEO_ID_REGEX.test(segments[i])) {
      const next = segments[i + 1]
      const hash = hParam || (next && /^[a-zA-Z0-9]+$/.test(next) ? next : undefined)
      return { id: segments[i], hash }
    }
  }

  return { id: null }
}

/**
 * Analyse une URL vidéo et identifie le fournisseur (YouTube, Vimeo ou fichier direct).
 */
export function parseVideoUrl(rawUrl: string): ParsedVideo {
  const trimmed = (rawUrl || "").trim()
  if (!trimmed) {
    return { provider: "direct", originalUrl: trimmed, id: null, thumbnailUrl: null }
  }

  let parsedUrl: URL | null = null
  try {
    parsedUrl = new URL(trimmed)
  } catch {
    if (/^(www\.)?(youtube\.com|youtu\.be|vimeo\.com)/i.test(trimmed)) {
      try {
        parsedUrl = new URL(`https://${trimmed}`)
      } catch {
        parsedUrl = null
      }
    }
  }

  if (parsedUrl) {
    const hostname = parsedUrl.hostname.toLowerCase()

    if (YOUTUBE_HOSTS.has(hostname)) {
      const id = extractYoutubeId(parsedUrl, hostname)
      if (id) {
        const startSeconds = parseStartSeconds(parsedUrl.searchParams.get("t") || parsedUrl.searchParams.get("start"))
        return {
          provider: "youtube",
          originalUrl: trimmed,
          id,
          startSeconds,
          thumbnailUrl: `https://img.youtube.com/vi/${id}/hqdefault.jpg`,
        }
      }
    }

    if (VIMEO_HOSTS.has(hostname)) {
      const { id, hash } = extractVimeoData(parsedUrl)
      if (id) {
        return {
          provider: "vimeo",
          originalUrl: trimmed,
          id,
          hash,
          thumbnailUrl: null,
        }
      }
    }
  }

  // Fallback regex si l'URL n'a pas pu être parsée proprement
  const ytMatch = trimmed.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=|shorts\/|live\/))([a-zA-Z0-9_-]{11})/i)
  if (ytMatch?.[1]) {
    return {
      provider: "youtube",
      originalUrl: trimmed,
      id: ytMatch[1],
      thumbnailUrl: `https://img.youtube.com/vi/${ytMatch[1]}/hqdefault.jpg`,
    }
  }

  const vimeoMatch = trimmed.match(/vimeo\.com\/(?:video\/|channels\/[^/]+\/)?(\d+)/i)
  if (vimeoMatch?.[1]) {
    return {
      provider: "vimeo",
      originalUrl: trimmed,
      id: vimeoMatch[1],
      thumbnailUrl: null,
    }
  }

  return {
    provider: "direct",
    originalUrl: trimmed,
    id: null,
    thumbnailUrl: null,
  }
}

/**
 * Construit l'URL d'embed sécurisée pour YouTube (nocookie) ou Vimeo.
 */
export function buildVideoEmbedUrl(parsed: ParsedVideo, options: VideoEmbedOptions = {}): string | null {
  if (!parsed.id) return null

  if (parsed.provider === "youtube") {
    const params = new URLSearchParams({
      rel: "0",
      modestbranding: "1",
    })
    if (options.autoplay) params.set("autoplay", "1")
    if (options.muted) params.set("mute", "1")
    if (options.loop) {
      params.set("loop", "1")
      params.set("playlist", parsed.id)
    }
    if (options.controls === false) params.set("controls", "0")
    if (parsed.startSeconds) params.set("start", String(parsed.startSeconds))
    return `https://www.youtube-nocookie.com/embed/${parsed.id}?${params.toString()}`
  }

  if (parsed.provider === "vimeo") {
    const params = new URLSearchParams({ dnt: "1" })
    if (parsed.hash) params.set("h", parsed.hash)
    if (options.autoplay) params.set("autoplay", "1")
    if (options.muted) params.set("muted", "1")
    if (options.loop) params.set("loop", "1")
    return `https://player.vimeo.com/video/${parsed.id}?${params.toString()}`
  }

  return null
}
