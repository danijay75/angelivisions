"use client"

import { useRef, useEffect, useState, useMemo } from "react"
import { cn } from "@/lib/utils"
import { buildVideoEmbedUrl, parseVideoUrl } from "@/lib/video-utils"
import { ExternalLink } from "lucide-react"

interface VideoPlayerSmartProps {
  src: string
  title?: string
  className?: string
  autoplay?: boolean
  muted?: boolean
  loop?: boolean
  controls?: boolean
  onEnded?: () => void
  priority?: boolean
}

export default function VideoPlayerSmart({
  src,
  title,
  className,
  autoplay = false,
  muted = false,
  loop = false,
  controls = false,
  onEnded,
  priority = false,
}: VideoPlayerSmartProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const bgVideoRef = useRef<HTMLVideoElement>(null)
  const [isLoaded, setIsLoaded] = useState(false)
  const [hasError, setHasError] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  const parsed = useMemo(() => parseVideoUrl(src), [src])
  const embedUrl = useMemo(
    () =>
      buildVideoEmbedUrl(parsed, {
        autoplay: autoplay && !prefersReducedMotion,
        muted,
        loop,
        controls,
      }),
    [parsed, autoplay, prefersReducedMotion, muted, loop, controls],
  )

  useEffect(() => {
    setIsLoaded(false)
    setHasError(false)
  }, [src])

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const sync = (matches: boolean) => {
      setPrefersReducedMotion(matches)
      if (matches && videoRef.current) {
        videoRef.current.removeAttribute("autoplay")
        videoRef.current.pause()
      }
    }
    sync(mq.matches)
    const onChange = (event: MediaQueryListEvent) => sync(event.matches)
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [])

  // Synchronise la vidéo d'arrière-plan floutée avec la vidéo principale
  useEffect(() => {
    if (embedUrl) return
    const video = videoRef.current
    const bgVideo = bgVideoRef.current
    if (!video || !bgVideo) return

    const handlePlay = () => {
      bgVideo.play()?.catch(() => {})
    }
    const handlePause = () => bgVideo.pause()
    const handleSeeking = () => {
      bgVideo.currentTime = video.currentTime
    }

    video.addEventListener("play", handlePlay)
    video.addEventListener("pause", handlePause)
    video.addEventListener("seeking", handleSeeking)

    return () => {
      video.removeEventListener("play", handlePlay)
      video.removeEventListener("pause", handlePause)
      video.removeEventListener("seeking", handleSeeking)
    }
  }, [embedUrl, src])

  if (embedUrl) {
    return (
      <div className={cn("relative w-full aspect-video bg-black overflow-hidden group", className)}>
        <iframe
          src={embedUrl}
          title={title || "Vidéo du projet"}
          className="block w-full h-full border-0"
          loading={priority ? undefined : "lazy"}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          onLoad={() => setIsLoaded(true)}
        />
        {!isLoaded && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm z-20">
            <div className="w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
          </div>
        )}
      </div>
    )
  }

  const lazyProps = !priority ? ({ loading: "lazy" } as Record<string, string>) : {}

  return (
    <div className={cn("relative w-full aspect-video bg-black overflow-hidden group", className)}>
      {/* Vidéo d'arrière-plan (floutée) */}
      <video
        ref={bgVideoRef}
        src={src}
        width={1280}
        height={720}
        className="block absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-50 transition-opacity duration-700"
        muted
        playsInline
        preload={priority ? "auto" : "metadata"}
        style={{ filter: "blur(40px) brightness(0.6)" }}
        {...lazyProps}
      />

      {/* Vidéo principale */}
      <video
        ref={videoRef}
        src={src}
        width={1280}
        height={720}
        className={cn(
          "block relative z-10 w-full h-full object-contain transition-opacity duration-500",
          isLoaded && !hasError ? "opacity-100" : "opacity-0",
        )}
        autoPlay={autoplay && !prefersReducedMotion}
        muted={muted}
        loop={loop}
        controls={controls}
        playsInline
        onLoadedData={() => setIsLoaded(true)}
        onError={() => {
          setHasError(true)
          setIsLoaded(true)
        }}
        onEnded={onEnded}
        preload={priority ? "auto" : "metadata"}
        {...lazyProps}
      />

      {!isLoaded && !hasError && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm z-20">
          <div className="w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
        </div>
      )}

      {hasError && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 bg-slate-950/90 p-6 text-center">
          <p className="text-sm text-white/75">Impossible de lire cette vidéo directement.</p>
          <a
            href={src}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium text-white hover:bg-white/20 transition-colors"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Ouvrir le lien vidéo
          </a>
        </div>
      )}
    </div>
  )
}
