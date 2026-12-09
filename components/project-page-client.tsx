"use client"

import Image from "next/image"
import type { Project } from "@/data/projects"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Calendar,
  MapPin,
  Users,
  FolderKanban,
  ArrowLeft,
  Linkedin,
  Image as ImageIcon,
  Play,
  ZoomIn,
  ChevronLeft,
  ChevronRight,
  X,
  Maximize2,
} from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { useI18n } from "@/components/i18n/i18n-provider"
import { useCallback, useEffect, useRef, useState } from "react"
import VideoLightbox from "./video-lightbox"
import VideoPlayerSmart from "./video-player-smart"
import { parseVideoUrl } from "@/lib/video-utils"

type Props = {
  project: Project
}

const LIGHTBOX_COPY = {
  fr: {
    openPhoto: (idx: number) => `Agrandir la photo ${idx + 1}`,
    dialogLabel: "Galerie photo du projet",
    close: "Fermer la galerie",
    previous: "Photo précédente",
    next: "Photo suivante",
    fullscreenVideo: "Agrandir la vidéo",
  },
  en: {
    openPhoto: (idx: number) => `Enlarge photo ${idx + 1}`,
    dialogLabel: "Project photo gallery",
    close: "Close gallery",
    previous: "Previous photo",
    next: "Next photo",
    fullscreenVideo: "Enlarge video",
  },
  es: {
    openPhoto: (idx: number) => `Ampliar la foto ${idx + 1}`,
    dialogLabel: "Galería de fotos del proyecto",
    close: "Cerrar la galería",
    previous: "Foto anterior",
    next: "Foto siguiente",
    fullscreenVideo: "Ampliar el video",
  },
} as const

export default function ProjectPageClient({ project }: Props) {
  const { t, lang } = useI18n()
  const copy = LIGHTBOX_COPY[lang as keyof typeof LIGHTBOX_COPY] || LIGHTBOX_COPY.fr

  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [selectedVideoIndex, setSelectedVideoIndex] = useState(0)

  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null)
  const photoDialogRef = useRef<HTMLDialogElement>(null)

  const mainSrc = project.image || "/placeholder.svg?height=720&width=1280"
  const gallery = project.gallery || []
  const videos = project.videos || []
  const isRemote = /^https?:\/\//i.test(mainSrc)

  const openPhoto = (idx: number) => {
    setSelectedPhotoIndex(idx)
  }

  const closePhoto = useCallback(() => {
    setSelectedPhotoIndex(null)
  }, [])

  const prevPhoto = useCallback(() => {
    if (gallery.length <= 1) return
    setSelectedPhotoIndex((prev) => (prev === null ? 0 : (prev - 1 + gallery.length) % gallery.length))
  }, [gallery.length])

  const nextPhoto = useCallback(() => {
    if (gallery.length <= 1) return
    setSelectedPhotoIndex((prev) => (prev === null ? 0 : (prev + 1) % gallery.length))
  }, [gallery.length])

  useEffect(() => {
    const dialog = photoDialogRef.current
    if (!dialog) return

    if (selectedPhotoIndex !== null) {
      if (!dialog.open) {
        dialog.showModal()
      }
    } else if (dialog.open) {
      dialog.close()
    }
  }, [selectedPhotoIndex])

  useEffect(() => {
    if (selectedPhotoIndex === null) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prevPhoto()
      if (e.key === "ArrowRight") nextPhoto()
    }
    window.addEventListener("keydown", handleKey)
    return () => window.removeEventListener("keydown", handleKey)
  }, [selectedPhotoIndex, prevPhoto, nextPhoto])

  return (
    <div className="min-h-[60vh] py-10 bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900">
      <div className="mx-auto w-full max-w-6xl px-4 md:px-6">
        <div className="mb-6">
          <Button asChild variant="ghost" className="gap-2 px-0 text-white hover:text-white/80">
            <Link href={`/${lang}#realisations`} aria-label={t("realisations.backToList")}>
              <ArrowLeft className="h-4 w-4" />
              {t("realisations.backToList")}
            </Link>
          </Button>
        </div>

        <header className="mb-8 space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <Badge className="capitalize bg-white/10 text-white border-white/20">
              <FolderKanban className="mr-1 h-3.5 w-3.5" />
              {project.category}
            </Badge>
            {project.date && (
              <div className="flex items-center gap-2 text-sm text-white">
                <Calendar className="h-4 w-4" />
                <span>{project.date}</span>
              </div>
            )}
            {project.location && (
              <div className="flex items-center gap-2 text-sm text-white">
                <MapPin className="h-4 w-4" />
                <span>{project.location}</span>
              </div>
            )}
            {project.guests && (
              <div className="flex items-center gap-2 text-sm text-white">
                <Users className="h-4 w-4" />
                <span>{project.guests}</span>
              </div>
            )}
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white">{project.title}</h1>
              {project.client && (
                <p className="text-sm text-white mt-1">
                  {t("realisations.clientLabel")} {project.client}
                </p>
              )}
            </div>
            {project.linkedinUrl && (
              <Button asChild className="bg-[#0A66C2] hover:bg-[#004182] text-white w-fit">
                <a href={project.linkedinUrl} target="_blank" rel="noopener noreferrer">
                  <Linkedin className="w-4 h-4 mr-2" />
                  Voir sur LinkedIn
                </a>
              </Button>
            )}
          </div>
        </header>

        <div className="grid gap-8 md:grid-cols-5">
          <Card className="md:col-span-3 overflow-hidden bg-white/5 border-white/10">
            <CardContent className="p-0">
              <div className="relative w-full aspect-[16/9]">
                <Image
                  src={mainSrc || "/placeholder.svg"}
                  alt={`${t("audio.coverAlt")} ${project.title}`}
                  fill
                  priority
                  unoptimized={isRemote}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 66vw, 800px"
                  className="object-cover"
                />
              </div>
            </CardContent>
          </Card>
          <div className="md:col-span-2 space-y-6">
            {project.description && (
              <div
                className="text-base leading-relaxed text-white rich-text-content"
                dangerouslySetInnerHTML={{ __html: project.description }}
              />
            )}

            {project.services && project.services.length > 0 && (
              <div>
                <h2 className="mb-2 text-sm font-semibold tracking-wide text-white">{t("realisations.servicesLabel")}</h2>
                <ul className="flex flex-wrap gap-2">
                  {project.services.map((s: string, i: number) => (
                    <li key={i}>
                      <Badge className={cn("bg-white/10 text-white border-white/10")}>{s}</Badge>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Empilement vertical : Galerie en ligne compacte en haut, Vidéos en grand format en dessous */}
        {(gallery.length > 0 || videos.length > 0) && (
          <div className="mt-12 space-y-12">
            {/* Section Galerie (en haut, en ligne, miniatures compactes) */}
            {gallery.length > 0 && (
              <section>
                <h3 className="mb-5 text-xl font-bold tracking-tight text-white flex items-center gap-2">
                  <ImageIcon className="w-5 h-5 text-emerald-500" />
                  {t("realisations.galleryLabel") || "Galerie"}
                </h3>
                <div className="grid grid-cols-[repeat(auto-fill,minmax(min(160px,100%),1fr))] gap-3">
                  {gallery.map((src, idx) => {
                    const remote = /^https?:\/\//i.test(src)
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => openPhoto(idx)}
                        aria-label={copy.openPhoto(idx)}
                        className="relative w-full aspect-[4/3] overflow-hidden rounded-xl border border-white/10 group cursor-pointer bg-black/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
                      >
                        <Image
                          src={src || "/placeholder.svg?height=600&width=800"}
                          alt={`Image ${idx + 1} du projet ${project.title}`}
                          fill
                          unoptimized={remote}
                          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 180px"
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                        <span className="pointer-events-none absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                          <ZoomIn className="w-5 h-5 text-white opacity-0 group-hover:opacity-100 transition-opacity drop-shadow" />
                        </span>
                      </button>
                    )
                  })}
                </div>
              </section>
            )}

            {/* Section Vidéos (en dessous, en grand format) */}
            {videos.length > 0 && (
              <section>
                <h3 className="mb-5 text-xl font-bold tracking-tight text-white flex items-center gap-2">
                  <Play className="w-5 h-5 text-purple-500 fill-purple-500" />
                  {t("realisations.videosLabel") || "Vidéos du projet"}
                </h3>
                <div className={`grid gap-6 ${videos.length === 1 ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2"}`}>
                  {videos.map((src, idx) => {
                    const parsed = parseVideoUrl(src)
                    const isEmbedded = parsed.provider !== "direct"
                    const videoTitle = `${project.title} - Vidéo ${idx + 1}`

                    return (
                      <div
                        key={idx}
                        className="relative aspect-video w-full rounded-2xl overflow-hidden border border-white/10 bg-black shadow-2xl"
                      >
                        <VideoPlayerSmart src={src} title={videoTitle} controls />

                        {!isEmbedded && (
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedVideoIndex(idx)
                              setLightboxOpen(true)
                            }}
                            aria-label={copy.fullscreenVideo}
                            className="absolute top-3 right-3 z-20 inline-flex items-center justify-center rounded-lg border border-white/20 bg-black/60 p-2 text-white/90 backdrop-blur-md hover:bg-black/80 hover:text-white transition-colors cursor-pointer"
                          >
                            <Maximize2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    )
                  })}
                </div>
              </section>
            )}
          </div>
        )}
      </div>

      {/* Lightbox Photo Native (<dialog>) */}
      <dialog
        ref={photoDialogRef}
        aria-label={copy.dialogLabel}
        onCancel={(e) => {
          e.preventDefault()
          closePhoto()
        }}
        onClick={(e) => {
          if (e.target === photoDialogRef.current) {
            closePhoto()
          }
        }}
        className="m-0 max-w-none max-h-none w-full h-dvh bg-transparent p-0 backdrop:bg-black/90 backdrop:backdrop-blur-md"
      >
        {selectedPhotoIndex !== null && gallery[selectedPhotoIndex] && (
          <div
            className="relative flex w-full h-full items-center justify-center p-4 md:p-10"
            onClick={(e) => {
              if (e.target === e.currentTarget) closePhoto()
            }}
          >
            <button
              type="button"
              onClick={closePhoto}
              aria-label={copy.close}
              className="absolute top-4 right-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white hover:bg-black/85 transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            {gallery.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={prevPhoto}
                  aria-label={copy.previous}
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white hover:bg-black/85 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onClick={nextPhoto}
                  aria-label={copy.next}
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white hover:bg-black/85 transition-colors cursor-pointer"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}

            <div className="relative flex max-h-[85dvh] max-w-5xl w-full items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={gallery[selectedPhotoIndex]}
                alt={`Image ${selectedPhotoIndex + 1} du projet ${project.title}`}
                className="block max-h-[85dvh] max-w-full rounded-xl object-contain shadow-2xl"
              />
            </div>

            {gallery.length > 1 && (
              <div className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full border border-white/15 bg-black/70 px-4 py-1.5 text-xs font-medium text-white">
                {selectedPhotoIndex + 1} / {gallery.length}
              </div>
            )}
          </div>
        )}
      </dialog>

      <VideoLightbox
        videos={project.videos || []}
        isOpen={lightboxOpen}
        initialIndex={selectedVideoIndex}
        onClose={() => setLightboxOpen(false)}
      />
    </div>
  )
}
