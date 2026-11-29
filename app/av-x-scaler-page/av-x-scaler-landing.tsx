"use client"

import { useEffect, useState, type ReactNode } from "react"
import Image from "next/image"
import { motion, useReducedMotion } from "framer-motion"
import {
  Apple,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Cpu,
  Download,
  ExternalLink,
  Film,
  Globe,
  Heart,
  Layers,
  Maximize2,
  Monitor,
  Play,
  ShieldCheck,
  Sliders,
  Sparkles,
  Zap,
  type LucideIcon,
} from "lucide-react"
import type { LandingContent } from "./content"
import release from "./release.json"
import {
  LOCALE_LABELS,
  LOCALE_NAMES,
  PAGE_LOCALES,
  localePath,
  type PageLocale,
} from "./locales"

const BASE_URL = "https://angelivisions.com"
const DONATION_URL = "https://www.paypal.com/donate/?hosted_button_id=WZBCQXPEHHDDC"
const VERSION = release.windowsVersion
const MAC_VERSION = release.macVersion

type DetectedOs = "windows" | "mac" | "other" | null

function AvXScalerLogo({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect x="2" y="2" width="60" height="60" rx="13" fill="#111214" stroke="#2C313A" strokeWidth="1.5" />
      <rect x="12" y="38" width="14" height="14" rx="3" fill="#4F7CAC" />
      <path
        d="M14 26H35A3 3 0 0 1 38 29V50"
        stroke="#ECEEF2"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14 14H47A3 3 0 0 1 50 17V50"
        stroke="#ECEEF2"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      initial={reduceMotion ? false : { y: 22 }}
      animate={reduceMotion ? undefined : { y: 0 }}
      transition={{ duration: 0.55, delay: Math.min(delay, 0.3), ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: ReactNode
  description?: string
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <span className="inline-flex items-center gap-2 rounded-full border border-[#4F7CAC]/30 bg-[#4F7CAC]/10 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8BB3DE]">
        {eyebrow}
      </span>
      <h2 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-[-0.02em] text-white sm:text-4xl md:text-[2.75rem]">
        {title}
      </h2>
      {description ? (
        <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-slate-400">
          {description}
        </p>
      ) : null}
    </div>
  )
}

function FlagIcon({ locale }: { locale: PageLocale }) {
  return (
    <Image
      src={`/images/av-ip-switch/flags/${locale}.png`}
      alt=""
      width={40}
      height={27}
      unoptimized
      aria-hidden="true"
      className="h-3.5 w-5 shrink-0 rounded-[2px] object-cover ring-1 ring-black/40"
    />
  )
}

function LanguageSwitcher({
  locale,
  label,
}: {
  locale: PageLocale
  label: string
}) {
  return (
    <details className="group relative">
      <summary className="flex cursor-pointer list-none items-center gap-1.5 rounded-full border border-white/10 px-3 py-2 text-[12px] font-medium text-slate-300 transition hover:border-white/25 hover:text-white [&::-webkit-details-marker]:hidden">
        <Globe className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="sr-only">{label}</span>
        <span className="uppercase">{LOCALE_LABELS[locale]}</span>
        <ChevronDown className="h-3 w-3 text-slate-500 transition group-open:rotate-180" aria-hidden="true" />
      </summary>
      <div className="absolute right-0 top-full z-50 mt-2 w-44 overflow-hidden rounded-2xl border border-white/10 bg-[#111214]/95 p-1.5 shadow-2xl shadow-black/60 backdrop-blur-xl">
        {PAGE_LOCALES.map((item) => (
          <a
            key={item}
            href={localePath(item)}
            hrefLang={item}
            lang={item}
            aria-current={item === locale ? "page" : undefined}
            className={`flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-[13px] transition ${
              item === locale
                ? "bg-[#4F7CAC]/20 text-white"
                : "text-slate-400 hover:bg-white/[0.06] hover:text-white"
            }`}
          >
            <span className="flex items-center gap-2.5">
              <FlagIcon locale={item} />
              <span>{LOCALE_NAMES[item]}</span>
            </span>
            {item === locale ? <Check className="h-3.5 w-3.5 text-[#8BB3DE]" /> : null}
          </a>
        ))}
      </div>
    </details>
  )
}

function Header({ locale, content }: { locale: PageLocale; content: LandingContent }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const links = [
    { href: "#fonctionnalites", label: content.nav.features },
    { href: "#fonctionnement", label: content.nav.how },
    { href: "#telechargements", label: content.nav.downloads },
    { href: "#faq", label: content.nav.faq },
  ]

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/[0.07] bg-[#0b0d11]/85 backdrop-blur-2xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 md:px-8">
        <a href="#accueil" className="group flex shrink-0 items-center gap-2.5 md:gap-3">
          <AvXScalerLogo className="h-10 w-10 rounded-xl shadow-lg shadow-[#4F7CAC]/20 md:h-11 md:w-11" />
          <span className="flex flex-col leading-none">
            <span className="whitespace-nowrap font-display text-[15px] font-semibold tracking-tight text-white md:text-[17px]">
              AV X-Scaler
            </span>
            <span className="mt-1 whitespace-nowrap text-[9px] font-medium uppercase tracking-[0.18em] text-[#8BB3DE]/85 md:text-[10px]">
              v{VERSION}
              <span className="hidden sm:inline"> · Angeli Visions</span>
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-2 text-[13px] font-medium text-slate-400 transition hover:bg-white/[0.05] hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher locale={locale} label={content.nav.language} />
          <a
            href="#don"
            className="hidden items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-[13px] font-medium text-slate-300 transition hover:border-amber-400/30 hover:text-amber-200 sm:inline-flex"
          >
            <Heart className="h-3.5 w-3.5" />
            {content.nav.support}
          </a>
          <a
            href="#telechargements"
            className="hidden items-center gap-2 whitespace-nowrap rounded-full bg-white px-3.5 py-2 text-[12.5px] font-semibold text-slate-950 shadow-lg shadow-black/30 transition hover:bg-slate-200 sm:inline-flex sm:px-4 sm:text-[13px]"
          >
            <Download className="h-3.5 w-3.5" />
            {content.nav.download}
          </a>
        </div>
      </div>
    </header>
  )
}

function AppMock({ content }: { content: LandingContent }) {
  const mock = content.mock

  return (
    <div
      className="relative mx-auto w-full max-w-[540px]"
      role="img"
      aria-label={mock.aria}
    >
      <div
        className="pointer-events-none absolute -inset-8 rounded-[3rem] bg-[#4F7CAC]/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative overflow-hidden rounded-[1.5rem] border border-[#2C313A] bg-[#111214]/95 shadow-[0_35px_90px_-25px_rgba(0,0,0,0.95)] backdrop-blur-2xl">
        {/* Barre supérieure Studio Graphite */}
        <div className="flex items-center justify-between border-b border-[#262930] bg-[#181A1E] px-4 py-3">
          <div className="flex items-center gap-2.5">
            <AvXScalerLogo className="h-6 w-6 shrink-0" />
            <span className="text-[11px] font-semibold text-[#ECEEF2]">{mock.title}</span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-0.5 text-[9px] font-semibold text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            {mock.readyLabel}
          </span>
        </div>

        <div className="space-y-3 p-4">
          {/* Tableau médias avec colonne Couche alpha */}
          <div className="overflow-hidden rounded-xl border border-[#262930] bg-[#181A1E]/80">
            <div className="grid grid-cols-[1.5fr_0.9fr_0.85fr_0.65fr_0.95fr] gap-2 border-b border-[#262930] px-3 py-2 text-[9px] font-semibold uppercase tracking-wider text-slate-500">
              <span>{mock.columns.file}</span>
              <span>{mock.columns.res}</span>
              <span>{mock.columns.codec}</span>
              <span>{mock.columns.alpha}</span>
              <span className="text-right">{mock.columns.status}</span>
            </div>
            <div className="divide-y divide-[#262930]/80 text-[10.5px]">
              <div className="grid grid-cols-[1.5fr_0.9fr_0.85fr_0.65fr_0.95fr] items-center gap-2 px-3 py-2.5">
                <span className="truncate font-medium text-[#ECEEF2]">Clip_Master.mov</span>
                <span className="font-mono text-[10px] text-slate-400">1920×1080</span>
                <span className="text-slate-300">ProRes 4444</span>
                <span className="inline-flex w-fit rounded bg-[#4F7CAC]/20 px-1.5 py-0.5 text-[9px] font-semibold text-[#8BB3DE]">
                  {mock.alphaYes}
                </span>
                <span className="text-right font-mono text-[9.5px] font-semibold text-emerald-300">
                  {mock.statusDone}
                </span>
              </div>
              <div className="grid grid-cols-[1.5fr_0.9fr_0.85fr_0.65fr_0.95fr] items-center gap-2 px-3 py-2.5">
                <span className="truncate font-medium text-[#ECEEF2]">Intro_4K.mp4</span>
                <span className="font-mono text-[10px] text-slate-400">3840×2160</span>
                <span className="text-slate-300">H.265 10b</span>
                <span className="text-slate-500">{mock.alphaNo}</span>
                <span className="text-right font-mono text-[9.5px] text-slate-400">
                  {mock.statusQueue}
                </span>
              </div>
            </div>
          </div>

          {/* Panneau de réglage Studio */}
          <div className="rounded-xl border border-[#2C313A] bg-[#181A1E] p-3.5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                {mock.scaleLabel}
              </span>
              <div className="flex items-center gap-1">
                {["×1", "×2", "×3", "×4"].map((factor) => (
                  <span
                    key={factor}
                    className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold ${
                      factor === "×2"
                        ? "bg-[#4F7CAC] text-[#ECEEF2]"
                        : "border border-[#262930] bg-[#111214] text-slate-400"
                    }`}
                  >
                    {factor}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[10px]">
              <div className="rounded-lg border border-[#262930] bg-[#111214] px-2.5 py-2">
                <p className="text-[8.5px] uppercase tracking-wider text-slate-500">{mock.codecLabel}</p>
                <p className="mt-0.5 font-semibold text-[#ECEEF2]">ProRes 4444 · 10-bit</p>
              </div>
              <div className="rounded-lg border border-[#4F7CAC]/40 bg-[#4F7CAC]/10 px-2.5 py-2">
                <p className="text-[8.5px] uppercase tracking-wider text-[#8BB3DE]">{mock.aiLabel}</p>
                <p className="mt-0.5 font-semibold text-[#ECEEF2]">{mock.aiBalanced}</p>
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between text-[10px]">
                <span className="text-slate-400">{mock.slidersLabel}</span>
                <span className="font-mono text-slate-300">{mock.sharpnessMedium}</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-[#111214]">
                <div className="h-full w-[42%] rounded-full bg-[#4F7CAC]" />
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="text-[9.5px] text-slate-500">{mock.footerNote}</span>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#4F7CAC] px-3 py-1.5 text-[10px] font-semibold text-[#ECEEF2]">
                <Play className="h-3 w-3" />
                {mock.exportCta}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Hero({ content }: { content: LandingContent }) {
  const reduceMotion = useReducedMotion()
  const hero = content.hero

  return (
    <section id="accueil" className="relative overflow-hidden pb-20 pt-28 sm:pt-32 md:pb-28 md:pt-40">
      <div
        className="pointer-events-none absolute left-1/2 top-[-18rem] h-[42rem] w-[42rem] -translate-x-1/2 rounded-full bg-[#4F7CAC]/20 blur-[150px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-32 top-24 h-[26rem] w-[26rem] rounded-full bg-sky-500/10 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:linear-gradient(to_right,rgba(148,163,184,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.06)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_72%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <motion.div
            initial={reduceMotion ? false : { y: 26 }}
            animate={reduceMotion ? undefined : { y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#4F7CAC]/35 bg-[#4F7CAC]/15 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A9C7E8]">
                <Zap className="h-3 w-3" />
                {hero.badge}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-[10px] font-medium text-slate-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                {hero.free}
              </span>
            </div>

            <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.34em] text-slate-500">
              {hero.kicker}
            </p>

            <h1 className="mt-4 font-display text-[2.3rem] font-semibold leading-[1.08] tracking-[-0.035em] text-white sm:text-[2.9rem] lg:text-[3.35rem] xl:text-[3.65rem]">
              {hero.title.pre}
              <span className="sm:whitespace-nowrap bg-gradient-to-r from-[#8BB3DE] via-sky-300 to-[#4F7CAC] bg-clip-text text-transparent">
                {hero.title.accent}
              </span>
              {hero.title.post}
            </h1>

            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-slate-400 sm:text-base">
              {hero.description}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#telechargements"
                className="group inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-2xl bg-[#4F7CAC] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_16px_50px_-12px_rgba(79,124,172,0.85)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#5D8BBA]"
              >
                <Download className="h-4 w-4 transition group-hover:translate-y-0.5" />
                {hero.ctaDownload}
              </a>
              <a
                href="#fonctionnalites"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl border border-white/12 bg-white/[0.03] px-6 py-3.5 text-sm font-medium text-slate-200 backdrop-blur transition duration-300 hover:border-white/25 hover:bg-white/[0.07] hover:text-white"
              >
                {hero.ctaFeatures}
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-[12px] text-slate-500">
              {hero.meta.map((item, index) => (
                <span key={item} className="inline-flex items-center gap-2.5">
                  {index > 0 ? (
                    <span className="hidden h-1 w-1 rounded-full bg-slate-700 sm:block" />
                  ) : null}
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    {item}
                  </span>
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { y: 34, scale: 0.97 }}
            animate={reduceMotion ? undefined : { y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
            className="relative"
          >
            <AppMock content={content} />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

const featureIcons: LucideIcon[] = [Maximize2, Sparkles, Film, Layers, Cpu, ShieldCheck]
const highlightIcons: LucideIcon[] = [Play, Sliders, CheckCircle2, ShieldCheck]

function Features({ content }: { content: LandingContent }) {
  const features = content.features

  return (
    <section
      id="fonctionnalites"
      className="relative scroll-mt-24 border-t border-white/[0.06] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <SectionHeading
            eyebrow={features.eyebrow}
            title={
              <>
                {features.title.pre}
                <span className="title-gradient">{features.title.accent}</span>
              </>
            }
            description={features.description}
          />
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.items.map((feature, index) => {
            const Icon = featureIcons[index] ?? Zap
            return (
              <Reveal key={feature.title} delay={index * 0.05}>
                <article className="group relative h-full overflow-hidden rounded-3xl border border-white/[0.07] bg-gradient-to-b from-white/[0.05] to-white/[0.015] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#4F7CAC]/40 hover:from-[#4F7CAC]/[0.1] hover:to-white/[0.02]">
                  <span className="relative flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-[#4F7CAC]/15 text-[#8BB3DE]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="relative mt-5 font-display text-lg font-semibold text-white">
                    {feature.title}
                  </h3>
                  <p className="relative mt-2 text-sm leading-relaxed text-slate-400">
                    {feature.description}
                  </p>
                </article>
              </Reveal>
            )
          })}
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.highlights.map((item, index) => {
            const Icon = highlightIcons[index] ?? CheckCircle2
            return (
              <Reveal key={item.title} delay={index * 0.05}>
                <div className="flex h-full items-start gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.05] text-slate-300">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[13px] font-semibold text-slate-200">{item.title}</p>
                    <p className="mt-1 text-[11.5px] leading-relaxed text-slate-500">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function HowItWorks({ content }: { content: LandingContent }) {
  const steps = content.steps

  return (
    <section id="fonctionnement" className="relative scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <SectionHeading
            eyebrow={steps.eyebrow}
            title={
              <>
                {steps.title.pre}
                <span className="title-gradient">{steps.title.accent}</span>
                {steps.title.post}
              </>
            }
            description={steps.description}
          />
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {steps.items.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.08}>
              <div className="relative h-full rounded-3xl border border-white/[0.07] bg-white/[0.025] p-7">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#4F7CAC] font-display text-sm font-bold text-white shadow-lg shadow-[#4F7CAC]/30">
                    {index + 1}
                  </span>
                  <span className="h-px flex-1 bg-gradient-to-r from-white/15 to-transparent" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-8 flex flex-col items-start gap-3 rounded-2xl border border-[#4F7CAC]/25 bg-[#4F7CAC]/[0.08] p-5 sm:flex-row sm:items-center">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#4F7CAC]/20 text-[#8BB3DE]">
              <CheckCircle2 className="h-4 w-4" />
            </span>
            <p className="text-[13px] leading-relaxed text-slate-300">
              <span className="font-semibold text-white">{steps.noteLabel}</span> {steps.note}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

type DownloadItem = {
  id: string
  title: string
  subtitle: string
  icon: LucideIcon
  compatibility: string
  file: string
  version: string
  size: string
  format: string
  bullets: string[]
  cta: string
  recommended: boolean
}

function Downloads({
  content,
  detectedOs,
}: {
  content: LandingContent
  detectedOs: DetectedOs
}) {
  const downloadsContent = content.downloads
  const releaseNote = downloadsContent.releaseNote

  const downloads: DownloadItem[] = [
    {
      id: "windows-setup",
      ...downloadsContent.windowsSetup,
      icon: Monitor,
      file: release.windowsInstallerUrl,
      version: VERSION,
      size: downloadsContent.sizeWindowsSetup,
      format: ".zip",
      recommended: detectedOs === "windows",
    },
    {
      id: "windows-portable",
      ...downloadsContent.windowsPortable,
      icon: Monitor,
      file: release.windowsPortableUrl,
      version: VERSION,
      size: downloadsContent.sizeWindowsPortable,
      format: ".zip",
      recommended: false,
    },
    {
      id: "mac-universal",
      ...downloadsContent.macUniversal,
      icon: Apple,
      file: release.macUniversalUrl,
      version: MAC_VERSION,
      size: downloadsContent.sizeMac,
      format: ".dmg",
      recommended: detectedOs === "mac",
    },
  ]

  return (
    <section
      id="telechargements"
      className="relative scroll-mt-24 border-y border-white/[0.06] bg-white/[0.012] py-20 md:py-28"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[24rem] w-[40rem] -translate-x-1/2 rounded-full bg-[#4F7CAC]/10 blur-[130px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <SectionHeading
            eyebrow={downloadsContent.eyebrow}
            title={
              <>
                {downloadsContent.title.pre}
                <span className="title-gradient">{downloadsContent.title.accent}</span>
              </>
            }
            description={downloadsContent.description}
          />
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {downloads.map((item, index) => {
            const Icon = item.icon
            return (
              <Reveal key={item.id} delay={index * 0.07}>
                <article
                  className={`relative flex h-full flex-col rounded-3xl border p-6 transition duration-300 hover:-translate-y-1 ${
                    item.recommended
                      ? "border-[#4F7CAC]/50 bg-gradient-to-b from-[#4F7CAC]/[0.15] to-white/[0.02] shadow-[0_20px_60px_-25px_rgba(79,124,172,0.7)]"
                      : "border-white/[0.08] bg-white/[0.025] hover:border-white/15"
                  }`}
                >
                  {item.recommended ? (
                    <span className="absolute -top-3 left-6 rounded-full bg-[#4F7CAC] px-3 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-white shadow-lg shadow-[#4F7CAC]/40">
                      {downloadsContent.recommended}
                    </span>
                  ) : null}

                  <div className="flex items-start justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] text-white">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="rounded-full border border-white/10 bg-black/20 px-2.5 py-1 font-mono text-[10px] text-slate-400">
                      {item.format}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[13px] text-slate-400">{item.subtitle}</p>
                  <p className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-white/[0.04] px-2.5 py-1 text-[10.5px] font-medium text-slate-300">
                    <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                    {item.compatibility}
                  </p>

                  <ul className="mt-5 space-y-2 text-[12.5px] text-slate-400">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8BB3DE]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {(() => {
                    const isExternal = /^https?:\/\//i.test(item.file)
                    return (
                      <a
                        href={item.file}
                        download={isExternal ? undefined : true}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        className={`mt-7 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-[13px] font-semibold transition duration-300 ${
                          item.recommended
                            ? "bg-[#4F7CAC] text-white shadow-lg shadow-[#4F7CAC]/30 hover:bg-[#5D8BBA]"
                            : "border border-white/12 bg-white/[0.05] text-white hover:border-[#4F7CAC]/50 hover:bg-[#4F7CAC]/15"
                        }`}
                      >
                        <Download className="h-4 w-4" />
                        {item.cta}
                      </a>
                    )
                  })()}
                  <p className="mt-2.5 text-center text-[10.5px] text-slate-500">
                    {item.size} · version {item.version} · {downloadsContent.freeLabel}
                  </p>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={0.08}>
          <div className="mt-6 overflow-hidden rounded-3xl border border-[#4F7CAC]/25 bg-gradient-to-br from-[#4F7CAC]/[0.1] via-white/[0.03] to-transparent p-6 md:p-7">
            <div className="max-w-4xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#4F7CAC]/30 bg-[#4F7CAC]/15 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A9C7E8]">
                <ShieldCheck className="h-3.5 w-3.5" />
                {releaseNote.eyebrow}
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold text-white sm:text-2xl">
                {releaseNote.title}
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-slate-300">
                {releaseNote.description}
              </p>

              <ol className="mt-4 space-y-2.5 text-[13px] leading-relaxed text-slate-300">
                {releaseNote.steps.map((step, index) => (
                  <li key={step} className="flex gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#4F7CAC]/20 text-[10px] font-bold text-[#A9C7E8]">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>

              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={release.checksumsUrl}
                  download
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.05] px-4 py-2.5 text-[12px] font-semibold text-white transition hover:border-[#4F7CAC]/50 hover:bg-[#4F7CAC]/15"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {releaseNote.checksumsCta}
                </a>
                {release.githubReleaseUrl ? (
                  <a
                    href={release.githubReleaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.05] px-4 py-2.5 text-[12px] font-semibold text-white transition hover:border-[#4F7CAC]/50 hover:bg-[#4F7CAC]/15"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    {releaseNote.githubCta}
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </Reveal>

        {detectedOs === "mac" ? (
          <Reveal delay={0.1}>
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-400/20 bg-amber-400/[0.06] p-5">
              <Apple className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
              <p className="text-[13px] leading-relaxed text-slate-300">{downloadsContent.macNotice}</p>
            </div>
          </Reveal>
        ) : null}

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {[downloadsContent.installWin, downloadsContent.installMac].map((install, index) => (
            <Reveal key={install.title} delay={index * 0.05}>
              <details className="group h-full rounded-2xl border border-white/[0.08] bg-black/20 p-5 transition open:border-white/15 open:bg-black/30">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-white [&::-webkit-details-marker]:hidden">
                  <span className="flex items-center gap-2.5">
                    {index === 0 ? (
                      <Monitor className="h-4 w-4 text-[#8BB3DE]" />
                    ) : (
                      <Apple className="h-4 w-4 text-amber-300" />
                    )}
                    {install.title}
                  </span>
                  <ChevronDown className="h-4 w-4 text-slate-500 transition duration-300 group-open:rotate-180" />
                </summary>
                <ol className="mt-4 space-y-2.5 text-[13px] leading-relaxed text-slate-400">
                  {install.steps.map((step) => (
                    <li key={step} className="flex gap-2.5">
                      <span
                        className={`mt-1.5 h-1 w-1 shrink-0 rounded-full ${
                          index === 0 ? "bg-[#8BB3DE]" : "bg-amber-300"
                        }`}
                      />
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Donation({ content }: { content: LandingContent }) {
  const donation = content.donation

  return (
    <section id="don" className="relative scroll-mt-24 overflow-hidden py-20 md:py-28">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[26rem] w-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-500/10 blur-[130px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-amber-400/20 bg-gradient-to-br from-amber-500/[0.14] via-white/[0.03] to-transparent p-6 md:p-10">
            <div
              className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-amber-400/20 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative grid gap-10 md:grid-cols-[1.15fr_0.85fr] md:items-center">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-amber-400/10 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-amber-200">
                  <Heart className="h-3 w-3" />
                  {donation.eyebrow}
                </span>
                <h2 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-[-0.02em] text-white sm:text-4xl">
                  {donation.titlePre}
                  <span className="whitespace-nowrap text-amber-300">{donation.titleAccent}</span>
                </h2>
                <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-slate-300">
                  {donation.description}
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  <a
                    href={DONATION_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-2xl bg-gradient-to-r from-amber-300 to-amber-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_16px_50px_-12px_rgba(251,191,36,0.8)] transition duration-300 hover:-translate-y-0.5 hover:from-amber-200 hover:to-amber-400"
                  >
                    <Heart className="h-4 w-4" />
                    {donation.cta}
                    <ExternalLink className="h-3.5 w-3.5 opacity-70" />
                  </a>
                  <a
                    href="#telechargements"
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl border border-white/12 bg-black/20 px-6 py-3.5 text-sm font-medium text-slate-200 transition hover:border-white/25 hover:text-white"
                  >
                    <Download className="h-4 w-4" />
                    {donation.back}
                  </a>
                </div>

                <p className="mt-4 text-[11.5px] text-slate-500">{donation.note}</p>
              </div>

              <div className="mx-auto w-full max-w-[300px]">
                <a
                  href={DONATION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block rounded-3xl border border-white/10 bg-white/[0.04] p-5 text-center transition hover:border-amber-300/30 hover:bg-white/[0.06]"
                >
                  <div className="mx-auto w-fit rounded-2xl bg-white p-3 shadow-xl shadow-black/30">
                    <Image
                      src="/images/av-ip-switch/donation-qr.png"
                      alt={donation.qrAlt}
                      width={480}
                      height={480}
                      unoptimized
                      className="h-[150px] w-[150px]"
                    />
                  </div>
                  <p className="mt-4 flex items-center justify-center gap-2 text-[12.5px] font-semibold text-white">
                    <Heart className="h-3.5 w-3.5 text-amber-300" />
                    {donation.qrTitle}
                  </p>
                  <p className="mt-1.5 text-[11px] text-slate-500">{donation.qrHint}</p>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Faq({ content }: { content: LandingContent }) {
  const faq = content.faq

  return (
    <section id="faq" className="relative scroll-mt-24 border-t border-white/[0.06] py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-5 md:px-8">
        <Reveal>
          <SectionHeading
            eyebrow={faq.eyebrow}
            title={
              <>
                {faq.title.pre}
                <span className="title-gradient">{faq.title.accent}</span>
              </>
            }
            description={faq.description}
          />
        </Reveal>

        <div className="mt-10 space-y-3">
          {faq.items.map((item, index) => (
            <Reveal key={item.question} delay={index * 0.03}>
              <details className="group rounded-2xl border border-white/[0.08] bg-white/[0.02] px-5 py-4 transition open:border-[#4F7CAC]/35 open:bg-[#4F7CAC]/[0.06]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[14px] font-semibold text-slate-100 [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <ChevronDown className="h-4 w-4 shrink-0 text-slate-500 transition duration-300 group-open:rotate-180 group-open:text-[#8BB3DE]" />
                </summary>
                <p className="mt-3 text-[13.5px] leading-relaxed text-slate-400">{item.answer}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Footer({ locale, content }: { locale: PageLocale; content: LandingContent }) {
  const footer = content.footer

  return (
    <footer className="border-t border-white/[0.07] bg-[#0b0d11]/70 py-10">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <AvXScalerLogo className="h-9 w-9 shrink-0" />
              <div>
                <p className="font-display text-sm font-semibold text-white">AV X-Scaler</p>
                <p className="mt-0.5 text-[11px] text-slate-500">{footer.tagline}</p>
              </div>
            </div>
            <p className="mt-4 text-[12px] leading-relaxed text-slate-500">{footer.description}</p>

            <div className="mt-4 flex flex-wrap items-center gap-1.5">
              {PAGE_LOCALES.map((item) => (
                <a
                  key={item}
                  href={localePath(item)}
                  hrefLang={item}
                  lang={item}
                  aria-current={item === locale ? "page" : undefined}
                  className={`rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] transition ${
                    item === locale
                      ? "bg-[#4F7CAC]/20 text-[#A9C7E8]"
                      : "text-slate-500 hover:bg-white/[0.05] hover:text-slate-200"
                  }`}
                >
                  {LOCALE_LABELS[item]}
                </a>
              ))}
            </div>
          </div>

          <div className="grid gap-7 text-[12.5px] sm:grid-cols-3 sm:gap-8">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                {footer.appColumn}
              </p>
              <ul className="mt-3 space-y-2">
                <li>
                  <a href="#fonctionnalites" className="text-slate-400 transition hover:text-white">
                    {content.nav.features}
                  </a>
                </li>
                <li>
                  <a href="#telechargements" className="text-slate-400 transition hover:text-white">
                    {content.nav.downloads}
                  </a>
                </li>
                <li>
                  <a href="#faq" className="text-slate-400 transition hover:text-white">
                    {content.nav.faq}
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                {footer.siteColumn}
              </p>
              <ul className="mt-3 space-y-2">
                <li>
                  <a href={BASE_URL} className="text-slate-400 transition hover:text-white">
                    {footer.site}
                  </a>
                </li>
                <li>
                  <a
                    href={`${BASE_URL}/fr/mentions-legales`}
                    className="text-slate-400 transition hover:text-white"
                  >
                    {footer.legal}
                  </a>
                </li>
                <li>
                  <a
                    href={`${BASE_URL}/fr/politique-confidentialite`}
                    className="text-slate-400 transition hover:text-white"
                  >
                    {footer.privacy}
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                {footer.contactColumn}
              </p>
              <ul className="mt-3 space-y-2">
                <li>
                  <a
                    href="mailto:contact@angelivisions.com"
                    className="text-slate-400 transition hover:text-white"
                  >
                    contact@angelivisions.com
                  </a>
                </li>
                <li>
                  <a
                    href={DONATION_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-amber-300/90 transition hover:text-amber-200"
                  >
                    <Heart className="h-3 w-3" />
                    {footer.donate}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/[0.06] pt-6 text-[11px] text-slate-600 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Angeli Visions. {footer.rights}
          </p>
          <p>{footer.disclaimer}</p>
        </div>
      </div>
    </footer>
  )
}

export default function AvXScalerLanding({
  locale,
  content,
}: {
  locale: PageLocale
  content: LandingContent
}) {
  const [detectedOs, setDetectedOs] = useState<DetectedOs>(null)

  useEffect(() => {
    const ua = navigator.userAgent
    if (/Windows/i.test(ua)) {
      setDetectedOs("windows")
    } else if (/Macintosh|Mac OS X/i.test(ua)) {
      setDetectedOs("mac")
    } else {
      setDetectedOs("other")
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = content.lang
  }, [content.lang])

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-transparent">
      <Header locale={locale} content={content} />
      <main>
        <Hero content={content} />
        <Features content={content} />
        <HowItWorks content={content} />
        <Downloads content={content} detectedOs={detectedOs} />
        <Donation content={content} />
        <Faq content={content} />
      </main>
      <Footer locale={locale} content={content} />
    </div>
  )
}
